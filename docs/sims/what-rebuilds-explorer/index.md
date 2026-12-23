---
title: "What Has to Be Made Again?"
description: "Trace seven changes through a build, mark the outputs that must be made again, and then run the build and watch the keys change."
image: sims/what-rebuilds-explorer/what-rebuilds-explorer.png
status: built
---

# What Has to Be Made Again?

<iframe src="main.html" width="100%" height="746px" scrolling="no" title="Interactive MicroSim: What Has to Be Made Again?"></iframe>

[Run What Has to Be Made Again Fullscreen](main.html){ .md-button .md-button--primary }

Trace seven changes through a build, mark the outputs that must be made again, and then run the build and watch the keys change. This MicroSim is used in [Chapter 20](../../chapters/20-automation-rights-capstone/index.md).

## How to Use It

1. Read the change. Find it among the inputs in the diagram.
2. Follow the arrows, and mark every output that must be made again. The answer may be none.
3. Run the build. A new key means that an output was made again.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will examine a build's dependencies to determine which outputs must be made again after each of seven changes.

**Before you start:** You should know these ideas from the chapter: build script, manifest, hash, voice key, times, clip file.

1. **Trace (2 minutes).** Put a finger on each input and follow it to the outputs it reaches.
2. **Predict (8 minutes).** Mark the outputs for the seven changes.
3. **Apply (5 minutes).** List three changes you might make to your own book, and say what each would rebuild.

**Goal:** Mastery is 6 of 7 changes, with all four marks right in each.

**Watch for these mistaken ideas:**

- Any change means rebuilding everything.
- Changing a gesture needs a new voice.

**Check for understanding:** You change the gesture in all 40 clips of a book. How many voices must be made again?

## About the Content

The dependency rules come from the chapter. Each key is the start of a real SHA-256 hash of that output's inputs. The voice keys for "Move the pivot to the shoulder." match the ones in the chapter. New times are assumed to differ from the old ones.

## References

1. [SHA-2](https://en.wikipedia.org/wiki/SHA-2), the family of hash functions that includes SHA-256
2. [Make (software)](https://en.wikipedia.org/wiki/Make_(software)), a classic tool that rebuilds only what has changed
3. [hashlib](https://docs.python.org/3/library/hashlib.html), the Python module used in the chapter
