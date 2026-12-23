---
title: "The Great Beaver Race"
description: "Predict when two beavers finish at three frame rates, and see why one of them always arrives on time."
image: sims/frame-independence-race/frame-independence-race.png
status: built
---

# The Great Beaver Race

<iframe src="main.html" width="100%" height="765px" scrolling="no" title="Interactive MicroSim: The Great Beaver Race"></iframe>

[Run The Great Beaver Race Fullscreen](main.html){ .md-button .md-button--primary }

Predict when two beavers finish at three frame rates, and see why one of them always arrives on time. This MicroSim is used in [Chapter 8](../../chapters/08-browser-animation-javascript/index.md).

## How to Use It

1. Press **Run the race** at 60 frames per second and watch the tie.
2. Predict both finishing times at 30 frames per second. Lock them in and watch the race. Do the same at 120.
3. Then race at any speed. The small marks under each track show every place where a runner was drawn.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will compare the arrival times of frame-counted and time-based movement at three frame rates.

**Before you start:** You should know these ideas from the chapter: animation loop, elapsed time, frame independence, frames per second.

1. **Tie (3 minutes).** Run the warm-up race. Ask whether the two lines of code do the same thing.
2. **Predict (7 minutes).** Work out each time on paper before you type it.
3. **Repair (10 minutes).** Find a line that adds a fixed amount each frame in code of your own, and rewrite it to use elapsed time.

**Goal:** Mastery is 4 of 4 predictions, each within 0.2 seconds.

**Watch for these mistaken ideas:**

- The same code moves at the same speed everywhere.

**Check for understanding:** Which runner would still arrive on cue on a computer that draws only 20 frames per second?

## About the Content

The numbers are illustrative. They were chosen so that both runners finish in 2.0 seconds at 60 frames per second. The frame rate is simulated and does not depend on your screen.

## References

1. [Window: requestAnimationFrame() method](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame), how the browser schedules frames, with a warning about fast screens
2. [Delta Timing](https://en.wikipedia.org/wiki/Delta_timing), the general technique for making movement independent of the frame rate
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
