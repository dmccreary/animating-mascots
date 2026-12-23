---
title: "Hole or No Hole"
description: "Predict whether the inner loop of a path is a hole, given the direction of both loops and the fill rule."
image: sims/winding-direction-lab/winding-direction-lab.png
status: built
---

# Hole or No Hole

<iframe src="main.html" width="100%" height="626px" scrolling="no" title="Interactive MicroSim: Hole or No Hole"></iframe>

[Run Hole or No Hole Fullscreen](main.html){ .md-button .md-button--primary }

Predict whether the inner loop of a path is a hole, given the direction of both loops and the fill rule. This MicroSim is used in [Chapter 6](../../chapters/06-tracing-pictures-to-paths/index.md).

## How to Use It

1. Read the direction of each loop and the fill rule. The arrows show the same directions.
2. Predict whether the middle will be a hole or filled. Then the path is filled, and the count behind the result appears.
3. After six cases, reverse either loop and switch the rule to try all eight combinations.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will infer whether the inner shape of a two-loop path is a hole, given both directions and the fill rule.

**Before you start:** You should know these ideas from the chapter: path, winding direction, clockwise, counterclockwise, the nonzero and evenodd fill rules.

1. **Trace it (2 minutes).** Follow both loops with a finger and say each direction aloud.
2. **Predict (8 minutes).** Answer the six cases.
3. **Test (5 minutes).** Use the free controls to find every combination that fills the middle.

**Goal:** Mastery is 5 of 6 correct.

**Watch for these mistaken ideas:**

- An inner shape is always a hole.
- Direction matters under evenodd.

**Check for understanding:** A traced mouth has teeth that vanished under solid navy. What two changes could bring the hole back?

## About the Content

The rules are the two values of `fill-rule` in the SVG specification, as described in the section "Path Winding Direction." The browser applies the real rule to the path shown. The count gives a clockwise loop +1 and a counterclockwise loop −1.

## References

1. [fill-rule](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/fill-rule), the attribute that chooses the rule
2. [Nonzero-rule](https://en.wikipedia.org/wiki/Nonzero-rule), how the count around a point decides what is inside
3. [Even–odd Rule](https://en.wikipedia.org/wiki/Even%E2%80%93odd_rule), how counting crossings decides what is inside
