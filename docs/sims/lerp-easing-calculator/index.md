---
title: "Progress Bender"
description: "Clamp, ease, and lerp by hand to find the angle of an arm, and then watch the arm confirm your answer."
image: sims/lerp-easing-calculator/lerp-easing-calculator.png
status: built
---

# Progress Bender

<iframe src="main.html" width="100%" height="748px" scrolling="no" title="Interactive MicroSim: Progress Bender"></iframe>

[Run Progress Bender Fullscreen](main.html){ .md-button .md-button--primary }

Clamp, ease, and lerp by hand to find the angle of an arm, and then watch the arm confirm your answer. This MicroSim is used in [Chapter 8](../../chapters/08-browser-animation-javascript/index.md).

## How to Use It

1. Read the problem. Work out the progress, ease it, and then lerp from a to b.
2. Type the angle and check it. You have two attempts for each problem.
3. After four problems, change the easing and replay the move as often as you like.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will calculate an arm angle from a time, using clamping, an easing function, and linear interpolation, to within 1 degree.

**Before you start:** You should know these ideas from the chapter: linear interpolation, progress, clamp, easing functions.

1. **Set up (3 minutes).** Read the functions under the problem. Say in words what each one does.
2. **Calculate (10 minutes).** Solve the four problems with a calculator. Write down all three steps each time.
3. **Bend (7 minutes).** Replay one move with each easing. Choose the one that suits a wave, and say why.

**Goal:** Mastery is 3 of 4 angles, each within 1 degree.

**Watch for these mistaken ideas:**

- Easing changes the start or end value.
- Progress can exceed 1.

**Check for understanding:** What is the angle 10 seconds after the move has ended, and which function guarantees it?

## About the Content

The functions are the ones printed in the chapter, and the answers are computed from them. Problems 1 and 2 repeat the worked examples in the chapter.

## References

1. [Linear Interpolation](https://en.wikipedia.org/wiki/Linear_interpolation), the formula and where else it is used
2. [Easing Functions Cheat Sheet](https://easings.net/), a gallery of easing curves with the code for each
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
