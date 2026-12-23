---
title: "Pick Your Stopwatch"
description: "An interactive poster of four ways to find when each word is spoken. Recommend the best method for each of six clips."
image: sims/timing-method-chooser/timing-method-chooser.png
status: built
---

# Pick Your Stopwatch

<iframe src="main.html" width="100%" height="620px" scrolling="no" title="Interactive poster: Pick Your Stopwatch"></iframe>

[View Poster Fullscreen](main.html){ .md-button .md-button--primary }

An interactive poster of four ways to find when each word is spoken. Recommend the best method for each of six clips. This poster is used in [Chapter 14](../../chapters/14-timing-speech-and-gestures/index.md).

## How to Use It

1. Read the four methods. Choose any of them to see what it needs and where it falls short.
2. Read the clip, and choose the method that you would recommend.
3. Read the reason. After six clips, review any that you missed.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will recommend the most suitable timing method for six clips.

**Before you start:** You should know these ideas from the chapter: model-reported times, forced alignment, speech recognition timing, spelling-based timing.

1. **Compare (3 minutes).** Open all four methods, and say which ones need a script.
2. **Recommend (6 minutes).** Choose a method for each clip.
3. **Decide (4 minutes).** Describe the next clip that you plan to make, and defend a method for it.

**Goal:** Mastery is 5 of 6 on the first attempt.

**Watch for these mistaken ideas:**

- Speech recognition is always the most modern choice.
- Every speech model reports times.

**Check for understanding:** You recorded a script, but the speaker changed two words. What must you do before you run an aligner?

## About the Content

The clips and reasons come from the section "Four Ways to Get the Times" in this chapter. Each clip has one deciding fact. A real project may combine methods, such as aligning every clip and then checking the words with a recognizer.

## References

1. [PocketSphinx](https://github.com/cmusphinx/pocketsphinx), a small tool with a forced aligner
2. [Montreal Forced Aligner](https://github.com/MontrealCorpusTools/Montreal-Forced-Aligner), an aligner for larger batches
3. [WhisperX](https://github.com/m-bain/whisperX), speech recognition with word times
