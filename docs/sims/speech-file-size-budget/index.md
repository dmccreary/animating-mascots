---
title: "The Suitcase of Sound"
description: "Calculate the size of four speech clips from their settings, and then pack clips into a page allowance."
image: sims/speech-file-size-budget/speech-file-size-budget.png
status: built
---

# The Suitcase of Sound

<iframe src="main.html" width="100%" height="571px" scrolling="no" title="Interactive MicroSim: The Suitcase of Sound"></iframe>

[Run The Suitcase of Sound Fullscreen](main.html){ .md-button .md-button--primary }

Calculate the size of four speech clips from their settings, and then pack clips into a page allowance. This MicroSim is used in [Chapter 11](../../chapters/11-digital-audio-basics/index.md).

## How to Use It

1. Read the settings of the clip. Work out its size in kilobytes.
2. Type the size and check it. You have two attempts for each clip.
3. After four clips, change the bit rate, the length, and the number of readers, and watch what a class would download.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will calculate the size in kilobytes of a speech clip from its format settings, to within 5 percent.

**Before you start:** You should know these ideas from the chapter: sample rate, bit depth, channels, bit rate, Opus, MP3.

1. **Set up (3 minutes).** Write down the two size formulas from the chapter. Say when each one applies.
2. **Calculate (10 minutes).** Work out the four sizes with a calculator.
3. **Pack (7 minutes).** Find three settings that fit ten clips into 500 KB. Choose the one you would use, and say what you gave up.

**Goal:** Mastery is 3 of 4 sizes, each within 5 percent.

**Watch for these mistaken ideas:**

- Kilobits and kilobytes are the same.
- Sample rate changes the size of a compressed file at a fixed bit rate.
- Stereo improves one voice.

**Check for understanding:** A 20-second Opus clip uses 32 kbps. How many kilobytes is it, and what changes if it was recorded at 48 kHz instead of 24 kHz?

## About the Content

Every size is computed from the formulas in the chapter, and 1 KB is 1,000 bytes. The sizes leave out the small amount of extra data in a file’s header and container. The 500 KB allowance is an example for this activity, not a rule.

## References

1. [Pulse-Code Modulation](https://en.wikipedia.org/wiki/Pulse-code_modulation), how uncompressed audio is stored
2. [Bit Rate](https://en.wikipedia.org/wiki/Bit_rate), what kilobits per second means, with typical audio rates
3. [Opus Interactive Audio Codec](https://opus-codec.org/), the home page of the Opus format
4. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
