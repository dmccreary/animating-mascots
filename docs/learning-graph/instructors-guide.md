---
title: "Instructor's Guide"
description: "How to teach with Animating Mascots: chapters, MicroSims, quizzes, the learning graph, licensing, and making your own copy."
---

# Instructor's Guide

This guide is for anyone teaching with *Animating Mascots: Using AI to Build Lightweight Talking Characters
for Interactive Intelligent Textbooks*. It explains what the book contains, how to use it in a course or
workshop, and how to make your own copy. Technical terms are defined before they are used.

## Who the Book Is For

This is a professional development course for web developers, textbook authors, and instructional designers.
College students in web development, digital media, or educational technology can also use it.

Learners should already be able to:

- Write JavaScript that uses functions, objects, arrays, modules, promises, and DOM events. The **DOM**
  (Document Object Model) is the browser's live representation of a page.
- Lay out and style a page with HTML and CSS
- Read and write **JSON**, a plain text format for structured data
- Debug a page with the browser's developer tools
- Run commands in a terminal, and use Git and GitHub for basic version control
- Give instructions to an AI assistant and check its output

No experience is assumed in drawing, animation, audio, phonetics, or video editing. No graphics processor
(GPU) is required. A little Python helps with the speech and image tools.

## About Intelligent Textbooks

An **intelligent textbook** is a digital textbook that goes beyond static text and images. It can include
interactive simulations, self-check quizzes, a searchable glossary, and a map of how its concepts depend on
each other.

### The Five Levels

<iframe src="../sims/book-levels/main.html" width="100%" height="621px" scrolling="no" title="Interactive diagram of the five levels of intelligent textbooks"></iframe>

| Level | Name | What it offers |
|---|---|---|
| **1** | Static | Text and images with no interaction |
| **2** | Interactive content | Search, links, quizzes, MicroSims, and a glossary |
| **3** | Adaptive | Content that changes with each learner's performance |
| **4** | Chatbot | A conversational AI tutor that answers questions |
| **5** | Autonomous AI | AI that writes personalized lessons as the learner goes. This level is still a goal, not a product. |

**This is a Level 2 textbook.** It does not track individual learners or adapt to them.

## Planning Your Course

The book has 20 chapters and 396 concepts. Chapters are in prerequisite order, so teach them in sequence
unless your learners already know a topic.

| Chapters | Topic area |
|---|---|
| [1–3](../chapters/index.md) | Textbook mascots, learning research, and principles of animation |
| [4–9](../chapters/04-svg-graphics-for-characters/index.md) | Making and moving a character: SVG, AI art, tracing, rigging, JavaScript animation, and body language |
| [10–15](../chapters/10-sounds-of-speech/index.md) | Voice and mouth: speech sounds, digital audio, speech generation, timing, and lip syncing |
| [16–18](../chapters/16-building-the-clip-player/index.md) | Delivery: the clip player, reader choice and accessibility, and promotional video |
| [19–20](../chapters/19-testing-quality-and-learning/index.md) | Testing, automation, rights, and the capstone project |

**SVG** (Scalable Vector Graphics) is a web format that describes a picture as shapes instead of a grid of
colored dots, so parts of a character can move separately.

For pacing, plan on two to three class periods (90 to 135 minutes) for each chapter. This is a starting
estimate that has not been timed in a classroom. Adjust it after your first few chapters.

### Two Ideas to Teach Early

- **Ask whether to animate at all.** [Chapter 2](../chapters/02-learning-research/index.md) shows that the
  average learning benefit of on-screen characters is small. A still mascot is the default.
- **Nothing plays by itself.** Motion and sound start only when the reader asks. Require this of every
  student project. It matters in any room with more than one learner.

## Using the Chapters

Each chapter contains:

- A summary and a table of the concepts it covers
- Links to prerequisite chapters
- The lesson text, with worked examples and MicroSims
- A "Before You Go" list of the main ideas
- A "Take Two: Try It Yourself" task with a sample answer the reader can reveal
- Separate pages with a 10-question quiz and 10 annotated references

Suggested rhythm:

- **Before class:** assign the reading.
- **During class:** project a MicroSim, ask learners to predict what will happen, and then run it.
- **After class:** assign the "Take Two" task, and use the quiz to see what needs another pass.

