#!/usr/bin/env python3
"""Add a finished promo to "Ready to publish" in animating-mascots/TODO.md.

    add_publish_todo.py BOOK            e.g. ecology (a folder in media/promos/, or microsims)
    add_publish_todo.py BOOK --check    say whether it is ready; change nothing

A promo is ready when both MP4s exist, are 30 s long and newer than the recipe, no -silent input
is left behind, and youtube-description.txt is written. Anything else is refused, with the reasons.
Running it twice is safe. A video already ticked off as published is left alone.
"""
import argparse
import datetime
import json
import os
import pathlib
import re
import subprocess
import sys

REPO = pathlib.Path(__file__).resolve().parents[3]
TODO = pathlib.Path(os.environ.get("PROMO_TODO", REPO / "TODO.md"))
MOVIES = pathlib.Path(os.environ.get("VIDEO_OUT_ROOT", pathlib.Path.home() / "Movies"))
READY = "### Ready to publish"
SECTION = "## Promo videos to publish on YouTube"


def find_promo(book):
    """(title, output name, folder, recipe file) for a book."""
    if book == "microsims":  # the original Bounce template keeps its recipe in its own repo
        # in several hand-written files, so compare the videos with the newest of them
        home = REPO.parent / "microsims/media/promo-30s"
        recipe = max((home / f for f in ("narration.json", "video.json", "animation.html")),
                     key=lambda f: f.stat().st_mtime)
        return ("MicroSims for Education", "microsims-promo-30s", MOVIES / "MicroSims-Promos", recipe)
    recipe = REPO / "media/promos" / book / "promo.json"
    if not recipe.is_file():
        sys.exit(f"no recipe: {recipe}")
    data = json.loads(recipe.read_text())
    return data["book"]["title"], data["output"], MOVIES / data["output"], recipe


def seconds(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", str(path)], capture_output=True, text=True).stdout.strip()
    try:
        return float(out)
    except ValueError:
        return 0.0


def problems(name, folder, recipe):
    found = []
    for video in (f"{name}.mp4", f"{name}-landscape.mp4"):
        path = folder / video
        if not path.is_file():
            found.append(f"missing {path}")
            continue
        if path.stat().st_mtime < recipe.stat().st_mtime:
            found.append(f"{video} is older than {recipe.name}: rebuild it")
        if abs(seconds(path) - 30) > 0.1:
            found.append(f"{video} is not a complete 30 s video")
    found += [f"{p.name} is still there: a build is running or failed"
              for p in sorted(folder.glob("*-silent.mp4"))]
    text = folder / "youtube-description.txt"
    if not text.is_file():
        found.append("youtube-description.txt is not written yet (step 8)")
    else:
        body = text.read_text()
        found += [f"youtube-description.txt has no {part} section"
                  for part in ("TITLE", "DESCRIPTION", "TAGS") if f"=== {part} ===" not in body]
    return found


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()

    title, name, folder, recipe = find_promo(args.book)
    bad = problems(name, folder, recipe)
    if bad:
        print(f"NOT READY: {title}")
        print("\n".join(f"  - {b}" for b in bad))
        sys.exit(1)
    if args.check:
        print(f"READY: {title}")
        return

    lines = TODO.read_text().splitlines() if TODO.is_file() else ["# TODO"]
    today = datetime.date.today().isoformat()
    shown = str(folder).replace(str(pathlib.Path.home()), "~")
    new = []
    for label, video in (("portrait Short", f"{name}.mp4"), ("landscape video", f"{name}-landscape.mp4")):
        if any(re.match(r"\s*- \[[xX]\]", l) and f"`{video}`" in l for l in lines):
            print(f"already published, left alone: {video}")
            continue
        # drop the old unticked line, wherever it is, so the promo moves instead of appearing twice
        lines = [l for l in lines if not (re.match(r"\s*- \[ \]", l) and f"`{video}`" in l)]
        new.append(f"- [ ] **{title}**: {label} `{video}` (ready {today}; text in "
                   f"`{shown}/youtube-description.txt`)")
    if not new:
        return

    if READY not in lines:
        if SECTION not in lines:
            lines += ["", SECTION]
        at = lines.index(SECTION) + 1
        lines[at:at] = ["", READY]
    start = lines.index(READY) + 1
    end = next((i for i in range(start, len(lines)) if lines[i].startswith("#")), len(lines))
    items = [l for l in lines[start:end] if l.strip()]
    lines[start:end] = [""] + items + new + [""]

    tmp = TODO.with_name(TODO.name + ".tmp")
    tmp.write_text("\n".join(lines).rstrip() + "\n")
    tmp.replace(TODO)
    print(f"added to {TODO}:")
    print("\n".join(new))


if __name__ == "__main__":
    main()
