---
title: "The Staircase Lab"
description: "Decide whether the sample rate or the bit depth caused each of three defects, and then repair the wave."
image: sims/sampling-and-bit-depth-lab/sampling-and-bit-depth-lab.png
status: built
---

# The Staircase Lab

<iframe src="main.html" width="100%" height="654px" scrolling="no" title="Interactive MicroSim: The Staircase Lab"></iframe>

[Run The Staircase Lab Fullscreen](main.html){ .md-button .md-button--primary }

Decide whether the sample rate or the bit depth caused each of three defects, and then repair the wave. This MicroSim is used in [Chapter 11](../../chapters/11-digital-audio-basics/index.md).

## How to Use It

1. Compare the original wave with the staircase that was rebuilt from its samples.
2. Choose the setting that caused the defect. You have one attempt for each defect.
3. Move the sliders until the defect clears. Move the other slider, too, and see what it cannot do.
4. After three defects, explore with all four sliders.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will examine how sample rate and bit depth each distort a wave by naming the setting that causes each of three defects.

**Before you start:** You should know these ideas from the chapter: sample, sample rate, Nyquist frequency, aliasing, bit depth, quantization noise.

1. **Set up (3 minutes).** Say what one dot on the graph stands for, and what one step of the staircase stands for.
2. **Diagnose (7 minutes).** Name the cause of each defect, and then repair it.
3. **Explore (10 minutes).** Make a wave alias, and write down the smallest number of samples that cures it. Then do the same for the bits of a quiet wave.

**Goal:** Mastery is 3 of 3 on the first attempt.

**Watch for these mistaken ideas:**

- More bits capture higher frequencies.
- A higher sample rate removes hiss.
- Aliasing sounds like missing sound, not a wrong sound.

**Check for understanding:** A recording has faint hiss, but every sound has the right pitch. Would you change the sample rate or the bit depth, and why?

## About the Content

The sim calculates every picture. Each sample is rounded to the nearest of 2ⁿ levels, where n is the number of bits. As in real audio files, the levels run from −1 to one step below +1, so zero is always one of them. The window holds at most 64 samples so that you can see each one. Real speech has thousands of samples a second.

## References

1. [Nyquist–Shannon Sampling Theorem](https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem), why the sample rate must be more than twice the highest frequency
2. [Aliasing](https://en.wikipedia.org/wiki/Aliasing), how a fast wave comes back as a slow one
3. [Quantization (Signal Processing)](https://en.wikipedia.org/wiki/Quantization_(signal_processing)), what rounding to a limited set of levels does to a signal
4. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
