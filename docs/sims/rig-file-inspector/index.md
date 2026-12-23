---
title: "Rig File Inspector"
description: "Watch four broken rigs perform the welcome pose, and find the one line of data that causes each fault."
image: sims/rig-file-inspector/rig-file-inspector.png
status: built
---

# Rig File Inspector

<iframe src="main.html" width="100%" height="798px" scrolling="no" title="Interactive MicroSim: Rig File Inspector"></iframe>

[Run Rig File Inspector Fullscreen](main.html){ .md-button .md-button--primary }

Watch four broken rigs perform the welcome pose, and find the one line of data that causes each fault. This MicroSim is used in [Chapter 7](../../chapters/07-rigging-a-character/index.md).

## How to Use It

1. Press **Play the welcome pose** and watch what goes wrong. The lines of the rig file unlock after the first play.
2. Choose the faulty line. You have two tries for each rig, and the first one is scored.
3. Press **Play the repaired rig** to see the pose as it should be.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will differentiate the causes of four broken rigs by reading their rig data and watching the symptom.

**Before you start:** You should know these ideas from the chapter: rig data format, pivot, parent, naming conventions, joint range, pose deltas.

1. **Read (3 minutes).** Before you press Play, say what each line of the listing does.
2. **Diagnose (8 minutes).** Find the fault in all four rigs.
3. **Break (5 minutes).** In pairs, invent a fifth fault. Your partner predicts the symptom.

**Goal:** Mastery is 3 of 4 on the first attempt.

**Watch for this mistaken idea:**

- Every movement fault is a drawing fault.

**Check for understanding:** Slate's clapper stays shut in every pose. Which two lines of the rig file would you read first?

## About the Content

The listing is based on the JSON in the section "Rig Data Format," with one fault added to each rig. To save space, a pose line shows its angle directly instead of the full `{ "rotate": -110 }`. Angles outside a range are clamped, and names that the rig does not know are ignored. In the third rig the clapper still opens, because its own line is correct.

## References

1. [JSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON), the format of the rig file
2. [Skeletal Animation](https://en.wikipedia.org/wiki/Skeletal_animation), how parts and joints form a rig
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
