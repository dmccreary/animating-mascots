---
title: "One Arm, Many Ideas"
description: "Give gestures to the words of a short script, and let the collision rule decide which ones Slate has time to make."
image: sims/gesture-collision-lab/gesture-collision-lab.png
status: built
---

# One Arm, Many Ideas

<iframe src="main.html" width="100%" height="963px" scrolling="no" title="Interactive MicroSim: One Arm, Many Ideas"></iframe>

[Run One Arm, Many Ideas Fullscreen](main.html){ .md-button .md-button--primary }

Give gestures to the words of a short script, and let the collision rule decide which ones Slate has time to make. This MicroSim is used in [Chapter 14](../../chapters/14-timing-speech-and-gestures/index.md).

## How to Use It

1. Choose a word, and then choose its gesture. Set the rest between gestures.
2. Press **Play my map**. Bars show what played, and dashed bars show what was dropped and why.
3. Revise. You have three plays before an example appears.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will implement a gesture map for a short script so that every gesture lands on its word and none collide.

**Before you start:** You should know these ideas from the chapter: gesture map, stroke, lead time, collision rule, restraint.

1. **Plan (3 minutes).** Read the script aloud, and notice which words your own hands want.
2. **Play (7 minutes).** Test your map and revise it until it passes.
3. **Collide (5 minutes).** Start again, and give a gesture to both *Hello* and *Look*. Use the function in the chapter to explain which one is dropped.

**Goal:** Mastery is a passing map within three plays. A map passes with 1 to 3 gestures, none dropped, and a point that lands on "here."

**Watch for these mistaken ideas:**

- More gestures look more natural.
- A gesture should start when its word starts.
- Colliding gestures both play.

**Check for understanding:** What is the longest rest that still lets a wave on "Hello" and a point on "here" both play?

## About the Content

The word times were written for this sim. The scheduling rule is the function printed in the section "Gesture Collision Rules": a gesture starts early by its stroke time, the first gesture wins, and a gesture that would start before the arm is free is dropped.

## References

1. [Gesture](https://en.wikipedia.org/wiki/Gesture), how gestures work with speech
2. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
