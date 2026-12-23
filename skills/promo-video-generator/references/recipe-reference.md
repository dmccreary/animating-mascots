# Recipe Reference: `media/promos/{book}/promo.json`

`prepare.py` compiles this file into `narration.js` (word and phoneme times, plus the resolved
scenes) and `video.json` (formats, storyboard and music), both generated. The page
(`_shared/promo.js`) builds every animation from them.

## Top level

| Field | Required | Meaning |
|---|---|---|
| `slug` | yes | the book's repo name |
| `output` | yes | video name and folder: `{slug}-promo-30s` |
| `book.title` | yes | the book's title |
| `book.kicker` | no | small caps line above every headline (default: the title) |
| `book.url` | yes | the published site; shown under the cover |
| `book.cover` | yes | `ws:` path of the cover |
| `mascot.name` | yes | used in titles and credits |
| `mascot.rig` | yes | `"png"` (pose pictures) or `"bounce"` (the traced, lip-synced Bounce) |
| `mascot.poses` | png | `{welcome, tip, thinking, encouraging, celebration}` -> `ws:` paths |
| `mascot.lipsync` | no | `true` gives the pose pictures a moving mouth. Only for a dark smile line on a pale face, like Volt's; see "Lip-sync for a drawn mascot" in `media/promos/README.md` |
| `mascot.frame`, `mascot.seed` | bounce | `"ws:bounce-avatar/frame.html"`, `7` |
| `theme` | no | CSS colors: `accent` (kicker, numbers, URL), `accent2` (`<em>`, pills), `word` (the spoken-word highlight), `bg1`/`bg2`/`bg3` (background gradient), `glow` |
| `voice`, `speed` | yes | a Kokoro voice (`am_*`/`af_*`), and 1.05-1.15 |
| `gap` | no | default pause between lines, in seconds (0.05), added to the silence the voice leaves around each clip |
| beat `pause` | no | exact real silence before this line, in seconds, measured in the sound; use 0.45 on the name line and on the catchphrase line |
| `bubbleChars` | no | max characters per speech-bubble chunk (38) |
| `beats` | yes | the script: `[{text, gap?, at?}]`. The first two are always `"Hi!"` and `"I'm {name}!"`, then the catchphrase, the last two with `"pause": 0.45`. A beat's own `gap` or `pause` is not stretched by auto-spread |
| `scenes` | yes | the picture: see below |
| `music` | no | `seed`, `bpm` (112-128), `transpose`, `progression` (from C, G, Am, F, Dm, Em), `final_chord`, extra `accents` |

Vary `music.seed`, `bpm`, `transpose` and `progression` per book so the beds don't sound
identical. The sound accents (clicks on cuts, a rising scale under the counters, a bell pair on
the cover, a final chord at 29 s) are placed automatically from the scene times.

## Scenes

Each scene starts 0.25 s before its anchor: the first word of `beat` (0-based), or the named
`word` in that beat. It ends when the next scene starts. The first scene starts at 0.

Common fields: `beat`, `word`, `kind`, `head` (headline: a string; leave it out to keep the
previous one; `null` for none), `pose` (leave it out to keep the previous one).

### `shot`: one picture

| Field | Meaning |
|---|---|
| `img` | `ws:` path |
| `chip` | `{tag, text}`: a dark label at bottom left, e.g. `{"tag": "MicroSim", "text": "Rain Shadow Effect"}` |
| `fit` | `"fill"`: cover the card (photos); default: contain with a blurred backdrop |
| `size`, `crop` | `[w,h]` of the source, and `[x,y,w,h]` to show (source px) |
| `zoom`, `origin` | push-in scale (1.06) and its transform origin (`"50% 50%"`) |
| `bg` | `false` to drop the blurred backdrop |

### `grid`: up to four tiles

`items: [{img, label, pos}]`, where `pos` is an object-position such as `"50% 45%"`; `stagger`
is the ms between tiles (180; use about 600 when the narration names them one by one).

### `stats`: counters

`items: [{n, label, word, plus, prefix}]`. Each number counts up in 10 steps over 0.8 s,
starting when its `word` is spoken (else staggered from the scene start). `plus` adds a "+"
when it lands. `note`: a small line under the counters. Use three items. Four fit, but they
are crowded in portrait.

### `title`: a statement card

`big` (supports `<em>`), `small`, and `pills`: strings, or `{text, word}` to pop each pill
in as its word is spoken.

### `cover`: the finale

Shows `book.cover` (or `img`) with the URL and a pill. `free` is the pill text; `freeWord` is
the word it appears on; `pos` sets the cover's object-position. The mascot switches to
`celebration` and hops when this scene starts.

## Layout (fixed in `_shared/promo.css`)

| | Landscape 1280x720 | Portrait 720x1280 |
|---|---|---|
| Headline | top left, 44 px, 1 line | y 172, 46 px, up to 2 lines |
| Card | x 500, y 128, 740x510 | x 40, y 332, scale 0.811 (600x413) |
| Mascot | bottom left, 340 px box | x 22, y 768, 260x250 |
| Bubble | above the mascot | right of the mascot, tail pointing left |
| Shorts keep-clear | none | top 165, bottom 255, right 80 px |

Change the layout only in `promo.css`, for all books at once, and re-check every book.
