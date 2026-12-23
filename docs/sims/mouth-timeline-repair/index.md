---
title: "The Mouth Mechanic"
description: "Play or step through six faulty mouth timelines, name the one lip-sync rule that each breaks, and watch the repaired version beside it."
image: sims/mouth-timeline-repair/mouth-timeline-repair.png
status: built
---

# The Mouth Mechanic

<iframe src="main.html" width="100%" height="904px" scrolling="no" title="Interactive MicroSim: The Mouth Mechanic"></iframe>

[Run The Mouth Mechanic Fullscreen](main.html){ .md-button .md-button--primary }

Play or step through six faulty mouth timelines, name the one lip-sync rule that each breaks, and watch the repaired version beside it. This MicroSim is used in [Chapter 15](../../chapters/15-lip-syncing/index.md).

## How to Use It

1. Press **Play at quarter speed** or **Step**, or drag **Time**, and compare the sounds with the mouth keys.
2. Choose the rule that is broken. You have two tries, and the first one is scored.
3. Play the case again to see the repaired Slate beside the first one.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will distinguish which lip-sync rule is broken in each of six mouth timelines.

**Before you start:** You should know these ideas from the chapter: lip closure rule, minimum shape duration, mouth lead time, silence mouth closing, viseme mapping, rest mouth.

1. **Inspect (3 minutes).** Step through the first case, and say what each key is for.
2. **Diagnose (9 minutes).** Name the broken rule in all six cases.
3. **Transfer (3 minutes).** Write the one check that would have caught each fault.

**Goal:** Mastery is 5 of 6 on the first attempt.

**Watch for these mistaken ideas:**

- Every fault is a timing offset.
- More keys give a better result.

**Check for understanding:** A mouth stays open for 90 ms between two words. Is a rule broken?

## About the Content

The timelines are synthetic. They were built from the chapter's rules for parts of the line "Now, move the big map." The last case treats "Now" as a clip of its own, so that it can end on an open vowel. The thresholds are a lead of 60 ms, a minimum of 70 ms for each shape, and closing for silences of 180 ms or more. There is no sound. If your device asks for reduced motion, the mouth switches between shapes without gliding.

## References

1. [Rhubarb Lip Sync](https://github.com/DanielSWolf/rhubarb-lip-sync), the free tool whose documentation describes the nine shapes
2. [Viseme](https://en.wikipedia.org/wiki/Viseme), the units of speech that we see
3. [Lip Sync](https://en.wikipedia.org/wiki/Lip_sync), how it is used in film, games, and animation
4. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
