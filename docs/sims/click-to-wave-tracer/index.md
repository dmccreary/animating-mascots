---
title: "Click to Wave Tracer"
description: "Trace the seven things that happen between a reader's click and Slate's wave, with the code in view."
image: sims/click-to-wave-tracer/click-to-wave-tracer.png
status: built
---

# Click to Wave Tracer

<iframe src="main.html" width="100%" height="938px" scrolling="no" title="Interactive MicroSim: Click to Wave Tracer"></iframe>

[Run Click to Wave Tracer Fullscreen](main.html){ .md-button .md-button--primary }

Trace the seven things that happen between a reader's click and Slate's wave, with the code in view. This MicroSim is used in [Chapter 1](../../chapters/01-meet-the-talking-mascot/index.md).

## How to Use It

1. Select the button on the small page to begin.
2. Before each step, choose what happens next. Watch the code, the values in memory, and the page.
3. At the end, step through the second click to see the other branch run.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will infer the order of the seven things that happen between the reader's first click and Slate's wave, given the code in this chapter.

**Before you start:** You should know these ideas from the chapter: DOM, DOM event, listener, class, the function showPose.

1. **Read (5 minutes).** Read the code aloud with a partner, one line each.
2. **Trace (10 minutes).** Predict all seven steps.
3. **Change (10 minutes).** Add a third pose to the code on paper. List the lines that you would change.

**Goal:** Mastery is 5 of the first 6 choices correct on the first attempt.

**Watch for these mistaken ideas:**

- The page is redrawn after every line of code.
- The listener runs once when the page loads.
- The class changes because the picture changed.

**Check for understanding:** Why does the page look unchanged while the values in memory are changing?

## About the Content

The code is slate.js, as printed in the sections "JavaScript Programming" and "DOM Events" of this chapter.

## References

1. [EventTarget: addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener), how a page waits for a click
2. [DOMTokenList: toggle()](https://developer.mozilla.org/en-US/docs/Web/API/DOMTokenList/toggle), what the class toggle returns
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
