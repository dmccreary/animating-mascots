---
title: "Pivot and Hierarchy Workbench"
description: "Tilt Slate's body, turn the shoulder, and turn the wrist to bring the hand to three marks, and see which parts ride along."
image: sims/rig-hierarchy-workbench/rig-hierarchy-workbench.png
status: built
---

# Pivot and Hierarchy Workbench

<iframe src="main.html" width="100%" height="701px" scrolling="no" title="Interactive MicroSim: Pivot and Hierarchy Workbench"></iframe>

[Run Pivot and Hierarchy Workbench Fullscreen](main.html){ .md-button .md-button--primary }

Tilt Slate's body, turn the shoulder, and turn the wrist to bring the hand to three marks, and see which parts ride along. This MicroSim is used in [Chapter 7](../../chapters/07-rigging-a-character/index.md).

## How to Use It

1. Move each slider and watch the cards. They show which parts moved and which stayed.
2. Bring the center of the hand to the round mark.
3. Press **Check the hand**. You can try as often as you like, and after three misses you get a hint.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will solve three hand-placement targets by setting shoulder, wrist, and body angles to within 6 units.

**Before you start:** You should know these ideas from the chapter: part hierarchy, parent and child, pivot point, joint range, adding angles along a chain.

1. **Test (3 minutes).** Move one slider at a time. Write down which parts move with each one.
2. **Solve (8 minutes).** Reach the three marks.
3. **Calculate (5 minutes).** The body is at 5, the shoulder at -100, and the wrist at 20. Work out the hand's angle on screen, and then check it with the sliders.

**Goal:** Mastery is 3 of 3.

**Watch for these mistaken ideas:**

- Turning a child moves its parent.
- The wrist pivot must be recalculated after the shoulder turns.

**Check for understanding:** You turn Slate's wrist by 40 degrees. What happens to the arm, and what happens to the hand's angle on screen?

## About the Content

Coordinates come from docs/img/slate-example.svg. The marks are calculated by turning the hand about the wrist (178, 162), then the shoulder (158, 122), and then the body pivot (100, 190). The wrist pivot is the center of the hand, so the wrist changes the way the hand faces but not where its center is.

## References

1. [Forward Kinematics](https://en.wikipedia.org/wiki/Forward_kinematics), finding the end of a chain from its joint angles
2. [SVG transform attribute](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/transform), including rotation about a point
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
