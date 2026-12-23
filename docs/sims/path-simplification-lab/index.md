---
title: "Points Versus Potato"
description: "Choose the largest simplification tolerance that keeps a smile, an eye, and a clapper stick within 2 units of the original."
image: sims/path-simplification-lab/path-simplification-lab.png
status: built
---

# Points Versus Potato

<iframe src="main.html" width="100%" height="672px" scrolling="no" title="Interactive MicroSim: Points Versus Potato"></iframe>

[Run Points Versus Potato Fullscreen](main.html){ .md-button .md-button--primary }

Choose the largest simplification tolerance that keeps a smile, an eye, and a clapper stick within 2 units of the original. This MicroSim is used in [Chapter 6](../../chapters/06-tracing-pictures-to-paths/index.md).

## How to Use It

1. Move the **Tolerance** slider and watch the outline and the point count. The small Slate wears the same part.
2. Press **Commit this tolerance** when you think one step more would go too far.
3. Compare your outline with the dashed original. You have two attempts for each shape.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will judge the largest simplification tolerance that keeps each of three mascot outlines within 2 units of the original.

**Before you start:** You should know these ideas from the chapter: path point count, tolerance, path simplification, corner.

1. **Look (2 minutes).** At tolerance 0, guess how many points each shape needs.
2. **Judge (10 minutes).** Commit a tolerance for all three shapes.
3. **Explain (5 minutes).** Why can the stick take a much larger tolerance than the eye?

**Goal:** Mastery is 3 of 3, within two attempts each.

**Watch for these mistaken ideas:**

- Fewer points is always better.
- One tolerance suits every shape.

**Check for understanding:** Two outlines have the same number of points after simplifying. One looks fine, and the other looks like a potato. What is different about the shapes?

## About the Content

The outlines are synthetic. Points are sampled from ideal shapes in a drawing 200 units wide, each with a random offset of at most 0.8 units from a fixed seed, so every reader sees the same outlines. Simplification uses the Ramer-Douglas-Peucker algorithm. Drift is the largest distance from any original point to the simplified outline. Several tolerances can give exactly the same outline, and any of them passes.

## References

1. [Ramer–Douglas–Peucker Algorithm](https://en.wikipedia.org/wiki/Ramer%E2%80%93Douglas%E2%80%93Peucker_algorithm), the simplification method used here
2. [Inkscape](https://inkscape.org/), the free editor that offers Path, Simplify
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
