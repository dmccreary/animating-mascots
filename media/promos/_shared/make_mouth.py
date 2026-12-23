"""make_mouth.py: work out where a drawn mascot's mouth is, and when it should move.

    make_mouth.py RECIPE_DIR

Reads the book's promo.json and narration.js and the cached voice clips (nothing is spoken
again). Writes RECIPE_DIR/mouth.js (committed, generated): window.MOUTH for lipsync.js:

    poses   for each pose picture: the size, where the drawn smile is (centre, angle, width, depth,
            line width, colour), and a small patch of bare face that covers it
    keys    [[ms, shape, openness], ...]: the mouth shape to have reached at each moment

Shapes are the nine of the standard animators' mouth chart:
    X rest   A closed (M B P)   B teeth (EE, S, T)   C open (EH)   D wide open (AH in "father")
    E rounded (AW, ER)   F puckered (OO, W)   G teeth on lip (F V)   H tongue up (L)

Needs numpy, scipy and Pillow (the `mkdocs` conda env) and ffmpeg.
"""
import base64
import hashlib
import io
import json
import os
import pathlib
import subprocess
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as nd

CACHE = pathlib.Path(os.environ.get("PROMO_VOICE_CACHE", pathlib.Path.home() / "Library/Caches/book-promo-voices"))
LAG_MS = 48        # the sound comes this much after Kokoro's times (measured on four voices)
MIN_MS = 70        # a shape shorter than this flickers: two frames at 30 fps
STILL_MS = 280     # a shape held longer than this while talking looks frozen
PAUSE_MS = 180     # this much silence inside a line closes the mouth
HOLD_MS = 120      # a gap between words shorter than this does not close the mouth
QUIET_DB = -42     # quieter than this is silence

VOWELS = {"AA", "AE", "AH", "AO", "AW", "AY", "EH", "ER", "EY", "IH", "IY", "OW", "OY", "UH", "UW"}
SHAPE = {  # one shape, or two for a sound that glides
    "M": "A", "B": "A", "P": "A", "F": "G", "V": "G", "L": "H", "W": "F", "UW": "F",
    "OW": "EF", "AO": "E", "ER": "E", "UH": "E", "R": "E", "OY": "EB", "AA": "D", "AY": "DB",
    "AW": "DF", "AE": "C", "EH": "C", "AH": "C", "EY": "CB", "IH": "C", "IY": "B", "Y": "B",
    "SH": "E", "ZH": "E", "CH": "E", "JH": "E",
}             # every other consonant is made with the tongue: teeth (B)
SMALL = {"IH": 0.72, "SH": 0.7, "ZH": 0.7, "CH": 0.7, "JH": 0.7}  # these open less
KEEP = set("AGF")  # shapes made with the lips: never dropped for being short
RANK = {"A": 2, "G": 2, "F": 2, "B": 0}  # when two shapes compete for time; every other shape is 1


# ---------- where the mouth is ----------
def find_mouth(path):
    im = Image.open(path).convert("RGBA")
    a = np.asarray(im).astype(int)
    r, g, b, al = (a[..., k] for k in range(4))
    lab, n = nd.label(nd.binary_opening((r > 190) & (g > 205) & (b > 225) & (al > 200), iterations=2))
    plate = lab == 1 + np.argmax(nd.sum(lab > 0, lab, range(1, n + 1)))
    plate = nd.binary_fill_holes(nd.binary_closing(plate, iterations=3))
    lab, n = nd.label((r < 110) & (g < 110) & (b < 140) & plate)
    blobs = [(s[0].start, i + 1) for i, s in enumerate(nd.find_objects(lab)) if (lab[s] == i + 1).sum() > 250]
    smile = lab == max(blobs)[1]  # the lowest dark mark on the face
    ys, xs = np.nonzero(smile)
    pts = np.stack([xs, ys], 1).astype(float)
    line = 2 * nd.distance_transform_edt(smile).max()
    edge = pts[np.unique(np.r_[np.argmin(xs), np.argmax(xs), np.argmin(ys), np.argsort(xs)[:80], np.argsort(xs)[-80:]])]
    d = np.linalg.norm(edge[:, None] - edge[None], axis=2)
    i, j = np.unravel_index(d.argmax(), d.shape)
    p, q = sorted([edge[i], edge[j]], key=lambda v: v[0])
    u = (q - p) / np.linalg.norm(q - p)
    nrm = np.array([-u[1], u[0]])
    depth = ((pts - p) @ nrm).max() - line / 2
    chord = np.linalg.norm(q - p) - line
    line = smile.sum() / (chord * (1 + 8 / 3 * (depth / chord) ** 2) + line * 0.8)  # area over length
    mid = (p + q) / 2
    room = 0.0  # how far down the bare face goes below the corners: the mouth must not open past it
    while plate[tuple((mid + nrm * (room + 1))[::-1].astype(int))]:
        room += 1
    rgb = a[smile][:, :3]
    ink = "#%02x%02x%02x" % tuple(np.median(rgb[rgb.sum(1) <= np.median(rgb.sum(1))], axis=0).astype(int))

    # bare face: fill the smile from the colours around it, then feather the patch's edge
    hole = nd.binary_dilation(smile, iterations=7)
    y0, y1, x0, x1 = ys.min() - 18, ys.max() + 19, xs.min() - 18, xs.max() + 19
    sub, h = a[y0:y1, x0:x1, :3].astype(float), hole[y0:y1, x0:x1]
    idx = nd.distance_transform_edt(h, return_distances=False, return_indices=True)
    sub = sub[idx[0], idx[1]]
    for _ in range(1500):
        sub[h] = ((np.roll(sub, 1, 0) + np.roll(sub, -1, 0) + np.roll(sub, 1, 1) + np.roll(sub, -1, 1)) / 4)[h]
    alpha = np.clip(255 * (1 - (nd.distance_transform_edt(~h) - 1) / 5), 0, 255)
    out = io.BytesIO()
    Image.fromarray(np.dstack([sub, alpha]).round().astype("uint8"), "RGBA").save(out, "PNG", optimize=True)
    return {"size": list(im.size), "x": round(mid[0], 1), "y": round(mid[1], 1),
            "room": round(room, 1), "angle": round(float(np.degrees(np.arctan2(u[1], u[0]))), 1),
            "w": round(float(np.linalg.norm(q - p) - line) / 2, 1), "depth": round(float(depth), 1),
            "line": round(float(line), 1), "ink": ink, "patch": [int(x0), int(y0), int(x1 - x0), int(y1 - y0)],
            "patchUrl": "data:image/png;base64," + base64.b64encode(out.getvalue()).decode()}


