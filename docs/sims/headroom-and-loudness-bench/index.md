---
title: "Peak or Loudness?"
description: "Judge whether five voice takes can reach −16 LUFS with gain alone, and then apply the gain and watch the ceiling."
image: sims/headroom-and-loudness-bench/headroom-and-loudness-bench.png
status: built
---

# Peak or Loudness?

<iframe src="main.html" width="100%" height="693px" scrolling="no" title="Interactive MicroSim: Peak or Loudness?"></iframe>

[Run Peak or Loudness? Fullscreen](main.html){ .md-button .md-button--primary }

Judge whether five voice takes can reach −16 LUFS with gain alone, and then apply the gain and watch the ceiling. This MicroSim is used in [Chapter 11](../../chapters/11-digital-audio-basics/index.md).

## How to Use It

1. Read the loudness, the peak, and the shape of the waveform.
2. Work out the gain that would bring the take to −16 LUFS, and where the peak would land.
3. Choose what the take needs. You have one attempt for each take.
4. Apply the gain, and watch the waveform meet or miss the ceiling. Turn on the limiter to see what it changes.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will assess whether each of five voice takes can be brought to −16 LUFS by gain alone, using its loudness and peak.

**Before you start:** You should know these ideas from the chapter: peak, clipping, headroom, loudness, LUFS, limiter.

1. **Set up (3 minutes).** Say in words what the loudness meter measures and what the peak meter measures.
2. **Judge (10 minutes).** For each take, write down the gain and the new peak before you choose.
3. **Apply (7 minutes).** Measure a clip of your own with FFmpeg, and decide what it needs.

**Goal:** Mastery is 4 of 5.

**Watch for these mistaken ideas:**

- Equal peaks mean equal loudness.
- Lowering the volume repairs clipping.

**Check for understanding:** A take measures −20 LUFS with a peak of −4 dBFS. Can gain alone bring it to −16 LUFS?

## About the Content

The takes are illustrative, and the waveforms are drawn to match their numbers. The gain is −16 minus the loudness, and the new peak is the old peak plus the gain. The limiter here is simplified: it turns down each tall syllable just enough to stay under −1.5 dBFS, and the sim ignores its small effect on loudness.

## References

1. [LUFS](https://en.wikipedia.org/wiki/LUFS), the unit of loudness and where it is used
2. [ITU-R BS.1770](https://www.itu.int/rec/R-REC-BS.1770), the international standard for measuring loudness and true peak
3. [Clipping (Audio)](https://en.wikipedia.org/wiki/Clipping_(audio)), what happens to a wave that passes the ceiling
4. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
