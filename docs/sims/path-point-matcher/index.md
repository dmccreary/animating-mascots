---
title: "Morph or Muddle"
description: "Read two mouth paths, predict whether one will morph cleanly into the other, and scrub the blend to see why."
image: sims/path-point-matcher/path-point-matcher.png
status: built
---

# Morph or Muddle

<iframe src="main.html" width="100%" height="773px" scrolling="no" title="Interactive MicroSim: Morph or Muddle"></iframe>

[Run Morph or Muddle Fullscreen](main.html){ .md-button .md-button--primary }

Read two mouth paths, predict whether one will morph cleanly into the other, and scrub the blend to see why. This MicroSim is used in [Chapter 7](../../chapters/07-rigging-a-character/index.md).

## How to Use It

1. Compare the path text and the numbered points of the two mouths.
2. Predict: does the pair morph cleanly, or which rule does it break?
3. Move the **Blend t** slider from 0 to 1 and watch the points travel. Then read the reason.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will examine pairs of paths and identify which matching rule a broken morph violates.

**Before you start:** You should know these ideas from the chapter: path commands, winding direction, matching path points.

1. **Read (3 minutes).** Say the four matching rules aloud: number, type, starting point, direction.
2. **Predict (8 minutes).** Work through the five pairs.
3. **Repair (5 minutes).** Choose one broken pair and rewrite the open path so that it matches the closed one.

**Goal:** Mastery is 4 of 5.

**Watch for this mistaken idea:**

- Two shapes that look similar will morph cleanly.

**Check for understanding:** Two mouths look right on their own, but the morph squeezes flat halfway. Which rule would you check first?

## About the Content

The closed mouth and the first open mouth are printed in the section "Matching Path Points." The other four are made from that open mouth by one change each. The version with four curves is rounded to whole units, and the version with quadratic curves is a close match rather than an exact copy. When two paths differ in number or type, this MicroSim jumps from one to the other at t = 0.5.

## References

1. [SVG Paths](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/Paths), the MDN guide to path commands
2. [Morphing](https://en.wikipedia.org/wiki/Morphing), changing one shape into another
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
