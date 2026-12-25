---
title: How We Built This Site
description: A step-by-step account of how this book was built with Claude Code and the intelligent-textbook skills, with the prompts, skill versions, and rough time for each step.
---
# How We Built This Site

This book was built with [Claude Code](https://claude.com/claude-code) and a set of open-source
[intelligent-textbook skills](https://github.com/dmccreary/ibook-skills). This page lists the steps in the
order we did them. Where we can, it gives the prompt we used, the skill and its version, and a rough
estimate of how long the step took.

The estimates come from three sources:

- The [commit history](https://github.com/dmccreary/animating-mascots/commits/main) of this book's GitHub
  repository.
- The session logs in the repository's
  [`logs/` folder](https://github.com/dmccreary/animating-mascots/tree/main/logs), which record skill
  versions, start and end times, and results for some of the larger steps.
- The time stamps on the prompts in our Claude Code sessions.

All times are US Central time, in 2026. Several sessions often ran at once, so step times overlap and do not
add up to the elapsed time. Prompts are lightly corrected for spelling, and an ellipsis (…) marks a cut.

## One Long Day

The repository was set up on December 18. Nearly all of the book was then written on **December 23**: the
course description, learning graph, 20 chapters, MicroSims, glossary, FAQ, quizzes and references went in
between about 9 AM and 2 PM, with finishing work into the evening.

Speed has a price. Claude wrote the content and built the MicroSims, and much of it has not yet had a human
review. See [What Is Not Finished](#what-is-not-finished).

## Models Used

| Model | Used for |
|---|---|
| Claude Opus 5.6 | Course description, learning graph, chapter structure, chapter 1, chapters 11–20, the MicroSims and posters |
| Claude Sonnet 5.6 | Chapters 2–10, glossary, FAQ, quizzes, references and most finishing work |
| Claude Opus 5.5 | The promo videos of December 18–19 |
| Claude Sonnet 5 | The first book frame |
| Claude Haiku 5.5 | Some small helper tasks run by the other models |

Slate's seven poses were drawn by a text-to-image model from prompts that Claude wrote. We did not record
which image model made them.

## The Steps at a Glance

| Step | What | When | Rough time |
|---|---|---|---|
| 1 | Book frame | Dec 18 | 10 minutes |
| 2 | Course description | Dec 23, 8:50 AM | 50 minutes |
| 3 | Learning graph and graph viewer | 9:41 AM | 25 minutes |
| 4 | Chapter structure | 10:06 AM | 10 minutes |
| 5 | Slate, the mascot | 10:19 AM | 55 minutes |
| 6 | Chapters 1–5 | 11:14 AM | 30 minutes |
| 7 | Chapters 6–20 | 11:52 AM | 70 minutes |
| 8 | MicroSims and posters | 11:54 AM to 1:53 PM | 2 hours |
| 9 | Glossary and FAQ | 1:11 PM | 35 minutes |
| 10 | Quizzes | 1:46 PM | 5 minutes |
| 11 | References | 1:50 PM | 15 minutes |
| 12 | Phone layout for MicroSims | 1:52 PM | 15 minutes |
| 13 | Promo video and a rig for Slate | 1:54 PM | 40 minutes |
| 14 | Cover, About page and other pages | 2:12 PM to 5:30 PM | 30 minutes of work |
| 15 | Metrics, README and this page | 5:18 PM | 30 minutes of work |

## Skill Versions

| Skill | Version | Used for |
|---|---|---|
| `book-installer` | 1.0.9 | Book frame, graph viewer, favicon, KaTeX, cover, About page, 404 page, instructor's guide, feature checklist |
| `learning-graph-generator` | 1.07 | Concepts and their dependencies |
| `book-chapter-generator` | 1.1.2 | The 20-chapter structure |
| `chapter-content-generator` | 1.11 | All 20 chapters |
| `microsim-generator` | 1.0.6 | MicroSims and posters |
| `glossary-generator` | 1.0 | 396 glossary terms |
| `faq-generator` | 1.0 | 106 questions |
| `quiz-generator` | 0.5 | 200 quiz questions, 10 per chapter |
| `reference-generator` | 1.1 | 200 references, 10 per chapter |
| `book-publisher` | 1.0 | README and metrics |

## Step 1: Build the Frame

**Skill:** `book-installer`.

```text
/book-installer init
```

This set up an empty Zensical book with a GitHub Actions workflow that publishes it. On December 18 and 19
the same repository was also used to make 30-second promo videos for other textbooks, each narrated by that
book's mascot, and to save the method as a
[promo video skill](https://github.com/dmccreary/animating-mascots/tree/main/skills/promo-video-generator).

## Step 2: Write the Course Description

**Model:** Claude Opus 5.6.

```text
Create a detailed course description on the topic of using AI to generate animated talking mascots that can
be used to promote interactive intelligent textbooks and to be used occasionally within a textbook. The goal
is to not generate videos that require large files and consume a lot of bandwidth. …
```

Two follow-up prompts set rules that shaped the whole book:

```text
Add some additional text about if and when to use lightweight animation. Focus on pedagogical research about
when this makes sense. Pay careful attention to making the playing optional for the user at all times unless
the users opt in to this setting. Sound should never automatically play for a user unless they specifically
click a control that triggers the animation or have opted in …
```

```text
All books do NOT share a single address. They can be deployed in many locations at a school or school
district. My GitHub address is just a sample.
```

The result is the [course description](../course-description.md). It scored 98 out of 100.

## Step 3: Generate the Learning Graph

**Skill:** `learning-graph-generator` 1.07. **Model:** Claude Opus 5.6.

```text
commit and push the course description and proceed to generate the learning graph
```

```text
commit and push the learning graph and install the graph viewer
```

The first graph had 387 concepts. Comparing it with Yaniv Ben-Ami's guide,
[How Bounce and Bailey were made](https://github.com/yaniv256/book-mascot-avatars/blob/main/docs/HOW-THEY-WERE-MADE.md),
showed steps we had missed:

```text
Please note this new step-by-step guide that Yaniv did. Did we miss any steps?
```

Adding them brought the [learning graph](../learning-graph/index.md) to 396 concepts and 733 dependencies.

## Step 4: Design the Chapters

**Skill:** `book-chapter-generator` 1.1.2.

```text
Approve chapters
```

The approved structure has 20 chapters that cover each concept once, with no concept taught before the ones
it depends on.

## Step 5: Create Slate

We chose Slate, a film clapperboard, as the mascot. Claude wrote a character sheet and one prompt for each of
[seven poses](../img/mascot/index.md), then styled the mascot boxes and added a tone guide to the content
rules.

```text
I love Slate the Clapperboard!
```

Claude also wrote a prompt for a 10-second talking reference clip with the Seedance video model, following
Yaniv's method.

## Steps 6 and 7: Write the Chapters

**Skill:** `chapter-content-generator` 1.11.

We wrote chapter 1 first, alone, to test the content guide:

```text
use the /chapter-content-generator to generate chapter 1 content using the updated content generation guide
```

The other chapters were written in three batches, partly in parallel sessions:

```text
Continue generating the chapter content for chapters 2-5 using the /chapter-content-generator skill.
```

```text
Use the /chapter-content-generator to generate the content for chapters 6 to 10
```

```text
Deepen them
```

```text
Continue generating the content for chapters 11 to 20 (the last chapter). Use the /chapter-content-generator
skill.
```

The chapters read at about grade 6 on the Flesch-Kincaid scale. Some are shorter than the word budget the
skill suggested, and we did not pad them.

## Step 8: Build the MicroSims and Posters

**Skill:** `microsim-generator` 1.0.6. **Model:** Claude Opus 5.6.

Each chapter arrived with written specifications for its interactive elements. They were then built in
batches, while later chapters were still being written.

```text
Begin generating the MicroSims and Infographic posters for Chapters 1-5. Make sure to use the
/microsim-generator skill. When you are done creating the MicroSim or Poster, make sure to add an iframe in
the chapter that places the MicroSim or Poster in the chapter content. …
```

```text
Generate the MicroSims and Infographic posters for Chapters 6-10 using the /microsim-generator skill. Use
four parallel agents.
```

```text
verify that the iframes for each MicroSim are in the chapters
```

The check found all 93 chapter elements embedded once each. With the learning graph viewer, the
[list of MicroSims](../sims/index.md) holds 94. Two were copied from earlier books instead of built new.

## Step 9: Glossary and FAQ

**Skills:** `glossary-generator` 1.0, `faq-generator` 1.0.

```text
/glossary-generator
```

```text
/faq-generator
```

The [glossary](../glossary.md) defines all 396 concepts. The [FAQ](../faq.md) started with 79 questions that
covered 30 percent of the concepts. Adding 27 more raised coverage to 86 percent.

## Step 10: Quizzes

**Skill:** `quiz-generator` 0.5. **Time:** 5 minutes with five parallel agents.

```text
/quiz-generator
```

```text
use up to 5 parallel agents
```

This wrote 200 questions. The five agents used about 885,000 tokens, which is the one token count our logs
record.

## Step 11: References

**Skill:** `reference-generator` 1.1.

```text
/reference-generator using five parallel agents
```

## Step 12: Fit the MicroSims to Phones

On a narrow screen many MicroSims grew taller than their frames and were cut off. A separate session added
code so that each one tells the page how tall it is, and the page resizes the frame. It was tested in a
desktop browser at phone width, not on a real phone.

## Step 13: Make Slate Move

Claude upgraded the promo video skill to use this book's workflow, traced Slate into a vector rig with nine
mouth shapes, and rendered a 30-second promo in portrait and landscape.

```text
Where is the skill that generates 30-second promo videos for a book?
```

```text
now generate the 30-second video …
```

The voice comes from Kokoro, an open-source speech model. The rig was traced by hand in code, with no paid
tool, and was not compared with a talking reference clip.

## Step 14: Finish the Pages

```text
/book-installer about.md - make sure to take a skeptical "show me the data" approach to when to use animated
mascots. Note there is a higher token cost for generating high-quality animations with good audio and
lip-syncing. …
```

```text
/book-installer - create a funny 404 page using the mascot warning image
```

The same stretch added the cover, the header logo and favicon, an instructor's guide and a feature checklist.
The result is the [home page](../index.md) and the [About](../about.md) page.

## Step 15: Measure and Document

```text
generate a README.md with detailed metrics including reading level number of admonitions
```

```text
Add a "How We Built This Site" similar to https://dmccreary.github.io/mediterranean-travels/appendices/how-we-built-this-site/
```

## What Is Not Finished

- **MicroSims:** all are marked `built`. None is `approved` until the author has tried it.
- **Concept list:** the skill normally pauses for the author to review it. We skipped that pause.
- **Glossary:** only a few definitions were spot-checked.
- **Slate's voice and lip sync:** Claude cannot hear audio, so these need a person to listen.
- **Reader testing:** no readers have tested whether the animation helps them learn.

## Lessons for Your Own Book

- **Set the hard rules early.** "Sound never plays unless the reader asks" went into the course description,
  so every later step followed it.
- **Write one chapter first.** Chapter 1 tested the content guide before 19 more chapters depended on it.
- **Run separate work in parallel.** Chapters, MicroSims and the glossary overlapped. Watch for two sessions
  editing the same folder, and check what each one committed.
- **Read a good example.** Another author's written method exposed steps our first learning graph missed.
- **Say what is unchecked.** A fast build leaves review work behind. List it.
