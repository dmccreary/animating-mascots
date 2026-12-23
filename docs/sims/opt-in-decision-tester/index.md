---
title: "May I Speak?"
description: "Apply the opt-in playback rule to eight situations, and decide whether motion and sound may start."
image: sims/opt-in-decision-tester/opt-in-decision-tester.png
status: built
---

# May I Speak?

<iframe src="main.html" width="100%" height="628px" scrolling="no" title="Interactive MicroSim: May I Speak?"></iframe>

[Run May I Speak Fullscreen](main.html){ .md-button .md-button--primary }

Apply the opt-in playback rule to eight situations, and decide whether motion and sound may start. This MicroSim is used in [Chapter 17](../../chapters/17-reader-choice-accessibility/index.md).

## How to Use It

1. Read the situation and the list of what the book knows.
2. Answer both questions: may motion start, and may sound start? Then press **Check**.
3. Press **Show what happens** to see Slate do exactly what was allowed.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will apply the opt-in playback rule to eight situations, stating whether motion and sound may start.

**Before you start:** You should know these ideas from the chapter: opt-in playback rule, preferences, reduced motion (explained later in the chapter).

1. **Say the rule (2 minutes).** In your own words, what counts as asking?
2. **Apply (8 minutes).** Decide the eight situations. Give a reason before you press **Check**.
3. **Test (5 minutes).** Turn the eight situations into tests for the `mayPlay` function in the chapter.

**Goal:** Mastery is 7 of 8. Motion and sound must both be right.

**Watch for these mistaken ideas:**

- Hovering is a request.
- Turning on motion also turns on sound.
- Muted autoplay needs no permission.

**Check for understanding:** A reader sets motion to automatic and sound to always mute. The page opens, and the device does not ask for reduced motion. What may start?

## About the Content

Every answer comes from the `mayPlay` function in the chapter, which runs inside this MicroSim unchanged. The settings in the list are examples. The MicroSim does not save anything, and it makes no sound.

## References

1. [Autoplay Guide for Media and Web Audio APIs](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay), how browsers block sound that nobody asked for
2. [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion), the device setting that asks for less movement
3. [Understanding Audio Control](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html), the accessibility rule about sound that starts by itself
