---
title: "Pack Light"
description: "Calculate the size of four clips from their length and bitrate, and decide whether each one fits a 50 KB budget."
image: sims/clip-budget-balancer/clip-budget-balancer.png
status: built
---

# Pack Light

<iframe src="main.html" width="100%" height="574px" scrolling="no" title="Interactive MicroSim: Pack Light"></iframe>

[Run Pack Light Fullscreen](main.html){ .md-button .md-button--primary }

Calculate the size of four clips from their length and bitrate, and decide whether each one fits a 50 KB budget. This MicroSim is used in [Chapter 19](../../chapters/19-testing-quality-and-learning/index.md).

## How to Use It

1. Read the length and bitrate of the clip.
2. Type its size in KB, choose **Fits** or **Too big**, and check. You have two attempts.
3. After four clips, choose **Pack your own clip** and find the longest clip that fits at 24 kbps.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will calculate the size of a clip from its length and bitrate and decide whether it meets a 50 KB budget.

**Before you start:** You should know these ideas from the chapter: bitrate, kilobyte, file size budget.

1. **Set up (2 minutes).** Say the formula in words: seconds times kilobits per second, divided by 8, plus the times.
2. **Calculate (8 minutes).** Pack the four clips with a calculator.
3. **Explore (5 minutes).** Find the longest clip that fits at 24 kbps. Then find it for 48 kbps.

**Goal:** Mastery is 3 of 4. The size must be within 1 KB, and the verdict must be right.

**Watch for these mistaken ideas:**

- A shorter clip always fits.
- The times file is a large part of a clip.

**Check for understanding:** An 8-second clip fits at 48 kbps, and a 20-second clip fits at 16 kbps. What do you give up in each case?

## About the Content

The clips are illustrative. The answers are computed from the formula in the section "File Size Budgets." The times file is estimated at 1/6 KB for each second, because a 30-second clip in the Bounce project needed about 5 KB (measured in December 2026). Real files vary a little, so let the build measure the finished clip.

## References

1. [Bit Rate](https://en.wikipedia.org/wiki/Bit_rate), what kilobits per second means
2. [Opus Codec](https://opus-codec.org/), the audio format, with samples at several bitrates
3. [Performance Budgets 101](https://web.dev/articles/performance-budgets-101), how web teams set a size limit and hold to it
