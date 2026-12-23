---
title: "Mask and Fill"
description: "Predict what happens to a flat picture when you keep, delete, or fill the pixels under a mask."
image: sims/mask-and-inpaint/mask-and-inpaint.png
status: built
---

# Mask and Fill

<iframe src="main.html" width="100%" height="796px" scrolling="no" title="Interactive MicroSim: Mask and Fill"></iframe>

[Run Mask and Fill Fullscreen](main.html){ .md-button .md-button--primary }

Predict what happens to a flat picture when you keep, delete, or fill the pixels under a mask. This MicroSim is used in [Chapter 5](../../chapters/05-character-art-with-ai/index.md).

## How to Use It

1. Look at the flat picture and the arm that the mask selects.
2. Choose the picture that you expect from the operation.
3. Look at the result, and choose the reason.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will explain what a segmentation mask selects and why removing a part leaves a hole, by predicting the result of three mask operations.

**Before you start:** You should know these ideas from the chapter: segmentation mask, positive and negative points, inpainting.

1. **Guess (2 minutes).** Write down what you think is behind the arm.
2. **Predict (7 minutes).** Work through the three operations.
3. **Cut (10 minutes).** Cut a shape out of a magazine picture. Explain how the hole is like a deleted mask.

**Goal:** Mastery is 3 of 3 on the first attempt for both.

**Watch for these mistaken ideas:**

- A cut-out part reveals what was behind it.
- A mask changes the original picture's colors.

**Check for understanding:** You cut an arm out of a flat picture so that you can move it. What else must you do before you can animate it?

## About the Content

The picture is an illustrative drawing based on docs/img/slate-example.svg. The inpainted result is drawn by hand for the sim, and the sim says it is not the output of a model.

## References

1. [Image Segmentation](https://en.wikipedia.org/wiki/Image_segmentation), how software chooses which pixels belong to a part
2. [Inpainting](https://en.wikipedia.org/wiki/Inpainting), filling missing regions, from paintings to software
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
