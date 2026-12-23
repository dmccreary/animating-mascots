---
title: "Halo Hunter"
description: "Calculate the true color of edge pixels that were blended with a white background, and watch the halo disappear."
image: sims/edge-halo-hunter/edge-halo-hunter.png
status: built
---

# Halo Hunter

<iframe src="main.html" width="100%" height="653px" scrolling="no" title="Interactive MicroSim: Halo Hunter"></iframe>

[Run Halo Hunter Fullscreen](main.html){ .md-button .md-button--primary }

Calculate the true color of edge pixels that were blended with a white background, and watch the halo disappear. This MicroSim is used in [Chapter 5](../../chapters/05-character-art-with-ai/index.md).

## How to Use It

1. Read the stored value, the alpha, and the background.
2. Use the formula to find the true value, and type it.
3. Compare the two edges. Then switch the page between dark and light.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will calculate the true color channel of a blended edge pixel, to within 2 of the model value.

**Before you start:** You should know these ideas from the chapter: alpha, transparent background, edge color cleanup and its formula.

1. **Look (2 minutes).** Find the halo on the dark page and describe it.
2. **Calculate (10 minutes).** Recover the three pixels.
3. **Check your own (10 minutes).** Put a cut-out picture of your own on a dark page and look at its edges.

**Goal:** Mastery is 3 of 3 within two attempts each.

**Watch for these mistaken ideas:**

- Making a pixel transparent removes its old color.
- The halo is part of the outline.

**Check for understanding:** Why might you miss a white halo while you work, and how would you check for it?

## About the Content

Colors are Slate's palette from the character sheet. Stored values are computed by blending with white and rounding.

## References

1. [Alpha Compositing](https://en.wikipedia.org/wiki/Alpha_compositing), the blending formula that this activity reverses
2. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
