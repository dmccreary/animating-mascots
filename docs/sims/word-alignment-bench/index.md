---
title: "You Are the Aligner"
description: "Place six word starts on the waveform of a real AI-voiced clip, and measure your mean error against the times that the model reports."
image: sims/word-alignment-bench/word-alignment-bench.png
status: built
---

# You Are the Aligner

<iframe src="main.html" width="100%" height="852px" scrolling="no" title="Interactive MicroSim: You Are the Aligner"></iframe>

[Run You Are the Aligner Fullscreen](main.html){ .md-button .md-button--primary }

Place six word starts on the waveform of a real AI-voiced clip, and measure your mean error against the times that the model reports. This MicroSim is used in [Chapter 14](../../chapters/14-timing-speech-and-gestures/index.md).

## How to Use It

1. Look at the waveform. Play the clip if you like, or play it from the marker you have chosen. The task works without sound.
2. Drag each marker to the start of its word, or choose a word and use the slider. The slider also answers to the arrow keys.
3. Submit, read the clue for each word, and adjust once. Then see what an aligner does with the wrong script.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to. Sound plays only when you press a play button.

## Lesson Plan

**Learning objective:** The learner will execute a forced alignment by hand, placing six word starts on a waveform with a mean error of 40 ms or less.

**Before you start:** You should know these ideas from the chapter: word timestamp, forced alignment, waveform, mean error.

1. **Look (3 minutes).** Count the words that you can find in the waveform without listening.
2. **Align (10 minutes).** Place the markers, submit, and adjust them once.
3. **Break it (5 minutes).** Predict what happens when a word is missing from the script, and then check.

**Goal:** Mastery is a mean error of 40 ms or less on either submission.

**Watch for these mistaken ideas:**

- Words are separated by visible gaps.
- Every word lasts about the same time.
- The aligner checks whether the words are right.

**Check for understanding:** Which word was hardest to place, and what in its sounds made it hard?

## About the Content

The clip is Kokoro speaking in the preset voice am_puck, made for this book on 2026-12-23. The waveform is drawn from the MP3 file that you hear. The comparison uses model times, which are the times Kokoro reports plus 48 ms, and they are not ground truth. In this clip the hiss of *sh* begins about 60 ms before the model time for *shoulder*. The stretched times in the last round were worked out by hand to illustrate the idea and are not the output of an aligner.

## References

1. [Kokoro](https://github.com/hexgrad/kokoro), the speech model that made the clip and reported its times
2. [Montreal Forced Aligner](https://montreal-forced-aligner.readthedocs.io/), a tool that does this job automatically
3. [Praat](https://www.fon.hum.uva.nl/praat/), a free program for marking words and sounds by hand
4. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
