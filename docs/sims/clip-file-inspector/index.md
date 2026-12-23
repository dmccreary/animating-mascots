---
title: "Spot the Broken Clip"
description: "Examine five clip timing files as tables and timelines, find the entry that would break playback, and name the fault."
image: sims/clip-file-inspector/clip-file-inspector.png
status: built
---

# Spot the Broken Clip

<iframe src="main.html" width="100%" height="626px" scrolling="no" title="Interactive MicroSim: Spot the Broken Clip"></iframe>

[Run Spot the Broken Clip Fullscreen](main.html){ .md-button .md-button--primary }

Examine five clip timing files as tables and timelines, find the entry that would break playback, and name the fault. This MicroSim is used in [Chapter 14](../../chapters/14-timing-speech-and-gestures/index.md).

## How to Use It

1. Read the script, the table of times, and the bars on the timeline.
2. Choose the faulty entry, or choose none of them, and name the fault. You can also click a row in the table.
3. You have two attempts at each file. Afterward, look at the repair.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will examine five clip files and locate the entry that would break playback in each one.

**Before you start:** You should know these ideas from the chapter: clip timing format, word and phoneme timestamps, forced alignment.

1. **List (3 minutes).** Name the three checks that the chapter gives for every new file.
2. **Inspect (10 minutes).** Work through the five files. Compare every number with the one before it.
3. **Automate (10 minutes).** Write one of the checks as a few lines of code or as a precise instruction for a coding agent.

**Goal:** Mastery is 4 of 5, with two attempts at each file.

**Watch for these mistaken ideas:**

- Valid JSON is a valid clip.
- A wrong time would be obvious at once when played.

**Check for understanding:** Which of these faults could a program find without the audio file, and which one needs the audio?

## About the Content

File 1 uses the measured times from the chapter. The faults in files 2 to 5 were made for this sim. An overlap of 20 ms or less between two words is treated as normal.

## References

1. [JSON](https://www.json.org/), the format, which checks only the grammar of a file and not its meaning
2. [PocketSphinx](https://github.com/cmusphinx/pocketsphinx), an aligner whose output needs these checks
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