## Using the MicroSims

A **MicroSim** is a small interactive simulation that runs in a web browser, with nothing to install. The
[list of MicroSims](../sims/index.md) has more than 90 of them, including interactive posters. A poster is a
picture whose parts you can explore by pointing or clicking.

| Technology | Good for | Examples |
|---|---|---|
| **p5.js** (a JavaScript drawing library) | Labs and games with controls | [Easing Curve Race](../sims/easing-curve-race/index.md), [The Lip-Sync Detective](../sims/lip-sync-fault-finder/index.md), [Find the Pivot](../sims/svg-pivot-finder/index.md) |
| **Chart.js** | Charts of data | [What the Meta-Analyses Found](../sims/mascot-evidence-chart/index.md) |
| **Mermaid** | Flow diagrams | [From Raw to Ready](../sims/audio-prep-pipeline/index.md) |
| **vis-network** | Networks of connected items | [Learning Graph Viewer](../sims/graph-viewer/index.md) |

Below each MicroSim in a chapter is a collapsible section named after it. Open it to see the learning
objective and the **Bloom level**, which names the kind of thinking the activity asks for. It is useful for
lesson planning.

The MicroSims are marked **Built** (an orange dot in the navigation), which means they are implemented and
awaiting the author's review. Try each one before you use it in class.

!!! tip "Put a MicroSim on your own page"
    An **iframe** is a window that shows one web page inside another. You can add a MicroSim to a course site
    or a **learning management system** (LMS), such as Canvas, with this HTML. Replace the address with the
    one where your copy of the book is published, and `SIM-NAME` with the MicroSim's folder name.

    ```html
    <iframe src="https://YOUR-SITE/animating-mascots/sims/SIM-NAME/main.html"
        width="100%" height="600px" scrolling="no"></iframe>
    ```

Most MicroSims download their drawing library from the internet, so check your classroom connection first.

## Using the Quizzes

Each chapter has 10 multiple-choice questions, 200 in all. Learners choose an answer and then open
**Show Answer** for the explanation. The quizzes are not scored or recorded, so use them for self-checking
rather than for grades.

| Bloom level | What the learner does | Questions |
|---|---|---|
| Remember | Recalls facts and definitions | 46 |
| Understand | Explains an idea | 58 |
| Apply | Uses an idea to solve a problem | 53 |
| Analyze | Breaks a problem into parts | 33 |
| Evaluate | Judges against criteria | 5 |
| Create | Produces something new | 5 |

Few questions test evaluating or creating. Assess those with the "Take Two" tasks and the capstone.

Ways to use the quizzes:

- Before a chapter, to find out what learners already know
- As an exit ticket at the end of a class
- In pairs, where each learner argues for an answer before revealing it

The answers are public, so write your own questions for any graded test.

## The Capstone Project

Each learner brings one mascot to life and uses it both inside a textbook and in a promotional video:

1. A character with a moving mouth, blinking eyes, and at least four gestures
2. Three textbook clips of 10 seconds or less, with captions and playback controls, each with a short reason
   why it needs animation
3. One 30-second promotional video, in portrait and landscape
4. Scripts or an AI agent skill that rebuild everything from the source files
5. A short report on tool choices, licenses, file sizes, accessibility, and feedback from at least three
   viewers

The character must be under 200 KB compressed, and each clip must add less than 50 KB. The published page may
not call any paid or live service. The [course description](../course-description.md) lists alternative
capstones, and [Chapter 20](../chapters/20-automation-rights-capstone/index.md) walks through the project.

### Before Learners Use AI Tools

- **Cost.** Some speech and video services charge for each use. Set a budget, or use the open-source options.
- **Consent.** Learners must not clone a real person's voice without that person's permission.
  [Chapter 13](../chapters/13-a-voice-for-each-mascot/index.md) covers this.
- **Accounts and age.** Check each service's age rules and your institution's policy before requiring it.

## The Glossary, FAQ, and References

