---
name: promo-video-generator
description: Creates a 30-second promo video for an intelligent textbook, narrated by the book's mascot, in two formats - portrait 1080x1920 (YouTube Shorts, the default) and landscape 1920x1080. Writes a promo.json recipe (script, scenes, theme) in animating-mascots/media/promos/{book}/, voices the script offline with Kokoro, renders one shared Web-Animations page frame by frame with headless Chromium, synthesizes a chiptune bed that ducks under the voice, and writes the two MP4s to ~/Movies/{book}-promo-30s/, with a ready-to-paste YouTube title, description and tags beside them, then lists the finished promo in TODO.md as ready to publish. Only the recipe goes in git. Use when asked for a book promo, a 30-second textbook video, a mascot-narrated teaser, promos for the top books by traffic, a YouTube title or description for a promo, or to refresh an existing promo.
license: Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)
metadata:
  ibook.version: "2.0"
---

# Promo Video Generator

**Version:** 2.0

Turns one intelligent textbook into a 30-second, 30 fps promo narrated by its mascot, built
from one recipe in two versions:

| Version | Frame | For | File |
|---|---|---|---|
| **Portrait** (default) | 1080 x 1920, 9:16 | YouTube Shorts, TikTok, Reels | `~/Movies/{book}-promo-30s/{book}-promo-30s.mp4` |
| Landscape | 1920 x 1080, 16:9 | YouTube, LinkedIn, slides | `~/Movies/{book}-promo-30s/{book}-promo-30s-landscape.mp4` |

The machinery already exists in the animating-mascots repo. **Do not write new rendering
code for a book.** Each book needs only a `promo.json`. Everything else is shared:

```
animating-mascots/media/promos/
  _shared/prepare.py       voice (Kokoro) -> narration.js + video.json
  _shared/build.sh         prepare -> render -> mix -> ~/Movies/{book}-promo-30s/
  _shared/check.sh         contact sheets of chosen moments, both formats
  _shared/promo.js/.css    the page: both layouts and every scene kind
  _shared/animation.html   copied into each book folder unchanged
  {book}/promo.json        THE RECIPE: the only file you write by hand
  build-all.sh             several books in one run
```

It is the Bounce template (`microsims/media/promo-30s`) made data-driven, so ten books share
one page.

It follows the workflow the *Animating Mascots* textbook teaches. Read
`references/mascot-workflow.md` first: it maps each chapter to a step here and names the
stages the skill does not do yet.

## Rules (not negotiable)

1. **No media in git.** The videos go to `~/Movies/{book}-promo-30s/`, one folder per book,
   holding only the portrait and landscape MP4s, the `.srt` captions and `youtube-description.txt`. Silent (picture-only) videos are made only as
   inputs to the mix, and `build.sh` deletes them. Frames, WAVs and voice clips live in temp
   folders or `~/Library/Caches/book-promo-voices/`. `media/.gitignore` blocks media files.
2. **No copied pictures.** Reference screenshots, poses and covers in the book's own repo with
   `"ws:{repo}/docs/..."`. `prepare.py` checks that each file exists. Never copy an image into
   animating-mascots.
3. **Every fact comes from the book's repo, recounted today.** `book-metrics.json` is often
   stale: count chapter folders, `main.html` sim folders, `learning-graph.csv` rows, glossary
   `####` headings and quiz files yourself. Round down with "more than" rather than overstate.
   Do not say "AP" (the books disclaim College Board affiliation). Never invent prices,
   awards, users or outcomes.
4. **Only American Kokoro voices** (`am_*`, `af_*`). `make-clip.py` runs the American English
   pipeline, so a British voice speaks with American pronunciation. Give each mascot a
   different voice than the other books use (see the voice table in
   `references/script-guide.md`).
5. **Respect the mascot's character sheet:** name, catchphrase, pronouns (Kit the Otter is
   they/them), puns. Read `book-mascots/docs/mascots/{book}/index.md` and the book's
   `docs/img/mascot/character-sheet.md` if present. Watch for copy-paste errors in those
   sheets: Kit's sheet ends with Gregor's catchphrase.
6. **Never start or kill `mkdocs serve` / `zensical serve`.** This skill does not need them.
7. **Look before you render.** Run `check.sh` and read both contact sheets before every full
   build. A full build takes about 15 minutes per book; a check takes 30 seconds.
8. **No paid service without a yes.** The build is free; its one network request is for the
   font. Ask before using any paid art, video or voice service.

## Prerequisites (check once)

