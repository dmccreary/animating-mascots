---
title: "Registration Table"
description: "Line up three misaligned poses with a neutral drawing by matching their scale and ground point."
image: sims/pose-registration-table/pose-registration-table.png
status: built
---

# Registration Table

<iframe src="main.html" width="100%" height="678px" scrolling="no" title="Interactive MicroSim: Registration Table"></iframe>

[Run Registration Table Fullscreen](main.html){ .md-button .md-button--primary }

Line up three misaligned poses with a neutral drawing by matching their scale and ground point. This MicroSim is used in [Chapter 5](../../chapters/05-character-art-with-ai/index.md).

## How to Use It

1. Set the scale so that the two boards are the same size.
2. Move the pose until its ground point meets the neutral ground point. Press **Show** to flip between the two drawings.
3. Press **Submit**.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will execute the registration of three misaligned poses onto a shared ground point and scale.

**Before you start:** You should know these ideas from the chapter: trimming, bounding box, pose registration, ground point.

1. **Predict (2 minutes).** What would the reader see if the poses were swapped without lining them up?
2. **Register (10 minutes).** Line up the three poses.
3. **Discuss (5 minutes).** For the jump, explain why the feet are not on the ground line.

**Goal:** Mastery is 3 of 3.

**Watch for these mistaken ideas:**

- Centering the image files lines up the character.
- The lowest pixel is always a foot.

**Check for understanding:** Two pose files are the same size, but the character hops when they swap. What went wrong?

## About the Content

The offsets are illustrative values written for this sim.

## References

1. [Image Registration](https://en.wikipedia.org/wiki/Image_registration), lining up pictures in science and medicine
2. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
