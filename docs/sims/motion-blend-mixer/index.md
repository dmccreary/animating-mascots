---
title: "Blend Mixer"
description: "Set the weights of three motions so that their blend tilts Slate to a target angle."
image: sims/motion-blend-mixer/motion-blend-mixer.png
status: built
---

# Blend Mixer

<iframe src="main.html" width="100%" height="672px" scrolling="no" title="Interactive MicroSim: Blend Mixer"></iframe>

[Run Blend Mixer Fullscreen](main.html){ .md-button .md-button--primary }

Set the weights of three motions so that their blend tilts Slate to a target angle. This MicroSim is used in [Chapter 8](../../chapters/08-browser-animation-javascript/index.md).

## How to Use It

1. Move the three weight sliders and watch Slate tilt. The numbers in the formula change with you.
2. Reach the target angle and press **Check the blend**. There are three targets.
3. Press **Double every weight** and see what happens to the tilt.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will use blend weights to produce three target body tilts to within 0.5 degrees.

**Before you start:** You should know these ideas from the chapter: weighted blending, weight, idle motion, gesture.

1. **Explore (3 minutes).** Raise one weight at a time. Explain why the size of a single weight does not matter.
2. **Mix (7 minutes).** Meet the three targets. Predict the weights before you move the sliders.
3. **Look for limits (5 minutes).** Try to tilt Slate past 8 degrees. Use the formula to explain what happens.

**Goal:** Mastery is all three targets.

**Watch for these mistaken ideas:**

- Weights must add to 1.
- A blend can exceed its largest input.

**Check for understanding:** Two different sets of weights give the same tilt. What must they have in common?

## About the Content

The tilts are illustrative. Idle at 2 degrees and lean-in at 8 degrees repeat the example in the chapter. When every weight is 0, the result is defined as 0 degrees, which is Slate at rest.

## References

1. [Weighted Arithmetic Mean](https://en.wikipedia.org/wiki/Weighted_arithmetic_mean), the formula behind the blend
2. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
