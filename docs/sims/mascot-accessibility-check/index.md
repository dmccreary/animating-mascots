---
title: "The Accessibility Inspector"
description: "Test eight features of a mascot player, pass or fail each one, and name the WCAG requirement that each failure breaks."
image: sims/mascot-accessibility-check/mascot-accessibility-check.png
status: built
---

# The Accessibility Inspector

<iframe src="main.html" width="100%" height="777px" scrolling="no" title="Interactive MicroSim: The Accessibility Inspector"></iframe>

[Run The Accessibility Inspector Fullscreen](main.html){ .md-button .md-button--primary }

Test eight features of a mascot player, pass or fail each one, and name the WCAG requirement that each failure breaks. This MicroSim is used in [Chapter 17](../../chapters/17-reader-choice-accessibility/index.md).

## How to Use It

1. Read the feature, and press **Try it** to see what a tester would find.
2. Choose **Pass** or **Fail**. For a failure, choose the requirement that it breaks.
3. Press **Test the repair** to run the same test on the repaired player.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will assess eight features of a mascot player and match each failure to the requirement it breaks.

**Before you start:** You should know these ideas from the chapter: WCAG criteria 1.2.2, 1.4.2, 2.1.1, 2.2.2, 2.4.7, and 4.1.2, reduced motion, text completeness.

1. **Think (2 minutes).** Name one person who could be shut out by a player that needs a mouse.
2. **Inspect (10 minutes).** Judge the eight points. Before each verdict, answer the question at the top.
3. **Audit (10 minutes).** Unplug the mouse and test one real page with the same six requirements.

**Goal:** Mastery is 7 of 8. The verdict and the requirement must both be right.

**Watch for these mistaken ideas:**

- Captions are optional if a transcript exists.
- A mascot that is silent has no accessibility problems.

**Check for understanding:** A silent mascot bobs up and down beside a paragraph for as long as the page is open. Which requirement does it break?

## About the Content

The requirements are from WCAG 2.2, as summarized in the chapter. Each feature is written so that it breaks at most one of the six. Real faults often break several. For example, a plain clickable `div` usually has no role or name either, so it also fails 4.1.2. WCAG has details that are not covered here, such as an exception to 1.2.2 for media that is clearly labeled as an alternative for text. This MicroSim is a learning aid and not a full audit.

## References

1. [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/), the full standard
2. [Understanding Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html), the 5-second rule for motion
3. [Understanding Audio Control](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html), the 3-second rule for sound
4. [Understanding Captions (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html), why a transcript is not enough
