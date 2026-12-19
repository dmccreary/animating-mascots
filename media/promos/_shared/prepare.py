"""prepare.py: turn one book's promo.json into what the renderer needs.

    python prepare.py RECIPE_DIR WORK_DIR [--no-voice]

RECIPE_DIR is media/promos/{book}/. It reads promo.json there and:

1. speaks every line of the script with the mascot's Kokoro voice, through
   bounce-avatar/tools/make-clip.py (offline, free), and writes WORK_DIR/narration.wav
   (never in git): the voice track, 30 s long, each line at its second;
2. writes RECIPE_DIR/narration.js (committed, generated: do not edit): the word and
   phoneme times (ms from the start of the video) and the resolved scene list, read by
   animation.html for the mascot, the speech bubble, the captions and the scene changes;
3. writes RECIPE_DIR/video.json (committed, generated): formats, storyboard and the music
   block, with sound accents placed on the scene changes that step 2 worked out.

--no-voice skips step 1 and keeps the word times already in narration.js: a quick way to
re-time the picture or the music after editing only the scenes.

Run it with a Python that has Kokoro (the `tts` conda env); ffmpeg must be on PATH.
"""
import hashlib
import json
import os
import pathlib
import re
import subprocess
import sys

import numpy as np

SHARED = pathlib.Path(__file__).resolve().parent
WS = SHARED.parents[3]  # ~/Documents/ws: the book repos and bounce-avatar sit here
BOUNCE = pathlib.Path(os.environ.get("BOUNCE_AVATAR", WS / "bounce-avatar"))
MAKE_CLIP = BOUNCE / "tools" / "make-clip.py"
DURATION = 30.0
LEAD_MS = 250  # a scene appears this long before the word that names it


CACHE = pathlib.Path(os.environ.get("PROMO_VOICE_CACHE", pathlib.Path.home() / "Library/Caches/book-promo-voices"))
TARGET_END_MS = 27000   # the last line should end about here, before the finale
SILENCE_DB = -42        # quieter than this counts as silence when a "pause" is measured
MAX_EXTRA_GAP_MS = 900  # at most this much extra pause is added between two lines


def clip_for(text, voice, speed):
    """Speak one line, or reuse it from the cache (outside any repo) if it was spoken before."""
    key = hashlib.sha256(f"{voice}|{speed}|{text}".encode()).hexdigest()[:20]
    out = CACHE / key
    if not (out.with_suffix(".json").exists() and out.with_suffix(".mp3").exists()):
        CACHE.mkdir(parents=True, exist_ok=True)
        subprocess.run([sys.executable, str(MAKE_CLIP), text, str(out), "--voice", voice, "--speed", str(speed)],
                       check=True, stdout=subprocess.DEVNULL)
    return out, json.loads(out.with_suffix(".json").read_text())


