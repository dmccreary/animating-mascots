---
title: "From Raw to Ready"
description: "Explain why each of six audio preparation steps comes where it does, from the raw file to the compressed clip."
image: sims/audio-prep-pipeline/audio-prep-pipeline.png
status: built
---

# From Raw to Ready

<iframe src="main.html" width="100%" height="500px" scrolling="no" title="Interactive diagram: From Raw to Ready"></iframe>

[Run From Raw to Ready Fullscreen](main.html){ .md-button .md-button--primary }

Explain why each of six audio preparation steps comes where it does, from the raw file to the compressed clip. This MicroSim is used in [Chapter 11](../../chapters/11-digital-audio-basics/index.md).

## How to Use It

1. Choose any step in the diagram. Its question opens below.
2. Choose the best answer. You have one attempt for each step.
3. Read the reason, and then open another step. A mark on each box shows your result.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will explain why each of six audio preparation steps comes where it does.

**Before you start:** You should know these ideas from the chapter: trimming, high-pass filter, loudness normalization, lossy compression, alignment.

1. **Predict (3 minutes).** Cover the arrows. Name one pair of steps that must not swap places.
2. **Explain (7 minutes).** Answer the six questions. Say your reason before you look at the choices.
3. **Apply (10 minutes).** Find each step in the FFmpeg commands of the chapter. Which commands do more than one step?

**Goal:** Mastery is 5 of 6.

**Watch for these mistaken ideas:**

- Compress early to save disk space.
- The order does not matter when every step is done.

**Check for understanding:** A colleague aligned the words first and trimmed the silence afterward. What will a viewer notice, and how would you repair it?

## About the Content

The steps and reasons come from the sections “Silence Trimming”, “Uncompressed Audio”, and “FFmpeg Audio Conversion”. Mermaid draws the diagram when the page loads.

## References

1. [FFmpeg Filters Documentation](https://ffmpeg.org/ffmpeg-filters.html), the settings of atrim, highpass, and loudnorm
2. [Generation Loss](https://en.wikipedia.org/wiki/Generation_loss), why each lossy copy is a little worse than the last
3. [Mermaid Flowcharts](https://mermaid.js.org/syntax/flowchart.html), the documentation for the library that draws this diagram
