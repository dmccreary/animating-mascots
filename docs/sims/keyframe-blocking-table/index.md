---
title: "Keyframe Blocking Table"
description: "Calculate the arm angle of an in-between frame from two keyframes."
image: sims/keyframe-blocking-table/keyframe-blocking-table.png
status: built
---

# Keyframe Blocking Table

<iframe src="main.html" width="100%" height="567px" scrolling="no" title="Interactive MicroSim: Keyframe Blocking Table"></iframe>

[Run Keyframe Blocking Table Fullscreen](main.html){ .md-button .md-button--primary }

Calculate the arm angle of an in-between frame from two keyframes. This MicroSim is used in [Chapter 3](../../chapters/03-principles-of-animation/index.md).

## How to Use It

1. Find the two keyframes on either side of the requested time.
2. Work out the progress between them, and type the angle.
3. Compare your answer with the drawn arm.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will calculate the arm angle of an in-between frame by linear interpolation from two keyframes, to within 1 degree.

**Before you start:** You should know these ideas from the chapter: frame, keyframe, in-between, linear interpolation, progress.

1. **Work one together (5 minutes).** Find the progress, and then multiply it by the change in angle.
2. **Calculate (10 minutes).** Answer the four times.
3. **Explain (5 minutes).** Tell a partner what happens to the arm between two keyframes that have the same angle.

**Goal:** Mastery is 3 of 4 correct within two attempts each.

**Watch for these mistaken ideas:**

- The in-between angle is the average of the two keys at every time.
- Progress is the clock time, not the fraction of the gap.

**Check for understanding:** An arm is at 0 degrees at 1.0 s and at 60 degrees at 2.0 s. What is its angle at 1.25 s?

## About the Content

The keys are the worked example in the section "Keyframes". Angles are computed from the Rules.

## References

1. [Key Frame](https://en.wikipedia.org/wiki/Key_frame), keyframes in drawing, film, and software
2. [Linear Interpolation](https://en.wikipedia.org/wiki/Linear_interpolation), the formula behind an even in-between
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
