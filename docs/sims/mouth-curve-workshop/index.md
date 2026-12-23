---
title: "Mouth Curve Workshop"
description: "Drag the control points of two curves to build three mouth shapes for Slate."
image: sims/mouth-curve-workshop/mouth-curve-workshop.png
status: built
---

# Mouth Curve Workshop

<iframe src="main.html" width="100%" height="690px" scrolling="no" title="Interactive MicroSim: Mouth Curve Workshop"></iframe>

[Run Mouth Curve Workshop Fullscreen](main.html){ .md-button .md-button--primary }

Drag the control points of two curves to build three mouth shapes for Slate. This MicroSim is used in [Chapter 4](../../chapters/04-svg-graphics-for-characters/index.md).

## How to Use It

1. Drag a numbered handle, or choose it below the picture and press the arrow keys.
2. Watch the path text change as you move.
3. Press **Check the mouth**. A target passes when every handle is within 8 units of its place.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will construct three mouth shapes by placing the control points of two cubic curves to match a target outline.

**Before you start:** You should know these ideas from the chapter: SVG path, path commands M, C, and Z, Bezier curve, control point, handle.

1. **Play (3 minutes).** Move one handle at a time and say what it changes.
2. **Match (10 minutes).** Build all three targets.
3. **Invent (10 minutes).** Draw a mouth for the sound in "see" on graph paper and write its path.

**Goal:** Mastery is all three targets passed.

**Watch for these mistaken ideas:**

- A curve passes through its control points.
- Moving an end point and moving a control point do the same thing.

**Check for understanding:** The curve never touches its control points. What do the points do, then?

## About the Content

The targets are illustrative shapes written for this sim.

## References

1. [d](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/d), every SVG path command, with pictures
2. [Bézier Curve](https://en.wikipedia.org/wiki/B%C3%A9zier_curve), why control points pull a curve without touching it
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
