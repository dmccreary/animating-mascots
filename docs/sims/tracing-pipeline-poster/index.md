---
title: "Slate's Tracing Pipeline Poster"
description: "An interactive poster that opens the four stages of a tracer and asks which stage caused each of five faults."
image: sims/tracing-pipeline-poster/tracing-pipeline-poster.png
status: built
---

# Slate's Tracing Pipeline Poster

<iframe src="main.html" width="100%" height="665px" scrolling="no" title="Interactive poster: Slate's Tracing Pipeline Poster"></iframe>

[View Poster Fullscreen](main.html){ .md-button .md-button--primary }

An interactive poster that opens the four stages of a tracer and asks which stage caused each of five faults. This poster is used in [Chapter 6](../../chapters/06-tracing-pictures-to-paths/index.md).

## How to Use It

1. Open the four stages, from left to right, to read what each one does.
2. Press **Start the quiz**. Each fault comes with a picture.
3. Choose the stage that caused the fault. You can try as often as you like, and the first try is the one that counts.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will explain which tracing stage causes each of five visible faults in a traced mascot.

**Before you start:** You should know these ideas from the chapter: image tracing, color quantization, edge detection, curve fitting, corner detection.

1. **Explore (3 minutes).** Open all four stages and say what each one hands to the next.
2. **Diagnose (7 minutes).** Match the five faults to their stages.
3. **Apply (10 minutes).** Trace a drawing of your own with too many colors. Name the fault you see and the setting you would change.

**Goal:** Mastery is 4 of 5 on the first attempt.

**Watch for these mistaken ideas:**

- Every fault is fixed by allowing more colors.
- The tracer knows which shapes form an arm.

**Check for understanding:** A traced shoe has the right colors but a flat, lumpy toe. Which stage would you look at first, and why?

## About the Content

The stages and faults come from the section "How a Tracer Sees." The close views are made from the simplified drawing of Slate when the page loads: the browser draws it 36 pixels wide, and the poster moves each pixel to the nearest of Slate's five colors. The picture for the third stage is drawn by hand to show the result of a good fit.

## References

1. [Image Tracing](https://en.wikipedia.org/wiki/Image_tracing), how a program turns pixels into vector shapes
2. [Color Quantization](https://en.wikipedia.org/wiki/Color_quantization), ways to reduce a picture to a few colors
3. [VTracer](https://github.com/visioncortex/vtracer), an open source color tracer and its settings
