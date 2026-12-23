---
title: "Coordinate and ViewBox Explorer"
description: "Calculate where a point in an SVG drawing lands on the screen for four viewBox settings."
image: sims/svg-viewbox-explorer/svg-viewbox-explorer.png
status: built
---

# Coordinate and ViewBox Explorer

<iframe src="main.html" width="100%" height="718px" scrolling="no" title="Interactive MicroSim: Coordinate and ViewBox Explorer"></iframe>

[Run Coordinate and ViewBox Explorer Fullscreen](main.html){ .md-button .md-button--primary }

Calculate where a point in an SVG drawing lands on the screen for four viewBox settings. This MicroSim is used in [Chapter 4](../../chapters/04-svg-graphics-for-characters/index.md).

## How to Use It

1. Read the viewBox and the display size.
2. Work out the scale, subtract the start of the viewBox, and type the screen x and y.
3. After the four cases, move the viewBox yourself.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will calculate where a point in SVG user units appears on screen for a given viewBox and display size, to within 1 pixel.

**Before you start:** You should know these ideas from the chapter: SVG coordinate system, user units, viewBox.

1. **Work one together (5 minutes).** Divide the display width by the viewBox width to find the scale.
2. **Calculate (10 minutes).** Complete the four cases.
3. **Frame a shot (5 minutes).** In the free mode, find a viewBox that shows only Slate's eyes.

**Goal:** Mastery is 3 of 4 correct within two attempts.

**Watch for these mistaken ideas:**

- y grows upward.
- User units are always pixels.
- Changing the viewBox moves the shapes in the file.

**Check for understanding:** You double the display size and leave the viewBox alone. What happens to every point on the screen?

## About the Content

Coordinates come from the SVG file named above. Results are computed from the Rules.

## References

1. [viewBox](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/viewBox), the attribute that maps user units to the screen
2. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
