---
title: "Inside the Box"
description: "An interactive poster of the eight parts of a clip player. Open each part to read its job, and then match eight failures to the missing part."
image: sims/clip-player-anatomy/clip-player-anatomy.png
status: built
---

# Inside the Box

<iframe src="main.html" width="100%" height="628px" scrolling="no" title="Interactive poster: Inside the Box"></iframe>

[View Poster Fullscreen](main.html){ .md-button .md-button--primary }

An interactive poster of the eight parts of a clip player. Open each part to read its job, and then match eight failures to the missing part. This poster is used in [Chapter 16](../../chapters/16-building-the-clip-player/index.md).

## How to Use It

1. Open each of the eight numbered parts to see its name and its job.
2. Press **Start the quiz**. For each failure, choose the part that is missing, in the picture or in the list.
3. If you miss, read the job of the part you chose and try once more.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will explain the job of each of eight parts of a clip player by matching a failure to the part responsible.

**Before you start:** You should know these ideas from the chapter: audio element, audio clock, controls, captions, iframe, messages, rig.

1. **Explore (4 minutes).** Open all eight parts. Follow the arrows and say what travels along each one.
2. **Match (6 minutes).** Name the missing part for each failure.
3. **Transfer (5 minutes).** Open any page with a video. Which of the eight parts can you find?

**Goal:** Mastery is 7 of 8. A right answer on either attempt counts.

**Watch for these mistaken ideas:**

- The player draws the mascot.
- Captions need their own timer.

**Check for understanding:** The voice and the captions work, but the mascot never moves. Name two parts to check, and say how you would tell them apart.

## About the Content

The parts and jobs come from the chapter. The failures were written so that each one points to a single part of the player in the section "Clip Player."

## References

1. [The Embed Audio Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/audio), the part that plays the voice and holds the time
2. [The Inline Frame Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe), the frame that holds the mascot
3. [Window: postMessage() method](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage), how the player tells the mascot the time
