# The Book's Workflow, and Where a Promo Stands in It

*Animating Mascots* (this repo, `docs/chapters/`) teaches one path from a drawing to a
talking mascot. A promo is the last stretch of it. This file says which stages the skill
runs, which it only asks you to check, and which are still missing.

| Stage | Chapter | In this skill | Status |
|---|---|---|---|
| Character sheet, art, cutout | 5 | read the book's sheet and poses | manual |
| Trace to named vector parts | 6 | none | **missing** |
| Rig, rest pose, pose library | 7 | Bounce (`bounce-avatar`); Slate in `media/mascots/slate/rig/`, not yet wired into `promo.js` | **missing for other mascots** |
| Blink, gaze, breathing, gestures | 9 | Bounce: yes. PNG poses: breathing, bob and pose swaps only | partial |
| Voice (Kokoro) | 12, 13 | `prepare.py` | automatic |
| Word and phoneme times | 14 | `prepare.py`, `narration.js` | automatic |
| Nine-shape lip sync | 15 | Bounce, and Volt through `make_mouth.py` | partial |
| Storyboard, both formats, safe area | 18 | `promo.json`, `check.sh` | automatic + review |
| Deterministic frames, ducking, -14 LUFS | 18 | `build.sh`, `check_determinism.sh` | automatic |
| Burned-in captions and a caption file | 18 | the bubble, `make_captions.py` | automatic |
| Rights, AI disclosure, publishing | 18, 20 | `youtube-guide.md`; the user uploads | manual |
| Lip sync review, watching the file | 19 | the user | manual |

## Giving a mascot its mouth

In order of effort. Say which one a promo uses.

1. **Pose pictures** (default): no moving mouth.
2. **Mouth over the picture** (chapter 15): `"lipsync": true`. `make_mouth.py` only handles a
   dark smile line on a pale face. Check the mouth place in every pose before a full build.
3. **A traced rig** (chapters 6 and 7): art traced into named parts, with blinks and gestures.
   The skill cannot make one. Do it as a separate task for that mascot, following
   chapters 6, 7, 9 and 15, and keep it with the mascot, not in a promo folder.

A rig can join the shared page when it can draw any moment on request through
`window.__seek(ms)`, takes its mouth shapes from `narration.js`, and seeds its random
blinks. `bounce-avatar/frame.html?render` is the working example. `promo.js` knows only
`png` and `bounce`, so a new rig also needs a `mascot.rig` branch there.

## Tools and licenses

The build needs no paid license. Kokoro (Apache-2.0), FFmpeg and x264 (LGPL/GPL),
Playwright (Apache-2.0), Chromium, numpy, SciPy, Pillow and the Rubik font (OFL) are free.
Espeak-ng, which Kokoro's text-to-phoneme step can fall back on, is GPL: that matters if
you ship the program, not the videos. Paid services can enter only when art is made:
an AI image or video model (the book's Seedance reference clip), a commercial vectorizer,
Rive's paid plan, or Adobe Character Animator. Ask before spending, and check the price
that day.
