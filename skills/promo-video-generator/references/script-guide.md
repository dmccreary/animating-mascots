# Script Guide: 30 Seconds, Narrated by the Mascot

## The shape

| Line | About | Purpose | Example (Ecology, Bailey the Beaver) |
|---|---|---|---|
| 1 | 0-1 s | greeting, a line of its own | "Hi!" |
| 1b | 1-4 s | hook: name, then the catchphrase on its own line | "I'm Volt!" "Let's light it up!" |
| 2 | 3-8 s | what the book is (and for whom) | "In ecology, everything's connected, and here you can watch it happen." |
| 3 | 8-14 s | three named visuals, one scene each | "Explore carbon cycles, rain shadows and energy pyramids in eighty-three hands-on simulations." |
| 4 | 14-19 s | the numbers line (stats scene) | "Seventeen chapters, three hundred eighty concepts, and a quiz for every chapter." |
| 5 | 19-24 s | audience or character line | "It's built for high school students who want to think like an ecologist." |
| 6 | 24-27 s | close: title, free, the reader | "Ecology. Free to read online, in every classroom." |

- **Word budget:** 57-73 words at `speed` 1.1. More than about 75 words will not fit; fewer
  than about 55 leaves long gaps even after auto-spread.
- **Timing:** the last word must end by 28 s. Aim for about 27 s. The finale (cover, hop and
  closing chord) needs the last 2-3 seconds. `prepare.py` prints each line's times.
- **Numbers:** write them as words ("one hundred four", "twenty-six"). The `stats` items name
  the spoken word that starts each counter (`"word": "Seventeen"`). Prefer counts that are
  stable and impressive: chapters, simulations, concepts, quiz questions, project kits. Use
  `"plus": true` with "more than seventy" when the exact count includes utility sims (for
  example `graph-viewer`, test sims).
- **Name what is shown.** Every visual in line 3 is a scene anchored to the word that names it
  ("rain", "energy"). Two anchors must be at least about 1 s apart. Adjacent words ("animal
  and plant cells") go in one `grid` scene.
- **Use the mascot's own words:** the catchphrase in line 1, a signature phrase in line 5
  ("Bugs are just puzzles waiting to be solved!", "Failure is just data."). Quote the book's
  course description where it is punchy.
- **The close** says the title, then "Free online, for every {builder|coder|engineer|
  investigator}" or "Free to read online". The cover scene shows the URL, so the voice does not
  need to say it.
- **Avoid:** "AP"; claims about outcomes, popularity or prices you cannot point to in the repo;
  and reading the on-screen headline word for word (headline and voice should say different
  things).

## Pauses

**Rule: "Hi!" and the name are each a line of their own, with a pause after both.** Never write
"Hi, I'm Volt! Let's light it up!" as one line: Kokoro barely pauses at a comma or an
exclamation point, so the greeting, the name and the catchphrase run together. Write three beats:

```json
{"text": "Hi!"},
{"text": "I'm Volt!", "pause": 0.45},
{"text": "Let's light it up!", "pause": 0.45}
```

`pause` is real silence, which `prepare.py` measures in the sound itself, so it is the same for
every voice. Don't judge a pause by the printed line times: the voice tool marks "Hi" as finished
up to 0.2 s before it has faded out. A `gap` doesn't work here either, because the silence around
a clip differs from voice to voice. Auto-spread never stretches a `pause`. If the name has no
catchphrase after it, the next line's normal gap is enough. Every promo follows this rule,
including hand-built ones like the MicroSims promo.

Kokoro adds about 0.35 s of silence around every clip, so lines already sound separated with
the default `gap` (0.05 s). Add `"gap": 0.25` before a line that needs a longer breath. `prepare.py` adds up to 0.9 s more
per gap when a script runs short, except before a line that sets its own `gap`: that pause stays
exactly as written. Pin a line with `"at"`
only to sync with something exact.

## Voices

Kokoro voices used so far. Give a new mascot one that is not taken, and use American voices
only:

| Voice | Mascot (book) |
|---|---|
| am_puck | Bounce (microsims; guest in intro-to-physics-course, search-microsims) |
| am_michael | Bailey the Beaver (ecology) |
| am_echo | Volt the Robot (beginning-electronics) |
| am_fenrir | Monty the Python (learning-python) |
| am_liam | Sparky the Lightbulb (circuits) |
| am_eric | Gregor the Tree Frog (biology) |
| am_adam | Monty the MicroPython Snake (learning-micropython) |
| af_nova | Kit the Otter (ibook-skills) |

Still free: `af_heart`, `af_bella`, `af_nicole`, `af_sarah`, `af_sky`, `af_river`,
`af_jessica`, `af_kore`, `af_aoede`, `af_alloy`, `am_onyx`, `am_santa`. Match the voice to the
character sheet. Do not infer a gender from a name; follow the sheet's pronouns.

## Scene plan (typical)

| Scene | Beat | Kind | Pose |
|---|---|---|---|
| hook | 0 | `shot` of the most striking visual | `welcome` |
| what it is | 1 | `title` (big line + pills) or a second `shot` | `tip` |
| visuals | 2, anchored to words | 2-3 `shot`s, or one `grid` | (keep) |
| numbers | 3 | `stats` (3 counters) | `encouraging` |
| character | 4 | `title` with the mascot's phrase, or a `shot` | `thinking` |
| finale | 5 | `cover` | `celebration` (the mascot hops) |

Headlines (`head`) are short (2-5 words, about 30 characters), with `<em>` on the accent word.
They must wrap well in portrait. Set `head: null` on a `title` scene: its big line is the
headline.
