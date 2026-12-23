---
title: "Duck!"
description: "Judge four mixes of voice and music from their level curves, and then set the ducking and the release for a mix that passes."
image: sims/music-ducking-mixer/music-ducking-mixer.png
status: built
---

# Duck!

<iframe src="main.html" width="100%" height="763px" scrolling="no" title="Interactive MicroSim: Duck!"></iframe>

[Run Duck Fullscreen](main.html){ .md-button .md-button--primary }

Judge four mixes of voice and music from their level curves, and then set the ducking and the release for a mix that passes. This MicroSim is used in [Chapter 18](../../chapters/18-rendering-promotional-videos/index.md).

## How to Use It

1. Compare the thick music line with the voice blocks. Press **Play in silence** to follow the line as Slate speaks.
2. Give each of the four mixes a verdict.
3. Set the two sliders for a mix of your own, and check it until it passes.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will judge music mixes by choosing settings that keep the voice clear and the music steady.

**Before you start:** You should know these ideas: background music, ducking, attack, release.

1. **Listen (3 minutes).** Play any promo with music. Notice what the music does when somebody speaks.
2. **Judge (7 minutes).** Give the four verdicts. Point to the part of the curve that decided each one.
3. **Set (5 minutes).** Find a mix that passes, and then find the slowest release that still does.

**Goal:** Mastery is 3 of 4 verdicts and one mix that passes.

**Watch for these mistaken ideas:**

- Louder music is more exciting.
- Ducking means silence behind the voice.

**Check for understanding:** Your script has lines only half a second apart. What would you change about the release, and what might go wrong?

## About the Content

The levels are synthetic, and the limits are working values for this chapter: music 10 to 20 dB below the voice, and a release from 200 to 800 ms. The attack stays at 15 ms. In this sim, the release is the time that the music needs to cover about two thirds of the way back. Software makers define it in slightly different ways.

## References

1. [Ducking](https://en.wikipedia.org/wiki/Ducking), how one sound lowers another, and where it is used
2. [Dynamic Range Compression](https://en.wikipedia.org/wiki/Dynamic_range_compression), attack, release, and the tool behind ducking
3. [FFmpeg Filters: sidechaincompress](https://ffmpeg.org/ffmpeg-filters.html#sidechaincompress), the filter used in this chapter
4. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
