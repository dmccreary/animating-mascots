# Animating Mascots

[![Zensical](https://img.shields.io/badge/Made%20with-Zensical-526CFE?logo=materialformkdocs)](https://zensical.org/)
[![GitHub Pages](https://img.shields.io/badge/View%20on-GitHub%20Pages-blue?logo=github)](https://dmccreary.github.io/animating-mascots/)
[![p5.js](https://img.shields.io/badge/p5.js-ED225D?logo=p5.js&logoColor=white)](https://p5js.org/)
[![Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code-DA7857?logo=anthropic)](https://claude.ai/code)
[![Claude Skills](https://img.shields.io/badge/Uses-Claude%20Skills-DA7857?logo=anthropic)](https://github.com/dmccreary/ibook-skills)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

![Animating Mascots cover: Slate the clapperboard waving beside mouth shapes, a sound wave and a timeline](docs/img/cover.png)

## View the Book

A sample deployment is at [https://dmccreary.github.io/animating-mascots](https://dmccreary.github.io/animating-mascots/). The book can also be hosted at other addresses,
such as a school or district server.

## Overview

An interactive intelligent textbook about animating pedagogical mascots, for textbook authors,
instructional designers, web developers and students who can already build a page with HTML, CSS and
JavaScript. You take a still drawing, split it into SVG layers, and use JavaScript to move it in time
with a voice recording. You then reuse the character in short book promos.

The book also asks whether a mascot should talk at all, and weighs the research before recommending
animation. It is built on a learning graph, so concepts appear in prerequisite order.

## Book Metrics

Measured on December 23, 2026.

### Content

| Metric | Count |
|--------|------:|
| Chapters | 20 |
| Concepts in the learning graph | 396 |
| Dependency links between concepts | 733 |
| Total words | 262,217 |
| Equivalent printed pages (estimate) | 1,119 |
| Glossary terms | 396 |
| FAQ questions | 106 |
| Quiz questions (20 quizzes) | 200 |
| References (20 chapter lists) | 200 |
| Links | 2,086 |

Total words covers the student-facing Markdown, including quizzes, the glossary and the FAQ.
It excludes the `learning-graph` reports. Equivalent pages assumes 250 words per page, plus a
quarter page per diagram and half a page per MicroSim.

### Interactive and Visual Elements

| Metric | Count |
|--------|------:|
| MicroSims and interactive posters | 94 |
| &nbsp;&nbsp;p5.js simulations | 75 |
| &nbsp;&nbsp;Interactive posters (3 drawn with Mermaid) | 18 |
| &nbsp;&nbsp;Learning graph viewer | 1 |
| Diagram blocks in the text | 93 |
| Embedded frames in chapters | 96 |
| Tables in chapters | 263 |
| Fenced code blocks in chapters | 157 |
| Display equations | 25 |
| Inline math expressions | 161 |
| Mascot poses | 7 |

All 94 MicroSims have the status `built`: implemented and awaiting the author's review. None is marked
`approved` yet.

### Reading Level

The chapter text reads at about **grade 6** (Flesch-Kincaid 5.9).

| Text | Flesch-Kincaid grade | Flesch reading ease | Gunning fog | SMOG | Words per sentence |
|------|-----:|-----:|-----:|-----:|-----:|
| Chapters | 5.9 | 74.6 | 7.8 | 8.9 | 12.3 |
| Quizzes | 6.2 | 73.0 | 7.6 | 8.7 | 12.5 |
| FAQ | 7.4 | 67.5 | 9.4 | 10.1 | 14.2 |
| Glossary | 10.0 | 57.5 | 12.1 | 11.9 | 19.1 |
| MicroSim pages | 5.2 | 75.6 | 7.1 | 8.6 | 10.1 |

Scores come from the Python `textstat` library, run on running prose only (code, tables, headings,
math and HTML removed). Each row scores that group's text as a whole. The formulas count sentence
length and syllables, so they do not measure how hard the ideas are.

### Admonitions

There are **349 admonitions** in the student-facing pages.

| Type | Count |
|------|------:|
| Collapsible questions (`question`) | 205 |
| Mascot: warning | 26 |
| Mascot: thinking | 25 |
| Mascot: tip | 25 |
| Mascot: welcome | 21 |
| Mascot: celebration | 20 |
| Mascot: encourage | 19 |
| Mascot: neutral | 7 |
| License notice (`Notices`) | 1 |
| **Total** | **349** |

By location: 200 quiz answers, 147 in chapter pages (142 mascot and 5 questions), 1 on the About page
and 1 on the License page. Another 10 are in the `learning-graph` reports and are not counted above.

### By Chapter

Words include each chapter's quiz and reference list. Reading level and admonitions are for the
chapter page only.

| # | Chapter | Words | Grade level | Admonitions | Diagrams |
|--:|---------|------:|------------:|------------:|---------:|
| 1 | [Meet the Talking Mascot](docs/chapters/01-meet-the-talking-mascot/index.md) | 15,095 | 5.7 | 16 | 8 |
| 2 | [Learning Research: When Animation Helps](docs/chapters/02-learning-research/index.md) | 9,645 | 6.7 | 10 | 6 |
| 3 | [Principles of Animation](docs/chapters/03-principles-of-animation/index.md) | 10,724 | 5.8 | 11 | 6 |
| 4 | [SVG Graphics for Characters](docs/chapters/04-svg-graphics-for-characters/index.md) | 9,108 | 5.7 | 9 | 6 |
| 5 | [Creating Character Art with AI](docs/chapters/05-character-art-with-ai/index.md) | 10,818 | 6.3 | 10 | 6 |
| 6 | [Tracing Pictures into Vector Paths](docs/chapters/06-tracing-pictures-to-paths/index.md) | 10,336 | 6.4 | 7 | 4 |
| 7 | [Rigging a Two-Dimensional Character](docs/chapters/07-rigging-a-character/index.md) | 7,870 | 6.0 | 6 | 4 |
| 8 | [Browser Animation with JavaScript](docs/chapters/08-browser-animation-javascript/index.md) | 6,739 | 6.0 | 6 | 4 |
| 9 | [Eyes, Hands, and Body Language](docs/chapters/09-eyes-hands-body-language/index.md) | 5,749 | 5.4 | 6 | 4 |
| 10 | [The Sounds of Speech](docs/chapters/10-sounds-of-speech/index.md) | 7,918 | 6.1 | 6 | 4 |
| 11 | [Digital Audio Basics](docs/chapters/11-digital-audio-basics/index.md) | 8,305 | 5.7 | 6 | 5 |
| 12 | [Generating Speech with AI](docs/chapters/12-generating-speech-with-ai/index.md) | 3,238 | 5.8 | 6 | 4 |
| 13 | [Giving Each Mascot Its Own Voice](docs/chapters/13-a-voice-for-each-mascot/index.md) | 6,767 | 6.2 | 6 | 4 |
| 14 | [Timing Speech and Gestures](docs/chapters/14-timing-speech-and-gestures/index.md) | 6,858 | 5.2 | 6 | 4 |
| 15 | [Lip Syncing](docs/chapters/15-lip-syncing/index.md) | 8,073 | 4.9 | 6 | 4 |
| 16 | [Building the Clip Player](docs/chapters/16-building-the-clip-player/index.md) | 6,739 | 6.0 | 6 | 4 |
| 17 | [Reader Choice and Accessibility](docs/chapters/17-reader-choice-accessibility/index.md) | 6,949 | 6.3 | 6 | 4 |
| 18 | [Rendering Promotional Videos](docs/chapters/18-rendering-promotional-videos/index.md) | 7,407 | 6.0 | 6 | 4 |
| 19 | [Testing Quality and Measuring Learning](docs/chapters/19-testing-quality-and-learning/index.md) | 5,965 | 5.5 | 6 | 4 |
| 20 | [Automation, Rights, and the Capstone Project](docs/chapters/20-automation-rights-capstone/index.md) | 7,731 | 5.6 | 6 | 4 |

More detail: [book metrics](docs/learning-graph/book-metrics.md) and
[chapter metrics](docs/learning-graph/chapter-metrics.md).

## Getting Started

```bash
git clone https://github.com/dmccreary/animating-mascots.git
```

```bash
cd animating-mascots
```

The book is built with [Zensical](https://zensical.org/). Install it in its own Python environment,
because its dependencies conflict with `mkdocs-material`.

```bash
pip install zensical
```

```bash
zensical serve
```

To check for errors before publishing:

```bash
zensical build --strict
```

Pushing to `main` runs `.github/workflows/docs.yml`, which builds the site and deploys it to GitHub Pages.

To refresh the metrics files, run this from the repository root (it needs the
[ibook-skills](https://github.com/dmccreary/ibook-skills) repository and `textstat`):

```bash
bk-generate-book-metrics
```

That command updates `docs/learning-graph/`. The tables in this README are updated by hand.

## Repository Structure

```text
animating-mascots/
├── docs/
│   ├── chapters/          # 20 chapters, each with a quiz and references
│   ├── sims/              # MicroSims and interactive posters
│   ├── learning-graph/    # concepts, dependencies and quality reports
│   ├── img/               # cover image and mascot poses
│   ├── glossary.md
│   └── faq.md
├── src/sim-kit/           # shared Slate drawing code for MicroSims
├── skills/                # promo video skill
├── media/                 # mascot artwork and promo video recipes
├── overrides/             # theme overrides
└── mkdocs.yml             # site configuration and navigation
```

## Reporting Issues

Report bugs, typos and suggestions on
[GitHub Issues](https://github.com/dmccreary/animating-mascots/issues). For a MicroSim problem,
include your browser and device.

## License

[Creative Commons Attribution-NonCommercial-ShareAlike 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
You may share and adapt the book for non-commercial purposes if you give credit and share your changes
under the same license. See [docs/license.md](docs/license.md). Third-party projects keep their own licenses.

## Acknowledgements

This book would not be possible without [Yaniv Ben-Ami](https://www.linkedin.com/in/yaniv-ben-ami-9208b9184/),
whose [book-mascot-avatars](https://github.com/yaniv256/book-mascot-avatars) project is the working proof
behind the method taught here. It is also built with Zensical, p5.js, Mermaid, vis-network and Claude.

## How to Cite

McCreary, D. (2026). *Animating mascots*. https://github.com/dmccreary/animating-mascots

## Contact

**Dan McCreary**: [LinkedIn](https://www.linkedin.com/in/danmccreary/) · [GitHub](https://github.com/dmccreary)
