---
title: "Slate Taken Apart"
description: "An interactive poster of Slate pulled apart into eight parts. Learn the job of each part, and then choose what it is attached to."
image: sims/slate-rig-parts-poster/slate-rig-parts-poster.png
status: built
---

# Slate Taken Apart

<iframe src="main.html" width="100%" height="647px" scrolling="no" title="Interactive poster: Slate Taken Apart"></iframe>

[View Poster Fullscreen](main.html){ .md-button .md-button--primary }

An interactive poster of Slate pulled apart into eight parts. Learn the job of each part, and then choose what it is attached to. This poster is used in [Chapter 7](../../chapters/07-rigging-a-character/index.md).

## How to Use It

1. Choose a part, in the list or in the picture, to see its job. **Pull Slate apart** separates all of the parts.
2. Press **Start the quiz**, and choose what each part is attached to. Only your first try on each part is scored.
3. Watch the tree grow by one part after each answer.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will classify each part of Slate's rig by the part it is attached to.

**Before you start:** You should know these ideas from the chapter: character rig, rest pose, body part separation, pivot (the transform origin from Chapter 4).

1. **Explore (4 minutes).** Open all eight parts. Which ones have a joint, and which only ride along?
2. **Classify (5 minutes).** Choose a parent for each part.
3. **Draw (10 minutes).** Draw the same kind of tree for a mascot of your own, or for a desk lamp.

**Goal:** Mastery is 7 of 8 on the first attempt.

**Watch for these mistaken ideas:**

- The hand is attached to the board.
- The stripes need their own pivot.

**Check for understanding:** Slate's board tilts by 5 degrees. Which of the eight parts move with it?

## About the Content

Part names follow docs/img/slate-example.svg, with each hand separated from its arm as the chapter describes. The poster uses *board* for the whole body that tilts. The rig file later in the chapter adds a `body` group that holds the board, the arms, and the clapper side by side.

## References

1. [Skeletal Animation](https://en.wikipedia.org/wiki/Skeletal_animation), how parts and joints form a rig
2. [SVG g element](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/g), the group that holds a part and its children