# ---------- when it moves ----------
def level(mp3):
    raw = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(mp3), "-ac", "1", "-ar", "16000",
                          "-f", "f32le", "-"], check=True, capture_output=True).stdout
    a = np.frombuffer(raw, "<f4")
    return np.sqrt((a[:len(a) // 160 * 160].reshape(-1, 160) ** 2).mean(1))  # one value per 10 ms


def line_keys(words, lev, shift):
    """The mouth keys of one spoken line. Times are ms from the start of the video."""
    quiet = 10 ** (QUIET_DB / 20)
    loud = np.flatnonzero(lev > quiet)
    start, stop = shift + int(loud[0]) * 10, shift + int(loud[-1] + 1) * 10
    ph = [[p["p"], p["startMs"] + LAG_MS, p["endMs"] + LAG_MS, k] for k, w in enumerate(words) for p in w["phonemes"]]
    for a, b in zip(ph, ph[1:]):
        if a[3] == b[3]:              # inside a word: a vowel owns the stress mark before it
            if b[0] in VOWELS: b[1] = a[2]
            else: a[2] = b[1]
        elif b[1] - a[2] < HOLD_MS:   # words touch
            a[2] = b[1]
    ph[-1][2] = max(ph[-1][2], stop)  # the last sound rings on until the voice has faded

    seq = []
    ref = np.percentile(lev[lev > quiet], 98)
    for k, (p, s, e, _) in enumerate(ph):
        shapes = SHAPE.get(p, "B")
        if p == "HH" and k + 1 < len(ph):      # H has no mouth of its own: it takes the next vowel's
            shapes = SHAPE.get(ph[k + 1][0], "B")[0]
        seg = lev[max(0, (s - shift) // 10):max(1, (e - shift) // 10)]
        g = float(np.clip(0.6 + 0.5 * (seg.max() if len(seg) else 0) / ref, 0.72, 1.1)) if p in VOWELS else 1.0
        g = SMALL.get(p, g)
        cut = s + (e - s) * 0.55
        seq.append([s, cut if len(shapes) > 1 else e, shapes[0], g])
        if len(shapes) > 1:
            seq.append([cut, e, shapes[1], g])

    touch = lambda j: 0 <= j < len(seq) - 1 and seq[j + 1][0] - seq[j][1] < 1
    for i, q in enumerate(seq):                # a short vowel takes time from the teeth shapes beside it
        for j, side in ((i + 1, 1), (i - 1, 0)):
            need = MIN_MS - (q[1] - q[0])
            if q[2] in "CDEH" and need > 0 and touch(i if side else j) and seq[j][2] == "B":
                take = min(need, seq[j][1] - seq[j][0])
                if side: q[1] += take; seq[j][0] += take
                else: q[0] -= take; seq[j][1] -= take
    i = 0                                      # no flicker: what is still too short joins a neighbour
    while i < len(seq):
        s, e, sh, g = seq[i]
        if e - s < MIN_MS and sh not in KEEP and len(seq) > 1:
            if touch(i - 1) and seq[i - 1][2] not in KEEP: seq[i - 1][1] = e
            elif touch(i) and seq[i + 1][2] not in KEEP: seq[i + 1][0] = s
            elif sh == "B" and touch(i - 1): seq[i - 1][1] = e
            elif sh == "B" and touch(i): seq[i + 1][0] = s
            else: i += 1; continue
            seq.pop(i)
            continue
        i += 1
    for i, q in enumerate(seq):                # lip sounds need two frames: borrow from the neighbours
        need = MIN_MS - (q[1] - q[0])
        if q[2] in KEEP and need > 0:
            if i: q[0] -= need * 0.6; seq[i - 1][1] = min(seq[i - 1][1], q[0])
            if i + 1 < len(seq): q[1] += need * 0.4; seq[i + 1][0] = max(seq[i + 1][0], q[1])

    keys = [[start - 90, "X", 1]]
    for i, (s, e, sh, g) in enumerate(seq):
        if i and s - seq[i - 1][1] >= HOLD_MS:
            keys.append([seq[i - 1][1] + 60, "X", 1])
        if keys[-1][1] == sh: keys[-1][2] = max(keys[-1][2], g)
        else: keys.append([max(s, start - 30) if i == 0 else s, sh, round(g, 2)])
    keys.append([max(stop, keys[-1][0] + MIN_MS), "X", 1])
    keys = tidy([[round(t), s, g] for t, s, g in keys])

    out = []                                   # a mouth that stays put while it talks looks frozen:
    for a, b in zip(keys, keys[1:] + [[10 ** 9, "", 1]]):  # beat it on the sounds that were merged away
        out.append(a)
        if a[1] in "XAGF" or b[0] - a[0] < STILL_MS:
            continue
        other = [round(s) for p, s, e, _ in ph if (p in VOWELS) == (a[1] == "B")]
        for t in other:
            if t - out[-1][0] >= MIN_MS and b[0] - t >= 2 * MIN_MS:
                out += [[t, "C", 0.6] if a[1] == "B" else [t, "B", 0.8], [t + MIN_MS, a[1], a[2]]]

    hush = np.flatnonzero(np.diff(np.r_[0, (lev <= quiet).astype(int), 0]))  # a pause at a comma: the
    for a, b in zip(hush[::2], hush[1::2]):                                  # sound says when, not the words
        a, b = shift + int(a) * 10, shift + int(b) * 10
        if b - a < PAUSE_MS or a <= start or b >= stop:
            continue
        before = [k for k in out if k[0] < a + 30]
        after = [k for k in out if k[0] >= b - MIN_MS]
        if before and after and before[-1][1] not in "XA":
            out = before + [[max(a + 30, before[-1][0] + MIN_MS), "X", 1]] + after
    return out


def tidy(keys):
    """Two keys less than two frames apart cannot both be seen: keep the one that matters more to
    the eye (lip shapes, then vowels, then teeth), or else the one that lasts longer."""
    out = keys[:1]
    for i, k in enumerate(keys[1:], 1):
        last = out[-1]
        if k[1] == last[1]:
            continue
        if k[0] - last[0] < MIN_MS - 5 and len(out) > 1 and i < len(keys) - 1:
            rk, rl = RANK.get(k[1], 1), RANK.get(last[1], 1)
            if rk == rl == 2:
                k = [last[0] + MIN_MS - 5, k[1], k[2]]
            elif rk > rl or (rk == rl and keys[i + 1][0] - k[0] > k[0] - last[0]):
                out[-1] = [last[0], k[1], k[2]]
                if out[-2][1] == k[1]: out.pop()
                continue
            elif keys[i + 1][0] - last[0] > 2 * MIN_MS:
                k = [last[0] + MIN_MS - 5, k[1], k[2]]
            else:
                continue
        out.append(k)
    return out


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    recipe = pathlib.Path(sys.argv[1]).resolve()
    out = recipe / "mouth.js"
    spec = json.loads((recipe / "promo.json").read_text())
    js = (recipe / "narration.js").read_text()
    segs = json.loads(js[js.index("{"):js.index("};\n") + 1])["segments"]
    poses = {k: find_mouth(recipe.parents[3] / v[3:]) for k, v in spec["mascot"]["poses"].items()}
    keys = [[0, "X", 1]]
    for seg in segs:
        key = hashlib.sha256(f"{spec['voice']}|{spec.get('speed', 1.0)}|{seg['text']}".encode()).hexdigest()[:20]
        clip = json.loads((CACHE / f"{key}.json").read_text())
        first = clip["segments"][0]["pieces"][0]["startMs"]
        keys += line_keys(seg["pieces"], level(CACHE / f"{key}.mp3"), seg["startMs"] - first)
    for a, b in zip(keys, keys[1:]):
        if b[0] <= a[0]:
            sys.exit(f"mouth keys out of order: {a} {b}")
    out.write_text("/* generated by make_mouth.py: do not edit */\nwindow.MOUTH = "
                   + json.dumps({"poses": poses, "keys": keys}, separators=(",", ":")) + ";\n")
    for k, p in poses.items():
        print(f"  {k:12s} mouth at {p['x']:.0f},{p['y']:.0f}  angle {p['angle']:+.1f}  half-width {p['w']}  depth {p['depth']}  line {p['line']}  room {p['room']:.0f}")
    print(f"  {len(keys)} mouth keys, shapes used: {''.join(sorted({k[1] for k in keys}))} -> {out}")


if __name__ == "__main__":
    main()