| Need | Check |
|---|---|
| Book repos, `book-mascots` and `bounce-avatar` side by side in `~/Documents/ws` | `ls ~/Documents/ws/{book} ~/Documents/ws/bounce-avatar` |
| `bounce-avatar` on its `render-mode` branch (`frame.html?render`, `tools/make-clip.py`) | `git -C ~/Documents/ws/bounce-avatar branch --show-current` |
| `tts` conda env with Kokoro | `$CONDA/envs/tts/bin/python -c "import kokoro"` |
| `mkdocs` conda env with Playwright + numpy | `$CONDA/envs/mkdocs/bin/python3 -c "import playwright, numpy"` |
| The `video-of-kit-generator` skill (its renderer, soundtrack synth and checks) | `ls ~/.claude/skills/video-of-kit-generator/scripts` |
| ffmpeg | `command -v ffmpeg` |

`CONDA=/usr/local/Caskroom/miniforge/base`. Override paths with `TTS_PYTHON`, `RENDER_BIN`,
`KIT_VIDEO_SKILL`, `VIDEO_OUT_ROOT`, `BOUNCE_AVATAR`, `PROMO_VOICE_CACHE`.

## Workflow

Work from the animating-mascots repo root. Set `P=media/promos`.

### 1. Pick the books

When asked for the "top N" books, read the analytics CSV the site-analytics MicroSim loads:
`https://dmccreary.github.io/intelligent-textbooks/sims/site-analytics/ga4-pageviews-results.csv`
(ranked by GA4 page views). Report the ranking and its date to the user. Some top entries are
not textbooks (`search-microsims`, `ibook-skills`). Include them unless the user says
otherwise, and say so. Skip a book that already has `$P/{book}/promo.json` unless asked to
refresh it.

### 2. Gather facts and visuals (parallel research agents work well, one per 3 books)

For each book collect, from the repo only:

- `site_name`, URL, a one-sentence description and the audience (`docs/course-description.md`)
- counts, recounted (rule 3)
- the mascot's name, species, catchphrases, pronouns and pose PNGs (`docs/img/mascot/`, or
  `book-mascots/docs/mascots/{book}/`). Use only the transparent poses: `welcome`, `tip`,
  `thinking`, `encouraging`, `celebration`.
- 3-5 striking visuals with their pixel sizes. Open each screenshot and judge it (see
  `references/visuals-guide.md`).
- the cover (`docs/img/cover.png`) and its size

**No mascot?** Use Bounce as a guest narrator (`"rig": "bounce"`). He is the only mascot with a
traced lip-sync rig. Tell the user the book has no mascot of its own.

### 3. Write the script and storyboard

Read `references/script-guide.md`. In short: 7-8 lines (counting "Hi!" and the name) and 57-73 words. Open with "Hi!",
"I'm {name}!" and the catchphrase as three separate lines: the pauses after "Hi" and after the
name are required. Then say what the book is and who it is for, name three visuals
as you show them, give a numbers line, add a character line, and close with "{Title}. Free
online, for every {reader}." Anchor each scene to the word that names it.

### 4. Write `$P/{book}/promo.json`

Start from `assets/promo-template.json`; the field reference is `references/recipe-reference.md`.
Copy `$P/_shared/animation.html` into `$P/{book}/` unchanged. Pick theme colors from the
book's cover or mascot.

### 5. Time and check (iterate here)

```bash
$CONDA/envs/tts/bin/python $P/_shared/prepare.py $P/{book} "$(mktemp -d)"   # voices + timing
$P/_shared/check.sh $P/{book} /tmp/check-{book} 1.5,5,8.7,10.6,12.5,15.5,18.5,21,24,28.3
```

`prepare.py` prints every line's start and end and any overlap. It also spreads spare time
between short scripts (at most 0.9 s per gap) so the last line ends near 27 s. Voices are
cached, so re-timing takes under a second unless a line's text, voice or speed changed. Read
both sheets (`portrait.png` has the yellow Shorts safe box) against
`references/quality-checklist.md`. Fix `promo.json`, re-run, and look again.

Then prove the page draws from its clock alone (chapter 18), once per new recipe and after
any change to `_shared/`:

```bash
skills/promo-video-generator/scripts/check_determinism.sh $P/{book}
```

A Bounce recipe can differ by a few pixels near the mascot in portrait, because his rig
steps forward from the last frame it drew. Report it; do not hide it. A difference in a
`png` recipe is a fault to fix.

### 6. Build

```bash
$P/_shared/build.sh $P/{book}                 # both formats, ~15 min; run in the background
$P/_shared/build.sh $P/{book} --preview       # half size, 10 fps, ~3 min: proves the pipeline
$P/build-all.sh book-a book-b                 # several, one after another
```

On a 16-core machine, run **two builds at a time**, not more: each render already uses 4
Chromium workers. Add new books to `RANKED` in `build-all.sh`.

### 7. Verify

`build.sh` prints, per format: frame size, duration, loudness, and the repo-hygiene check.

