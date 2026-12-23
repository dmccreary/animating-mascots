---
title: "The Camera That Waits"
description: "Predict whether two renders of the same frame match for six lines of drawing code, and then render them to find out."
image: sims/render-clock-stepper/render-clock-stepper.png
status: built
---

# The Camera That Waits

<iframe src="main.html" width="100%" height="622px" scrolling="no" title="Interactive MicroSim: The Camera That Waits"></iframe>

[Run The Camera That Waits Fullscreen](main.html){ .md-button .md-button--primary }

Predict whether two renders of the same frame match for six lines of drawing code, and then render them to find out. This MicroSim is used in [Chapter 18](../../chapters/18-rendering-promotional-videos/index.md).

## How to Use It

1. Read the line of drawing code.
2. Predict whether the two pictures of frame 372 will match.
3. Render frame 372, then frame 10, then frame 372 again, and compare the values under the pictures.
4. After six rules, step through all 900 frames, and draw any of them twice.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will distinguish deterministic from non-deterministic drawing code by predicting whether two renders of the same frame match.

**Before you start:** You should know these ideas: deterministic rendering, seek function, seeded random, frame number, frame rate.

1. **Recall (3 minutes).** Work out the time of frame 372 at 30 frames per second.
2. **Predict (8 minutes).** Work through the six rules. Name what the line reads before you predict.
3. **Repair (10 minutes).** Rewrite each rule that differs so that its two pictures match.

**Goal:** Mastery is 5 of 6. There is one attempt at each rule.

**Watch for these mistaken ideas:**

- A fast computer makes a render repeatable.
- Random blinks can never be repeated.

**Check for understanding:** A line of code reads both ms and a seeded list of blinks. Do its two pictures match? How do you know?

## About the Content

The rules were written for this sim, and each picture is computed by the line of code that you read. Each picture takes 0.7 seconds to appear, and the rule that reads the real clock sees that time pass. The seeded random function is the one from Chapter 9, and its seed is 7.

## References

1. [Performance: now() Method](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now), the clock that a renderer must not read
2. [Math.random()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random), why the results cannot be repeated
3. [Deterministic Algorithm](https://en.wikipedia.org/wiki/Deterministic_algorithm), the idea behind rendering that always gives the same result
4. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