- The [glossary](../glossary.md) defines the book's terms. Use it to preview vocabulary before a chapter.
- The [FAQ](../faq.md) answers common questions. Its questions make good discussion starters.
- The [references](../references.md) collect further reading. **Link rot** is when a web address stops
  working because a page moved. If you find a broken link, try the
  [Wayback Machine](https://web.archive.org/) and report it.

The search box at the top of every page searches the whole book.

## The Learning Graph

A **learning graph** is a map showing which concepts must be understood before others. Its arrows never form
a loop. Explore it in the [Learning Graph Viewer](../sims/graph-viewer/index.md).

- **Check prerequisites** before teaching a concept.
- **Find gaps** by tracing a difficult concept back to what it depends on.
- **Compare coverage** with your own syllabus.
- **Challenge advanced learners** to look ahead along the graph.

## Slate, the Mascot

A **pedagogical agent** is a character that guides readers through a lesson. This book's agent is Slate, a
talking clapperboard. Slate appears in colored boxes called **admonitions**, and the color and pose signal
the job: welcome, thinking, tip, warning, encouragement, celebration, or general note.

Because mascots are this book's subject, Slate appears more often than a mascot would in another textbook.
You can turn that into a lesson: ask learners which appearances help and which they would remove.

## Feedback

**GitHub** is a website where software and content projects are developed. To report an error or suggest an
improvement, open the [project repository](https://github.com/dmccreary/animating-mascots), choose
**Issues**, and then **New issue**. Say which page has the problem, what you expected, and what you saw. A
free GitHub account is required. You can also use the [contact page](../contact.md).

## Understanding the License

A **Creative Commons license** states in advance what others may do with a work. This book uses
[CC BY-NC-SA 4.0](../license.md):

| Code | Meaning |
|---|---|
| **BY** | Give credit to the author, Dan McCreary |
| **NC** | No commercial use |
| **SA** | Share your changed versions under the same license |

For non-commercial use you **may** copy, share, print, translate, and adapt the book. You **must** give
credit, link to the license, and say what you changed. You **may not** sell it or present it as your own.
Third-party projects used in the book keep their own licenses. Ask the author about commercial use.

## Making Your Own Copy

Some terms first:

- A **repository** is the folder of files that makes up a project.
- A **fork** is your own copy of a repository on GitHub. A **clone** is a copy on your computer.
- **Markdown** is a simple way to format plain text. The book's pages are Markdown files in `docs/`.
- **Zensical** is the program that turns those files into a website.
- **mkdocs.yml** is the settings file for the site's title, navigation, and colors.

### Copy and Edit

Fork the repository on GitHub, or clone it:

```bash
git clone https://github.com/dmccreary/animating-mascots.git
```

In `mkdocs.yml` you can change:

- `site_name`, `site_description`, `site_author`, and `site_url`
- The `primary` and `accent` colors under `palette`, which are indigo and orange
- The `logo`, which is `docs/img/mascot/neutral.png`

### Preview

Install [Python](https://www.python.org/), and then install Zensical:

```bash
pip install zensical
```

From the project folder, start the preview server:

```bash
zensical serve
```

Open the address that the command prints. The page refreshes when you save a file.

### Publish

In your repository on GitHub, open **Settings**, then **Pages**, and set **Source** to **GitHub Actions**.
Push your changes to the `main` branch. The included workflow builds and publishes the site. In a fork, you
may first need to enable workflows on the **Actions** tab. A school or district can also host the built
`site/` folder on its own web server.

## Analytics and Student Privacy

**Web analytics** counts how a site is used, such as which pages are visited. This book's settings do not
have analytics turned on. To add Google Analytics to your own copy, create a property at
[analytics.google.com](https://analytics.google.com/) and add its **Measurement ID** under `extra` in
`mkdocs.yml`:

```yaml
extra:
  analytics:
    provider: google
    property: G-YOUR-MEASUREMENT-ID
```

**xAPI** (Experience API) is a standard for recording detailed learning actions, such as answering a
question. A **Learning Record Store** (LRS) is the database that keeps those records. This book does not send
xAPI records.

Before you collect any data about learners, check with your institution's privacy officer. Laws that may
apply include **FERPA** (United States student education records), **COPPA** (United States, children under
13), state privacy laws, and the **GDPR** (the European Union's data protection law). Third-party analytics
also has its own consent requirements.
