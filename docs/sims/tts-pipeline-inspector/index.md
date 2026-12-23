---
title: "Where Did the Voice Go Wrong?"
description: "Trace six speech faults back to the text-to-speech step that caused each one, and watch the fix work."
image: sims/tts-pipeline-inspector/tts-pipeline-inspector.png
status: built
---

# Where Did the Voice Go Wrong?

<iframe src="main.html" width="100%" height="628px" scrolling="no" title="Interactive diagram: Where Did the Voice Go Wrong?"></iframe>

[Run Where Did the Voice Go Wrong Fullscreen](main.html){ .md-button .md-button--primary }

Trace six speech faults back to the text-to-speech step that caused each one, and watch the fix work. This diagram is used in [Chapter 12](../../chapters/12-generating-speech-with-ai/index.md).

## How to Use It

1. Select any of the four steps to see what it does.
2. Read the script and what you hear. Choose the step that tripped.
3. Watch the line pass through the steps, and compare the repaired script. If you miss, try again. Only your first answer is scored.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will attribute six speech faults to the text-to-speech step that caused each one.

**Before you start:** You should know these ideas from the chapter: text normalization, G2P, prosody, vocoder.

1. **Explore (3 minutes).** Open all four steps. Say what each one receives and what it passes on.
2. **Attribute (8 minutes).** Trace the six faults.
3. **Transfer (4 minutes).** Find one odd moment in any computer voice. Name the step you would check first.

**Goal:** Mastery is 5 of 6 on the first attempt.

**Watch for these mistaken ideas:**

- Every fault is solved by a bigger model.
- Mispronunciation is an audio quality problem.

**Check for understanding:** A voice says "Dr. Lee" as "drive Lee." Which step would you check, and what would you write instead?

## About the Content

The faults and fixes come from the chapter. Some modern models merge steps, and a particular model may do better or worse than these examples. The four jobs still have to be done, so they remain a useful way to look for the cause.

## References

1. [Speech Synthesis](https://en.wikipedia.org/wiki/Speech_synthesis), the history and the parts of a text-to-speech system
2. [Text Normalization](https://en.wikipedia.org/wiki/Text_normalization), the job of the first step
3. [Prosody](https://en.wikipedia.org/wiki/Prosody_(linguistics)), the timing, pitch, and stress that the third step plans
