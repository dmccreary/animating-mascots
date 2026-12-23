---
title: "Would You Clone This?"
description: "Judge six recordings as reference voice samples: accept each one, or reject it and name its fault."
image: sims/reference-sample-inspector/reference-sample-inspector.png
status: built
---

# Would You Clone This?

<iframe src="main.html" width="100%" height="656px" scrolling="no" title="Interactive MicroSim: Would You Clone This?"></iframe>

[Run Would You Clone This? Fullscreen](main.html){ .md-button .md-button--primary }

Judge six recordings as reference voice samples: accept each one, or reject it and name its fault. This MicroSim is used in [Chapter 13](../../chapters/13-a-voice-for-each-mascot/index.md).

## How to Use It

1. Read the length, the ratio of voice to background, and the notes. Look at the waveform.
2. Accept the sample, or choose the one fault that disqualifies it.
3. Read the reason. After six samples, review any that you missed.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will judge whether each of six recordings is fit to be a reference voice sample and name the disqualifying fault.

**Before you start:** You should know these ideas from the chapter: reference voice sample, signal-to-noise ratio, clipping.

1. **List (3 minutes).** Write down the requirements for a good sample from memory.
2. **Judge (7 minutes).** Work through the six samples.
3. **Inspect (10 minutes).** Measure the length, the noise, and the peaks of a recording of your own, and decide whether you would use it.

**Goal:** Mastery is 5 of 6. There is one attempt at each sample.

**Watch for these mistaken ideas:**

- Longer is always better.
- A model ignores music behind a voice.
- Mood can be added later.

**Check for understanding:** You have 30 seconds of bored speech and 8 seconds of cheerful speech, both clean. Which one would you use, and why?

## About the Content

The recordings are illustrative, and their waveforms are drawn to match the facts shown. The requirements come from the section "Reference Voice Sample." This sim treats a ratio below 20 decibels as noisy.

## References

1. [Chatterbox](https://github.com/resemble-ai/chatterbox), the open voice-cloning model used in this chapter
2. [Signal-to-noise Ratio](https://en.wikipedia.org/wiki/Signal-to-noise_ratio), what the ratio measures
3. [Clipping (audio)](https://en.wikipedia.org/wiki/Clipping_(audio)), why flat tops cannot be repaired fully
4. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
