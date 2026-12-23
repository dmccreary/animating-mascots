# Chapter Content Generator Session Log

**Skill Version:** 1.11
**Date:** 2026-12-23
**Execution Mode:** Sequential (Chapter 1 only)

| Metric | Value |
|--------|-------|
| Start Time | 2026-12-23 11:15:09 |
| End Time | 2026-12-23 11:22:56 |

## Results

- Chapter: docs/chapters/01-meet-the-talking-mascot/index.md
- Concepts covered: 23 of 23
- Reader-facing words: about 8,080 (budget 7,990 to 12,300). HTML, CSS, JavaScript, DOM, DOM Events and
  several mascot concepts run below their own targets, because web basics are a course prerequisite.
- Interactive elements: 8 (1 reused, 3 new with a template, 4 new without one)
- The 7 new elements are specifications. None of them is built.
- Mascot admonitions: 15

## Reuse Decisions

| Element | Decision | Score |
|---------|----------|-------|
| book-levels | reuse, copied into docs/sims/book-levels/ | 0.77 |
| wave-frame-sorter | template | 0.65 |
| classroom-bandwidth-race | template | 0.69 |
| mascot-page-anatomy | template | 0.67 |
| seven-poses-poster | new (0.61 match was a poor fit) | 0.61 |
| is-it-still-slate | new | below 0.60 |
| click-to-wave-tracer | new | below 0.60 |
| build-or-run-sorter | new | below 0.60 |

---

## Chapters 2-5 (sequential)

| Chapter | Concepts | Reader-facing words | Budget | Interactive elements | Mascot boxes |
|---|---|---|---|---|---|
| 02-learning-research | 22 of 22 | 4,625 | 5,090 to 8,100 | 6 | 9 |
| 03-principles-of-animation | 24 of 24 | 6,063 | 7,730 to 11,950 | 6 | 10 |
| 04-svg-graphics-for-characters | 24 of 24 | 5,266 | 7,830 to 12,000 | 6 | 8 |
| 05-character-art-with-ai | 25 of 25 | 6,575 | 10,750 to 16,300 | 6 | 9 |

- Start 2026-12-23 11:28:36, end 2026-12-23 11:43:11
- Word counts are below the budget in every chapter. They were not padded to reach it.
- 23 new MicroSim specifications, none built yet. 1 reused sim: effect-size-visualizer, with its curve height fixed.
- Rejected for reuse: cognitive-load-explorer (infographics repo). Its "Clean Interactive MicroSim" preset shows overload.
- AI image prompt builder used as a template, not embedded, because its subjects do not fit this book.
- Added KaTeX (docs/javascripts/katex-config.js) and a Mermaid fence to mkdocs.yml.
- Added docs/img/slate-example.svg, a simplified Slate used by Chapter 4.
- `zensical build --strict` and the mascot validator pass.

---

## Chapters 6-10 (sequential)

| Chapter | Concepts | Reader-facing words | Budget | Interactive elements | Mascot boxes |
|---|---|---|---|---|---|
| 06-tracing-pictures-to-paths | 25 of 25 | 4,087 | 7,440 to 11,450 | 4 | 7 |
| 07-rigging-a-character | 20 of 20 | 3,526 | 5,610 to 8,800 | 4 | 6 |
| 08-browser-animation-javascript | 24 of 24 | 3,223 | 5,200 to 8,300 | 4 | 6 |
| 09-eyes-hands-body-language | 18 of 18 | 2,240 | 3,070 to 5,000 | 4 | 6 |
| 10-sounds-of-speech | 16 of 16 | 3,243 | 5,610 to 8,600 | 4 | 6 |

- Start 2026-12-23 11:55:16, end 2026-12-23 12:01:24
- Word counts exclude specification blocks and are well below budget in every chapter.
- 20 new MicroSim specifications, none built. 3 use a catalog template, 17 are new, none reused.
- Tool facts checked against the VTracer, Trazor and Anime.js sources; license facts follow the course description.
- Code samples in the chapters were not executed (the local Node install fails to start).
- `zensical build --strict` and the mascot validator pass.

### Deepening pass on the Tier A concepts in chapters 6, 7, 8 and 10

- Added worked examples, tables and code to 25 Tier A concepts. Chapter 9 has none, and Tier B and C concepts are unchanged.
- Words from the prerequisites onward, without specification blocks: ch6 7,154 (budget 7,440 to 11,450), ch7 4,639 (5,610 to 8,800), ch8 3,794 (5,200 to 8,300), ch9 2,305 (3,070 to 5,000), ch10 5,213 (5,610 to 8,600). These include code, so they are not comparable with the table above.
- Some Tier A sections are still slightly under 500 words; the shortest has 436.
- Arithmetic in the new simplification, color distance and easing examples was checked. The new code samples were not run.
- `zensical build --strict` and the mascot validator pass.

---

## Chapters 11-20 (sequential)

| Chapter | Concepts | Reader-facing words | Budget | Interactive elements | Mascot boxes |
|---|---|---|---|---|---|
| 11-digital-audio-basics | 17 of 17 | 4,331 | 5,110 to 7,950 | 5 | 6 |
| 12-generating-speech-with-ai | 15 of 15 | 3,549 | 3,480 to 5,550 | 4 | 6 |
| 13-a-voice-for-each-mascot | 15 of 15 | 2,963 | 2,970 to 4,800 | 4 | 6 |
| 14-timing-speech-and-gestures | 17 of 17 | 3,539 | 3,210 to 5,200 | 4 | 6 |
| 15-lip-syncing | 23 of 23 | 4,612 | 4,950 to 7,900 | 4 | 6 |
| 16-building-the-clip-player | 16 of 16 | 3,561 | 3,090 to 5,000 | 4 | 6 |
| 17-reader-choice-accessibility | 22 of 22 | 3,455 | 4,070 to 6,600 | 4 | 6 |
| 18-rendering-promotional-videos | 20 of 20 | 3,918 | 3,830 to 6,200 | 4 | 6 |
| 19-testing-quality-and-learning | 11 of 11 | 2,196 | 1,450 to 2,400 | 4 | 6 |
| 20-automation-rights-capstone | 19 of 19 | 3,850 | 3,450 to 5,600 | 4 | 6 |

- Start 2026-12-23 12:36:33, end 2026-12-23 13:02:22
- Reader-facing words total 35,974. Word counts exclude specification blocks. Chapters 11, 13, 15 and 17 are below their budget range and were not padded. The other six are within it.
- 41 new MicroSim specifications, none built. 7 use a catalog template, 34 are new, none reused.
- Run and checked: the Chapter 14 time converter, the Chapter 15 lip-sync code (on two real Kokoro clips), the Chapter 16 clock, caption and player code (with a stub page, not a browser), the Chapter 17 preference code (with a stub cookie), the Chapter 18 FFmpeg commands (on test patterns), and the Chapter 20 hashing and cache code.
- Not run: the FFmpeg commands in Chapters 11 and 13, PocketSphinx, Montreal Forced Aligner, Rhubarb, Chatterbox and Piper commands, and the Playwright samples in Chapters 18 and 19.
- Chatterbox's project page says it is no longer maintained (since August 2026). Chapter 13 has a dated note. docs/course-description.md still names it as the main voice tool.
- `zensical build --strict` and the mascot validator pass.
