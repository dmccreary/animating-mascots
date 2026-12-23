---
title: "Will It Fit?"
description: "Calculate how long four scripts will last when spoken, and decide how many words to cut from any that run over."
image: sims/clip-length-planner/clip-length-planner.png
status: built
---

# Will It Fit?

<iframe src="main.html" width="100%" height="600px" scrolling="no" title="Interactive MicroSim: Will It Fit?"></iframe>

[Run Will It Fit Fullscreen](main.html){ .md-button .md-button--primary }

Calculate how long four scripts will last when spoken, and decide how many words to cut from any that run over. This MicroSim is used in [Chapter 12](../../chapters/12-generating-speech-with-ai/index.md).

## How to Use It

1. Read the facts about the script.
2. Type how long it will last, and how many words to cut. Type 0 if it fits. You have two attempts.
3. After four scripts, choose **Plan your own clip** and change the words, the rate, and the pauses.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will calculate the spoken length of four scripts to within half a second and choose how many words to cut.

**Before you start:** You should know these ideas from the chapter: speaking rate, clip script beats.

1. **Set up (2 minutes).** Say the formula in words: words times 60, divided by the rate, plus the pauses.
2. **Calculate (8 minutes).** Plan the four scripts with a calculator.
3. **Explore (5 minutes).** Plan a clip for your own page. Find the longest script that fits in 10 seconds with one second of pauses.

**Goal:** Mastery is 3 of 4. A length is correct within half a second, and a cut must be exact.

**Watch for these mistaken ideas:**

- A higher speed setting is a free way to fit more words.
- Pauses take no time.

**Check for understanding:** A 24-word tip with 0.4 seconds of pauses must fit in 9 seconds at 150 words per minute. Does it?

## About the Content

The answers are computed from the formula in the section "Speaking Rate." Real voices vary, so treat the result as a plan and time the finished audio. The chapter advises a speed setting between about 0.9 and 1.15. This MicroSim treats 150 words per minute as a setting of 1.0.

## References

1. [Words per Minute](https://en.wikipedia.org/wiki/Words_per_minute), typical speeds for speech and reading
2. [Kokoro](https://github.com/hexgrad/kokoro), the speech model in this chapter, with a speed setting
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
