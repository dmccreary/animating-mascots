# 30-Second Book Promos, Narrated by the Mascots

Recipes for 30-second promo videos of the ten most-visited intelligent textbooks. Each one is
narrated by the book's own mascot. They follow the Bounce template in
`microsims/media/promo-30s`. Every book gets two videos from one recipe:

| Version | Frame | For |
|---|---|---|
| **Portrait** (default) | 1080 x 1920, 9:16 | YouTube Shorts, TikTok, Instagram Reels |
| Landscape | 1920 x 1080, 16:9 | YouTube, LinkedIn, slides |

**Only the recipes are in git. The videos never are.** Each book's videos go to their own
folder, `~/Movies/{book}-promo-30s/`:

```
~/Movies/ecology-promo-30s/
    ecology-promo-30s.mp4                   portrait, voice + music
    ecology-promo-30s-landscape.mp4         landscape, voice + music
```

No silent (picture-only) versions are kept: the build deletes them once the voice is mixed in.

## The ten books

The ranking is by GA4 page views over the 90 days to 2026-12-01, from the
[site analytics](https://dmccreary.github.io/intelligent-textbooks/sims/site-analytics/).

| Rank | Book | Narrator | Voice (Kokoro) | Recipe |
|---|---|---|---|---|
| 1 | Ecology | Bailey the Beaver | am_michael | [ecology/](ecology/promo.json) |
| 2 | Beginning Electronics | Volt the Robot | am_echo | [beginning-electronics/](beginning-electronics/promo.json) |
| 3 | Introduction to Physics | Bounce *(guest: the book has no mascot)* | am_puck | [intro-to-physics-course/](intro-to-physics-course/promo.json) |
| 4 | Learning Python | Monty the Python | am_fenrir | [learning-python/](learning-python/promo.json) |
| 5 | Circuits 1 | Sparky the Lightbulb | am_liam | [circuits/](circuits/promo.json) |
| 6 | MicroSim Search and Similarity | Bounce *(guest: the site has no mascot)* | am_puck | [search-microsims/](search-microsims/promo.json) |
| 7 | Biology | Gregor the Tree Frog | am_eric | [biology/](biology/promo.json) |
| 8 | Learning MicroPython | Monty the MicroPython Snake | am_adam | [learning-micropython/](learning-micropython/promo.json) |
| 9 | Agent Skills for Intelligent Textbooks | Kit the Otter | af_nova | [ibook-skills/](ibook-skills/promo.json) |
| 10 | MicroSims for Education | Bounce | am_puck | `microsims/media/promo-30s/` (the original template) |

## Two kinds of mascot

- **Bounce** is a traced vector rig (`bounce-avatar/frame.html`). His mouth takes one of nine
  shapes from the voice's phoneme times; he also blinks, bounces and gestures. He runs in his
  render mode (`?render&seed=7`, on the `render-mode` branch), and the renderer steps his clock
  through `window.__seek`.
- **Every other mascot** is a set of drawn pose pictures (transparent PNGs from the book's
  `docs/img/mascot/`), with no rig yet. `promo.js` swaps the poses scene by scene. The mascot
  bobs and tilts on every spoken word, breathes when idle, pops in at the start and hops at the
  finale. The mouth does not move: that needs a traced rig like Bounce's.

## Rebuild

```bash
media/promos/build-all.sh                     # all ten, full quality (a few minutes per book)
media/promos/build-all.sh ecology biology     # only these
media/promos/_shared/build.sh media/promos/ecology --preview   # one book, half size, 10 fps
media/promos/_shared/build.sh media/promos/ecology --format portrait
media/promos/_shared/check.sh media/promos/ecology             # contact sheets of a few frames
```

`build.sh` runs three steps:

1. **Voice.** `prepare.py` speaks each line of `promo.json` with the mascot's Kokoro voice,
   through `bounce-avatar/tools/make-clip.py`, offline and free. It writes `narration.js`: the
   word and phoneme times, plus the scene list with each scene's start time worked out from the
   words. It also writes `video.json`: the storyboard and a music block, with its sound accents
   on the scene changes.
2. **Picture and music.** The `video-of-kit-generator` skill's `build_video.sh` renders
   `animation.html` frame by frame with headless Chromium. It also synthesizes the chiptune
   bed from `video.json`.
3. **Mix.** The voice goes over the music, with the music ducking under it. The mix is
   normalized to -14 LUFS.

### Needs

| What | Where |
|---|---|
| The book repos and `bounce-avatar` beside this one, in `~/Documents/ws` | pictures are read from the books' own `docs/` folders, never copied |
| `bounce-avatar` on its `render-mode` branch | `frame.html?render` and `tools/make-clip.py` |
| The `tts` conda env | Python 3.11 with `kokoro`, `torch==2.2.2`, `numpy<2`, `soundfile` |
| The `mkdocs` conda env | `python3` with Playwright (Chromium) and numpy, for rendering |
| The `video-of-kit-generator` skill | `~/.claude/skills/` |
| ffmpeg | on PATH |

## Files

| File | What it is |
|---|---|
| `{book}/promo.json` | **The recipe:** the book, mascot, voice, theme colors, the script (`beats`) and the `scenes` |
| `{book}/animation.html` | A copy of `_shared/animation.html`; open it in a browser to preview (`?format=portrait`) |
| `{book}/narration.js`, `{book}/video.json` | Generated by `prepare.py`: do not edit |
| `_shared/promo.js`, `_shared/promo.css` | The page: layouts for both formats, and every scene kind |
| `_shared/prepare.py`, `_shared/build.sh`, `_shared/check.sh` | The build |
| `build-all.sh` | All ten books, in rank order |

## Writing a recipe (`promo.json`)

- **Pictures:** `"ws:{repo}/docs/..."` names a file in a book repo beside this one.
  `prepare.py` checks that it exists and turns it into a relative path.
- **Beats:** one spoken line each. A line starts right after the one before it ends. Add
  `"gap"` (seconds) to add a pause before a line, `"pause"` to set the exact
  silence before it (measured in the sound), or `"at"` to pin its start. "Hi!", "I'm {name}!" and
  the catchphrase are always separate lines, the last two with `"pause": 0.45`. `prepare.py`
  prints every line's start and end time and flags overlaps. The last line must end by 28 s.
- **Scenes** start at their line's first word (`"beat"`, counting from 0), or at a named
  `"word"` in that line. Each scene has a `"kind"`:

| Kind | Fields |
|---|---|
| `shot` | `img`; `chip: {tag, text}`; `fit: "fill"` for photos; `crop: [x,y,w,h]` with `size: [w,h]`; `zoom`, `origin`; `bg: false` |
| `grid` | `items: [{img, label, pos}]` (up to 4); `stagger` (ms) |
| `stats` | `items: [{n, label, word, plus}]`: each number counts up when its `word` is spoken |
| `title` | `big`, `small`, `pills` (strings, or `{text, word}`) |
| `cover` | the book cover and address; `free` (pill text) and `freeWord`; `pos` |

  Every scene can set `head` (the headline, `<em>` for the accent color; leave it out to keep
  the last headline, or set `null` for none) and `pose` (a key of `mascot.poses`).
- **Facts:** every number in a script comes from the book's own repo (chapter folders,
  `learning-graph.csv`, `glossary.md`, quiz files) as of 2026-12-18. Recount before reusing a
  recipe much later.
