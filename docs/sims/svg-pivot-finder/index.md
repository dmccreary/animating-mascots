---
title: "Find the Pivot"
description: "Watch a part turn about the wrong point, name the joint it should turn about, and move the pivot there."
image: sims/svg-pivot-finder/svg-pivot-finder.png
status: built
---

# Find the Pivot

<iframe src="main.html" width="100%" height="687px" scrolling="no" title="Interactive MicroSim: Find the Pivot"></iframe>

[Run Find the Pivot Fullscreen](main.html){ .md-button .md-button--primary }

Watch a part turn about the wrong point, name the joint it should turn about, and move the pivot there. This MicroSim is used in [Chapter 4](../../chapters/04-svg-graphics-for-characters/index.md).

## How to Use It

1. Press **Play** and look for the point that stays still.
2. Choose the joint that *should* stay still.
3. Drag the marker to that joint, or use the sliders. Play the movement again to test it, and then check the pivot.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will diagnose a wrongly placed transform origin from the way a part moves and correct it.

**Before you start:** You should know these ideas from the chapter: transform, rotate, transform origin, pivot.

1. **Feel it (2 minutes).** Swing your own arm. Which point does not move?
2. **Repair (10 minutes).** Fix the three faulty parts.
3. **Predict (5 minutes).** Sketch what a leg would do if its pivot were at the knee, at the hip, and at the corner of the drawing.

**Goal:** Mastery is 3 of 3 within two attempts each.

**Watch for these mistaken ideas:**

- Parts rotate around their centers by default in SVG.
- The rotation angle is wrong when the part moves oddly.

**Check for understanding:** A mascot's arm flies across the page when it should wave. What is the first thing you would check?

## About the Content

Coordinates come from docs/img/slate-example.svg.

## References

1. [transform-origin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-origin), the property that sets a pivot
2. [Skeletal Animation](https://en.wikipedia.org/wiki/Skeletal_animation), how parts and joints form a rig
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
