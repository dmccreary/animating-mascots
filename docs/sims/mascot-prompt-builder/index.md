---
title: "Mascot Prompt Builder"
description: "Build an image prompt for Slate from seven choices, and then check it for parts that can be misread."
image: sims/mascot-prompt-builder/mascot-prompt-builder.png
status: built
---

# Mascot Prompt Builder

<iframe src="main.html" width="100%" height="803px" scrolling="no" title="Interactive MicroSim: Mascot Prompt Builder"></iframe>

[Run Mascot Prompt Builder Fullscreen](main.html){ .md-button .md-button--primary }

Build an image prompt for Slate from seven choices, and then check it for parts that can be misread. This MicroSim is used in [Chapter 5](../../chapters/05-character-art-with-ai/index.md).

## How to Use It

1. Choose a phrase for each part, and watch the prompt grow.
2. Press **Check the prompt**.
3. Read why each weak part fails, choose a better phrase, and check again.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will construct a pose prompt that contains all six parts and avoids four known ambiguities.

**Before you start:** You should know these ideas from the chapter: prompt, the six parts of an image prompt, text-to-image and image-to-image generation, reference image.

1. **Try it cold (3 minutes).** Describe Slate to a partner in one sentence. Ask them to draw it.
2. **Build (7 minutes).** Complete the prompt, and check it until all seven parts are solid.
3. **Write (15 minutes).** Write a six-part prompt for a character of your own. Ask a partner to circle anything they would have to guess.

**Goal:** Mastery is a passing prompt.

**Watch for these mistaken ideas:**

- Shorter prompts give the model helpful freedom.
- "Left" is clear for a facing character.
- Attaching the previous result keeps a character consistent.

**Check for understanding:** Why is "waving with its left hand" a risky phrase for a character who faces you?

## About the Content

The correct phrases are condensed from docs/img/mascot/image-prompts.md in this repository. The weak phrases were written for this sim.

## References

1. [Prompt Engineering](https://en.wikipedia.org/wiki/Prompt_engineering), how wording changes what a model produces
2. [Text-to-Image Model](https://en.wikipedia.org/wiki/Text-to-image_model), how image generators turn words into pictures
3. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