def sound_edges(mp3):
    """When the sound in a clip really starts and stops, in ms. The voice tool's word times are
    not enough: they end "Hi" up to 0.2 s before the voice has faded out."""
    raw = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(mp3), "-ac", "1", "-ar", "16000",
                          "-f", "f32le", "-"], check=True, capture_output=True).stdout
    a = np.frombuffer(raw, dtype="<f4")
    a = a[:len(a) // 160 * 160].reshape(-1, 160)  # 10 ms windows
    loud = np.flatnonzero(np.sqrt((a ** 2).mean(axis=1)) > 10 ** (SILENCE_DB / 20))
    if not len(loud):
        sys.exit(f"no sound in {mp3}")
    return int(loud[0]) * 10, int(loud[-1] + 1) * 10


def speak(spec, work):
    """Speak each beat, place the lines on the 30 s timeline, and mix the voice track.

    A line starts at its "at" second, or right after the line before it plus a short gap
    ("gap", default 0.05 s; Kokoro adds about 0.35 s of silence around every clip). If the
    script would end well before TARGET_END_MS, the spare time is shared out between the
    lines (at most MAX_EXTRA_GAP_MS each), so the video has no long silence at the end.
    A line with its own "gap" keeps exactly that pause: the spare time goes elsewhere. A line
    with "pause" gets exactly that many seconds of real silence before it, measured in the sound
    itself (see sound_edges), so the greeting has the same pauses in every voice."""
    beats = spec["beats"]
    clips = [clip_for(b["text"], spec["voice"], spec.get("speed", 1.0)) for b in beats]
    words = [[w for seg in c["segments"] for w in seg["pieces"]] for _, c in clips]

    edges = [sound_edges(out.with_suffix(".mp3")) for out, _ in clips]

    def place(extra):
        shifts, prev_end = [], 0
        for i, b in enumerate(beats):
            if "at" in b:
                sh = round(b["at"] * 1000)
            elif i == 0:
                sh = 400
            elif "pause" in b:
                sh = shifts[-1] + edges[i - 1][1] + round(b["pause"] * 1000) - edges[i][0]
            else:
                sh = prev_end + round(b.get("gap", spec.get("gap", 0.05)) * 1000) + (0 if "gap" in b else extra)
            shifts.append(sh)
            prev_end = sh + (words[i][-1]["endMs"] if words[i] else clips[i][1]["durationMs"])
        return shifts, prev_end

    shifts, natural_end = place(0)
    free = sum(1 for i, b in enumerate(beats) if i and "at" not in b and "gap" not in b and "pause" not in b)
    if free and natural_end < TARGET_END_MS:
        extra = min(MAX_EXTRA_GAP_MS, (TARGET_END_MS - natural_end) // free)
        shifts, _ = place(extra)
        print(f"  spread: {extra} ms more between lines (the script ran {(TARGET_END_MS - natural_end) / 1000:.1f} s short)")

    segments, inputs = [], []
    for i, b in enumerate(beats):
        sh = shifts[i]
        pieces = [{"text": w["text"], "startMs": w["startMs"] + sh, "endMs": w["endMs"] + sh,
                   "phonemes": [{"p": p["p"], "startMs": p["startMs"] + sh, "endMs": p["endMs"] + sh}
                                for p in w["phonemes"]]} for w in words[i]]
        segments.append({"text": b["text"], "beat": i,
                         "startMs": pieces[0]["startMs"] if pieces else sh,
                         "endMs": pieces[-1]["endMs"] if pieces else sh + clips[i][1]["durationMs"],
                         "pieces": pieces})
        inputs += ["-i", str(clips[i][0].with_suffix(".mp3"))]
    chains = "".join(f"[{k}:a]aresample=48000,adelay={d}|{d}[a{k}];" for k, d in enumerate(shifts))
    mix = "".join(f"[a{k}]" for k in range(len(shifts)))
    subprocess.run(["ffmpeg", "-nostdin", "-y", "-loglevel", "error", *inputs, "-filter_complex",
                    f"{chains}{mix}amix=inputs={len(shifts)}:normalize=0,apad=whole_dur={DURATION},"
                    f"aformat=channel_layouts=stereo[out]",
                    "-map", "[out]", "-t", str(DURATION), "-ar", "48000", str(work / "narration.wav")], check=True)
    return segments


def expand(v, recipe):
    """"ws:repo/docs/x.png" -> a path relative to the recipe, after checking the file exists.
    The pictures stay in each book's own repo: nothing is copied into this one."""
    if isinstance(v, dict):
        return {k: expand(x, recipe) for k, x in v.items()}
    if isinstance(v, list):
        return [expand(x, recipe) for x in v]
    if isinstance(v, str) and v.startswith("ws:"):
        f = WS / v[3:]
        if not f.exists():
            sys.exit(f"missing picture: {f}")
        return os.path.relpath(f, recipe)
    return v


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def resolve_scenes(spec, segments):
    """Give each scene a start and end (ms): its beat's first word, or the named word."""
    scenes = []
    for i, sc in enumerate(spec["scenes"]):
        seg = segments[sc["beat"]]
        t = seg["startMs"]
        if sc.get("word"):
            hits = [w for w in seg["pieces"] if norm(w["text"]) == norm(sc["word"])]
            if not hits:
                sys.exit(f"scene {i}: word '{sc['word']}' is not in line {sc['beat'] + 1}: {seg['text']}")
            t = hits[0]["startMs"]
        start = 0 if i == 0 else max(0, t - LEAD_MS)
        scenes.append(dict(sc, startMs=start))
    for i, sc in enumerate(scenes):
        sc["endMs"] = scenes[i + 1]["startMs"] if i + 1 < len(scenes) else round(DURATION * 1000)
        if sc["endMs"] - sc["startMs"] < 900:
            print(f"WARNING: scene {i} ({sc.get('kind')}) is only {sc['endMs'] - sc['startMs']} ms long")
    return scenes


def music_block(spec, scenes):
    m = dict(seed=7, bpm=120, transpose=0, progression=["C", "G", "Am", "F"], final_chord="C",
             final_at=29.0, fade_in=0.8, fade_out=1.0, limiter_drive=1.5, peak=0.74)
    m.update({k: v for k, v in spec.get("music", {}).items() if k != "accents"})
    s = [sc["startMs"] / 1000 for sc in scenes]
    at = lambda k: s[min(k, len(s) - 1)]
    m["layers"] = {
        "arp": {"from": 0.0, "gain": 0.09, "gain_full": 0.11, "full_from": at(2)},
        "bass": {"from": at(1), "gain": 0.24},
        "hats": {"from": at(1), "soft_gain": 0.06, "full_from": at(3)},
        "kick": {"from": at(2), "gain": 0.6},
        "snare": {"from": at(3), "gain": 0.3},
    }
    acc = []
    for sc in scenes[1:]:
        t = round(sc["startMs"] / 1000 + 0.25, 2)
        kind = sc.get("kind")
        if kind == "stats":
            acc.append({"type": "scale", "t": t + 0.1, "step": 0.075, "preset": "pentatonic12", "dur": 0.14, "gain": 0.13})
        elif kind == "cover":
            acc += [{"type": "bell", "t": t, "midi": 79, "dur": 0.25, "gain": 0.16},
                    {"type": "bell", "t": t + 0.12, "midi": 84, "dur": 0.45, "gain": 0.16}]
        elif kind == "grid":
            n = len(sc.get("items", []))
            acc += [{"type": "click", "t": round(t + 0.18 * k, 2)} for k in range(n)]
        else:
            acc.append({"type": "click", "t": t})
    acc += spec.get("music", {}).get("accents", [])
    acc.append({"type": "stab", "t": m["final_at"], "notes": [60, 64, 67, 72, 76], "bass": 36})
    m["accents"] = sorted(acc, key=lambda a: a["t"])
    return m


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 2:
        sys.exit(__doc__)
    recipe, work = (pathlib.Path(a).resolve() for a in args)
    work.mkdir(parents=True, exist_ok=True)
    spec = expand(json.loads((recipe / "promo.json").read_text()), recipe)

    if "--no-voice" in sys.argv:
        old = (recipe / "narration.js").read_text()
        segments = json.loads(old[old.index("{"):old.rindex("};") + 1])["segments"]
    else:
        if not MAKE_CLIP.exists():
            sys.exit(f"missing {MAKE_CLIP}: check out the bounce-avatar repo beside this one")
        segments = speak(spec, work)

    for i, seg in enumerate(segments):  # does a line run into the next one?
        nxt = segments[i + 1]["startMs"] if i + 1 < len(segments) else DURATION * 1000 - 2000
        flag = "  <-- OVERLAPS the next line" if seg["endMs"] > nxt - 120 else ""
        print(f"  line {i + 1}: {seg['startMs'] / 1000:5.2f}-{seg['endMs'] / 1000:5.2f} s{flag}")

    scenes = resolve_scenes(spec, segments)
    page = {k: spec[k] for k in ("book", "mascot", "theme") if k in spec}
    page["scenes"] = scenes
    js = "/* generated by _shared/prepare.py from promo.json: do not edit */\n"
    js += "window.NARRATION = " + json.dumps({"segments": segments}, separators=(",", ":")) + ";\n"
    js += "window.PROMO = " + json.dumps(page, indent=1, ensure_ascii=False) + ";\n"
    (recipe / "narration.js").write_text(js)

    video = {
        "slug": spec["slug"],
        "title": f"{spec['book']['title']}: 30-second promo, narrated by {spec['mascot']['name']}",
        "duration": 30, "fps": 30, "animation": "animation.html",
        "output": {"name": spec["output"]},
        "formats": {
            "portrait": {"default": True, "width": 720, "height": 1280, "scale": 1.5, "suffix": ""},
            "landscape": {"width": 1280, "height": 720, "scale": 1.5, "suffix": "-landscape"},
        },
        "storyboard": [{"from": sc["startMs"] / 1000, "to": sc["endMs"] / 1000, "scene": sc.get("kind"),
                        "caption": re.sub(r"<[^>]+>", "", sc.get("head") or "")} for sc in scenes],
        "music": music_block(spec, scenes),
    }
    (recipe / "video.json").write_text(json.dumps(video, indent=2) + "\n")
    words = sum(len(s["pieces"]) for s in segments)
    print(f"prepared: {len(segments)} lines, {words} words, {len(scenes)} scenes -> narration.js, video.json")


if __name__ == "__main__":
    main()
