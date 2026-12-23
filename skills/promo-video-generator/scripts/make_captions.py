#!/usr/bin/env python3
"""Write a promo's caption file (SubRip) from the same word times that drive the picture.

    make_captions.py BOOK [OUT_DIR]

Reads media/promos/BOOK/narration.js. Writes OUT_DIR/BOOK-promo-30s.srt
(OUT_DIR defaults to ~/Movies/BOOK-promo-30s). One cue per spoken line, so the text
comes from the script and never from speech recognition. Upload it with both videos:
burned-in captions cannot be read by a screen reader or resized.
"""
import json
import pathlib
import sys

REPO = pathlib.Path(__file__).resolve().parents[3]


def stamp(ms):
    s, ms = divmod(int(ms), 1000)
    return f"00:{s // 60:02d}:{s % 60:02d},{ms:03d}"


def main():
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    book = sys.argv[1]
    js = (REPO / "media/promos" / book / "narration.js").read_text()
    start = js.index("{", js.index("window.NARRATION"))
    segs = json.JSONDecoder().raw_decode(js[start:])[0]["segments"]
    out_dir = pathlib.Path(sys.argv[2]) if len(sys.argv) == 3 else pathlib.Path.home() / "Movies" / f"{book}-promo-30s"
    out_dir.mkdir(parents=True, exist_ok=True)
    cues = []
    for i, s in enumerate(segs):
        end = s["endMs"] + 200
        if i + 1 < len(segs):
            end = min(end, segs[i + 1]["startMs"])
        cues.append(f"{i + 1}\n{stamp(s['startMs'])} --> {stamp(end)}\n{s['text']}\n")
    out = out_dir / f"{book}-promo-30s.srt"
    out.write_text("\n".join(cues), encoding="utf-8")
    print(f"{len(cues)} cues -> {out}")


if __name__ == "__main__":
    main()
