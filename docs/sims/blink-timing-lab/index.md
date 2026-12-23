---
title: "Blink Timing Lab"
description: "Watch three blink schedules on identical faces, and judge which one looks alive and why."
image: sims/blink-timing-lab/blink-timing-lab.png
status: built
---

# Blink Timing Lab

<iframe src="main.html" width="100%" height="813px" scrolling="no" title="Interactive MicroSim: Blink Timing Lab"></iframe>

[Run Blink Timing Lab Fullscreen](main.html){ .md-button .md-button--primary }

Watch three blink schedules on identical faces, and judge which one looks alive and why. This MicroSim is used in [Chapter 9](../../chapters/09-eyes-hands-body-language/index.md).

## How to Use It

1. Press **Play 20 seconds**, and watch the eyes for at least 10 seconds.
2. Choose the face that looks most natural and the reason, and then check your answer. You have two attempts.
3. Press **See the blink times**. Change the seed, and then go back to 7 and compare the lists.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will judge which of three blink schedules looks most natural and identify the property that makes it so.

**Before you start:** You should know these ideas from the chapter: blinking, blink timing, seeded random numbers.

1. **Observe (3 minutes).** Watch a partner for 30 seconds and mark each blink on paper.
2. **Judge (5 minutes).** Play the three faces, and choose a face and a reason.
3. **Repeat (5 minutes).** Try three seeds, return to the first one, and explain why its times came back.

**Goal:** The learner chooses the right face and the right reason within two attempts.

**Watch for these mistaken ideas:**

- A perfectly regular blink is safest.
- Random means different every run.

**Check for understanding:** Why would you store the seed with a clip?

## About the Content

The gap ranges come from the section "Blink Timing." Gaps are measured from the start of one blink to the start of the next. The mulberry32 generator from the chapter makes the irregular schedules. The faces are shuffled each time, and the first seed is always 7. If your device asks for reduced motion, a second button shows the blinks as marks on a line.

## References

1. [Blinking](https://en.wikipedia.org/wiki/Blinking), what blinks do and how often people make them
2. [Random Seed](https://en.wikipedia.org/wiki/Random_seed), the number that decides a pseudorandom sequence
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