| Check | Pass |
|---|---|
| Duration | 30.0 s |
| Frame | portrait 1080x1920, landscape 1920x1080 |
| Final loudness (after the voice mix) | -14 LUFS, +/- 1 |
| True peak | at or below -1 dBFS |
| `~/Movies/{book}-promo-30s/` | exactly two MP4s, no `-silent`; plus the `.srt`, and `youtube-description.txt` after step 8 |
| Repo | `OK: no rendered media inside`; `git status` shows only `media/promos/{book}/` (and `TODO.md` after step 9) |

Then write the caption file and one contact sheet of each finished video, and read the sheets:

```bash
skills/promo-video-generator/scripts/make_captions.py {book}
ffmpeg -nostdin -i ~/Movies/{book}-promo-30s/{book}-promo-30s.mp4 -vf "fps=1/2,scale=216:-1,tile=5x3" -frames:v 1 "$(mktemp -d)/sheet.png"
```

You cannot listen to the result or judge the lip sync. Say so, and give the user the `open` command for each file.
To spot-check the finished picture, extract frames:
`ffmpeg -ss 12 -i FILE -frames:v 1 /tmp/f.png`.

### 8. Write the YouTube title and description

Read `references/youtube-guide.md`. Write the title, description and tags to
`~/Movies/{book}-promo-30s/youtube-description.txt`, then run the guide's checks. You can do this
while the build runs: it needs only `promo.json` and the book's repo. If the user asks only for
a title or description for an existing promo, do just this step.

Never upload or post to YouTube. The user does that.

### 9. Add the promo to TODO.md

Always do this, without asking, as soon as steps 7 and 8 pass for a book:

```bash
skills/promo-video-generator/scripts/add_publish_todo.py {book}
```

It adds both videos to "Ready to publish" in the repo's `TODO.md`, and removes the book's old
"Not ready yet" lines. It refuses, and lists the reasons, if a video is missing, older than
`promo.json` or not 30 s long, if a `-silent` file is left, or if `youtube-description.txt` is
not written. Fix the cause; do not add the lines by hand.

When the user gives a YouTube link for a promo, tick that video's line (`- [x]`), put the link at
the end, and move it to "Published". Drop tracking tags such as `?feature=share`.

### 10. Report and commit

Report each book's two video paths and caption file, which mouth it has
(`references/mascot-workflow.md`), its narrator and voice, the script, and any fact you rounded or
could not verify. Show the YouTube title, description and tags in separate code blocks, so each
can be copied on its own. Commit `media/promos/{book}/` (promo.json, animation.html, and the
generated narration.js and video.json) only when the user asks.

## Files in this skill

| File | Purpose |
|---|---|
| `references/mascot-workflow.md` | the textbook's stages, what is missing, rigs, tool licenses |
| `scripts/make_captions.py` | writes the `.srt` caption file from the word times |
| `scripts/check_determinism.sh` | renders one moment twice and compares |
| `references/script-guide.md` | the 30-second structure, word budget, voices, timing rules |
| `references/visuals-guide.md` | choosing and cropping screenshots and photos |
| `references/recipe-reference.md` | every `promo.json` field and scene kind |
| `references/youtube-guide.md` | the YouTube title, description and tags: layout, limits and checks |
| `references/quality-checklist.md` | what to look for in contact sheets and finished videos |
| `scripts/add_publish_todo.py` | checks that a promo is ready, then adds it to `TODO.md` |
| `assets/promo-template.json` | a complete recipe to copy (Ecology) |

## Troubleshooting

| Symptom | Fix |
|---|---|
| `NOT READY: ...` from `add_publish_todo.py` | do what each listed reason says, then run it again |
| `missing picture: ...` | wrong `ws:` path; `ls` the repo; Circuits keeps poses in `docs/img/mascots/` (plural) |
| `scene N: word 'x' is not in line M` | the anchor word must be spoken in that beat; hyphens and apostrophes are ignored |
| `WARNING: scene N is only ... ms long` | two anchors are adjacent words: anchor to words at least 1 s apart, or merge into a `grid` |
| A line `OVERLAPS the next line`, or the last line ends after 28 s | cut words, or raise `speed` (1.05-1.15) |
| Long silences between lines | the script is short: add a few words; auto-spread stops at 0.9 s per gap |
| Counters stop mid-roll in a sheet | that moment is mid-count (they take 0.8 s): check a later time |
| Mascot looks blurry | its PNG is small (Kit's are 400 px tall): accept, or ask for larger poses |
| Bounce does not move | `bounce-avatar` is not on `render-mode`: `frame.html` lacks `window.__seek` |
| A British-sounding voice says words oddly | use an `am_*`/`af_*` voice (rule 4) |
| Build REFUSING | the output or work folder is inside a git repo |
