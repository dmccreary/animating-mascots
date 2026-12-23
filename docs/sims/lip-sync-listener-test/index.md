---
title: "How Late Is Too Late?"
description: "Judge whether the mouth is early, in sync, or late in seven blind trials of a real voice clip, and then compare your own range with the advice in the chapter."
image: sims/lip-sync-listener-test/lip-sync-listener-test.png
status: built
---

# How Late Is Too Late?

<iframe src="main.html" width="100%" height="698px" scrolling="no" title="Interactive MicroSim: How Late Is Too Late?"></iframe>

[Run How Late Is Too Late? Fullscreen](main.html){ .md-button .md-button--primary }

Judge whether the mouth is early, in sync, or late in seven blind trials of a real voice clip, and then compare your own range with the advice in the chapter. This MicroSim is used in [Chapter 15](../../chapters/15-lip-syncing/index.md).

## How to Use It

1. Press **Play**, watch the lips, and judge the mouth. You may replay each trial once.
2. After seven trials, read the chart of your answers.
3. Press **Explore with the slider** to try any offset from -300 to 300 ms.

Every control works with a mouse, a finger, or the keyboard. Nothing moves or sounds until you ask it to.

## Lesson Plan

**Learning objective:** The learner will judge whether a mouth is early, in sync, or late at seven hidden offsets, and compare their own limits with the chapter's advice.

**Before you start:** You should know these ideas from the chapter: lip sync, viseme, mouth shapes.

1. **Judge (7 minutes).** Do the seven trials without discussing them.
2. **Compare (4 minutes).** Put your range beside a partner's. Did either of you accept more early than late?
3. **Explore (4 minutes).** Use the slider to find the first offset that bothers you on each side.

**Goal:** At least three of the four large offsets, 120 ms or more, are judged correctly.

**Watch for these mistaken ideas:**

- Early and late errors are equally noticeable.
- Exact zero always looks best.

**Check for understanding:** A viewer with wireless headphones hears the voice 100 ms late. Does the mouth look early or late to them?

## About the Content

The clip was made with the Kokoro voice am_puck. The mouth times come from the times that the model reported, plus the 48 ms shift measured in Chapter 14, with no lead added. Offsets were chosen for this sim. Perception varies between people and devices. Published guidance from the ITU puts the average point where viewers detect an error near 45 ms when the sound is early and 125 ms when it is late, so it is common to miss the mouth that leads by 120 ms. The sim allows for the sound delay that your browser reports, but wireless headphones may add more. The version without sound shows the voice as a pulse and lights up each word.

## References

1. [Recommendation ITU-R BT.1359](https://www.itu.int/rec/R-REC-BT.1359), the relative timing of sound and vision for broadcasting
2. [Audio-to-Video Synchronization](https://en.wikipedia.org/wiki/Audio-to-video_synchronization), a summary of the published limits
3. [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), the speech model that made the clip
4. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
