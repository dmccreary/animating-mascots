# Slate's Rig

Slate as a vector puppet in SVG, traced by hand from
[`neutral.png`](../../../../docs/img/mascot/neutral.png). It uses no paid tool and no tracing program.

| File | What it is |
|---|---|
| `rig.js` | The puppet: named parts, nine mouth shapes, blinks, glances, breathing, five poses |
| `rig.html` | Slate saying the line in `narration.js`; open it in a browser |
| `narration.js` | A sample line (Kokoro `af_heart`, a stand-in and not a chosen voice for Slate) |
| `sheet.html`, `sheet.png` | The check sheet: every mouth shape, the blink, every pose |

## Using it

```js
const slate = SlateRig.create(element, window.NARRATION, { seed: 7 });
slate.draw(12400);                                // any millisecond, in any order
slate.pose({ mouth: 'D', blink: 1, gesture: 'wave' });
```

`rig.html` also offers `window.__seek(ms)`, which the promo renderer calls for each frame. It
repaints from scratch, because Chromium can otherwise smooth an edge differently depending on
the frame drawn before.

`window.NARRATION` is the same shape `prepare.py` writes: `segments`, each with `pieces`
(words) that carry `text`, `startMs`, `endMs` and `phonemes`.

**Parts** are SVG groups marked `data-part`: `legs`, `feet`, `body`, `arms`, `board`, `clapper`,
`stick`, `hinge`, `face`, `brow-*`, `eye-*`, `pupil-*`, `lid-*`, `mouth`, `tongue`, `teeth-*`,
`hands`.

**Gestures** start 200 ms before these words, and one that would collide with another is
skipped (the lists are `TRIGGER` and `POSES` in `rig.js`):

| Pose | Words |
|---|---|
| wave | hi, hello, welcome |
| point | look, tip, watch |
| clap (the stick snaps shut) | together, action |
| celebrate | yes, hooray, play |

## What `promo.js` would need

Nothing in `media/promos/` has been changed. To narrate a promo with this rig:

1. In `_shared/promo.js`, add a `rig === 'slate'` branch beside the `bounce` one. It makes the
   `.mascot` box, loads `rig.js`, calls `SlateRig.create(box, N)`, and sets `window.__seek` to
   draw at that time (with the same repaint lines as `rig.html`). It needs no iframe.
2. Load `rig.js` the way `lipsync.js` is loaded, so each book's `animation.html` stays the same.
3. Without a renderer (a browser preview), step `draw` from the page's animation clock, as
   `lipsync.js` does.
4. In `_shared/promo.css`, size the box for `data-rig=slate` in both formats. The drawing's
   frame is 1370 by 1630, with room above for the open stick.
5. In the recipe: `"mascot": { "name": "Slate", "rig": "slate" }`.

## Not done yet

- Not compared with a reference clip of Slate talking; the mouth uses the standard chart.
- Nobody has watched it with its voice. Judge the lip sync by ear and eye before using it.
- No thinking, warning or encouraging poses, which the book's still pictures have.
- Hands come in two shapes, open and pointing.

The drawing is part of this book, so it follows the book's license.
