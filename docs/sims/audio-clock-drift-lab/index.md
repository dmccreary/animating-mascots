---
title: "Three Clocks, One Beaver"
description: "Predict which of three clocks keeps a mouth with its sound, and then play four conditions and read the errors."
image: sims/audio-clock-drift-lab/audio-clock-drift-lab.png
status: built
---

# Three Clocks, One Beaver

<iframe src="main.html" width="100%" height="804px" scrolling="no" title="Interactive MicroSim: Three Clocks, One Beaver"></iframe>

[Run Three Clocks, One Beaver Fullscreen](main.html){ .md-button .md-button--primary }

Predict which of three clocks keeps a mouth with its sound, and then play four conditions and read the errors. This MicroSim is used in [Chapter 16](../../chapters/16-building-the-clip-player/index.md).

## How to Use It

1. Read the condition, and mark every mouth that you think will stay with the sound.
2. Watch the clip, or skip to its end. The three small triangles show where each clock thinks the sound is.
3. After four conditions, press **Explore freely** and set your own frame rate, stall, and speed.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will contrast three ways of timing a mouth by predicting which ones drift under four playback conditions.

**Before you start:** You should know these ideas from the chapter: audio clock, frame, elapsed time, currentTime.

1. **Predict (8 minutes).** Work through the four conditions. Say why before you play each one.
2. **Break it (4 minutes).** Explore freely. Try to make the audio clock drift.
3. **Explain (3 minutes).** Set 30 frames per second and half speed. Explain why the frame counter seems to work.

**Goal:** Mastery is 3 of 4 conditions, with all three marks right in each.

**Watch for these mistaken ideas:**

- If sound and picture start together, they stay together.
- A faster computer solves drift.

**Check for understanding:** A clip uses a separate timer. The network stalls for half a second. Is the mouth now early or late, and does it ever recover?

## About the Content

The clip is silent and its audio clock is simulated, so every reader sees the same result. The counter adds 1/60 of a second for each frame. The timer reads real time from the start. A clock stays when its greatest error is 80 ms or less, measured each time a frame is drawn.

## References

1. [HTMLMediaElement: currentTime property](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/currentTime), the audio clock that the chapter reads
2. [Window: requestAnimationFrame() method](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame), how the browser schedules each frame
3. [Audio-to-video Synchronization](https://en.wikipedia.org/wiki/Audio-to-video_synchronization), how much error viewers notice
