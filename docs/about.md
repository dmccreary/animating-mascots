---
title: "About This Book"
description: "Why this book asks for evidence before animating a mascot, what high-quality animation costs, who may benefit, and the people behind it."
---

# About This Book

!!! mascot-welcome "Show Me the Data"
    ![Slate waving with an open smile](img/mascot/welcome.png){ class="mascot-admonition-img" }
    I am a talking clapperboard, so you might expect me to say that every mascot should talk. I have read the research, and I can't. Let's look at the evidence first. Sound and picture, together!

This book teaches you how to make a textbook mascot speak, blink, gesture, and move its mouth with the words.
It also asks you to doubt whether you should. A talking character is fun to build, and fun is not evidence
that anyone learned more.

## Without This Book's Key Contributor

**This book would not be possible without the help of
[Yaniv Ben-Ami](https://www.linkedin.com/in/yaniv-ben-ami-9208b9184/).**

Yaniv built Bounce and Bailey the Beaver, two textbook mascots that talk in a web browser with no video file.
His [book-mascot-avatars](https://github.com/yaniv256/book-mascot-avatars) project is the working proof
behind the method taught here, and his guide,
[How Bounce and Bailey were made](https://github.com/yaniv256/book-mascot-avatars/blob/main/docs/HOW-THEY-WERE-MADE.md),
records the steps and the full prompts. He showed how one short AI-generated clip can supply a mascot's
voice, mouth shapes, and gestures. He also shared his work openly, so that you can study it, run it,
and improve on it. Thank you, Yaniv.

## Start With "Show Me the Data"

Before you animate anything, ask what the clip is for and what evidence says it will help.
Here is what the research we rely on reports. A value of *g* or *d* near 0.2 is usually called small,
and one near 0.5 medium.

| Claim you might hear | What the research found | How far to trust it for a talking mascot |
|---|---|---|
| "On-screen characters help students learn." | A small average benefit, *g* = 0.20, from 32 effect sizes and 2,104 participants[^castro] | It is an average. It does not say that *talking* or *moving* made the difference. |
| "Gestures help." | Gesturing agents improved near transfer, *g* = 0.39[^davis] | The best support for animation here, when the gesture points at something that matters. |
| "A voice beats text on the screen." | One meta-analysis found the reverse: agents using on-screen text helped more than agents using narration[^schroeder] | Do not assume that adding audio improves a lesson. |
| "A little fun can't hurt." | Interesting but irrelevant details lowered learning, *g* = −0.33[^sundar] | Idle bouncing and jokes beside a diagram are risks. |
| "Have the mascot read the page aloud." | For readers in general, speech added to the same text did no better than text alone[^adesope] | Say something new, or let the reader choose read-aloud. |

None of these studies tested the mascots in this book. We know of no study showing that precise lip-syncing,
by itself, improves learning. Treat the findings as a reason to try something carefully, and then
[test it with your own readers](chapters/19-testing-quality-and-learning/index.md). The full discussion is in
[Chapter 2](chapters/02-learning-research/index.md).

## What High-Quality Animation Costs

Good animation with natural audio and accurate lip-syncing costs more to make than a still picture.

- **AI tokens.** A token is the unit of text or image data that an AI model reads and writes, and many
  services charge by it. A high-quality clip takes many more of them than a still pose, because an AI
  assistant draws and redraws parts, looks at rendered frames, and fixes mouth shapes that land at the
  wrong moment. This book has not measured the total, so it quotes no number. Record your own usage on
  your first mascot.
- **Generation fees.** On December 23, 2026, one 10-second reference clip with sound from the Seedance
  video model cost about $2.21 at 480p or $4.73 at 720p through fal.ai. Prices change, so check before
  you run it.
- **Your time.** Someone has to watch each clip, listen to it, and reject the bad takes.
- **The reader's attention.** Every clip asks a student to stop and watch. Sound can also disturb the
  other people in a classroom.[^klatte]

The cost to the *reader's connection* can still be small. The browser downloads the drawing once, and each
new line adds a short voice recording and a list of times.

## Where the Cost May Be Worth It

Higher costs do not rule animation out. Some groups of students may gain more than the average suggests.

| Group | Why it may help | What the evidence does not show |
|---|---|---|
| Students with reading difficulties, including some with dyslexia | Read-aloud tools improved their reading comprehension, *d* = 0.35[^wood] | This supports the *audio*. It does not show that a moving mascot adds anything. |
| Students in kindergarten through grade 12 | Pedagogical agents helped them more than they helped college students[^schroeder] | The agents studied varied widely, and the finding is not about lip-syncing. |
| English language learners and people learning a new language | Hearing a term while seeing the mouth form it may help with pronunciation | This is a design hypothesis. Test it before you rely on it. |

For each of these groups, offer the sound as a choice, keep captions available, and make sure the page is
complete without it. Then measure whether the students you meant to help were helped.

As a working rule, use a **still mascot by default**. Spend the extra tokens on a short clip only when it
does a job the page cannot do as well without it: pointing at part of a diagram, demonstrating how a word
sounds, or supporting a reader who needs to listen. The
[Director's Decision Desk](sims/animate-or-not-desk/index.md) lets you practice that call.

## How to Use This Book

This book is for textbook authors, instructional designers, web developers, and students who can already
build a page with HTML, CSS, and JavaScript. It includes:

- **[20 chapters](chapters/index.md)**, from the first mascot pose to a finished talking character, each with
  a quiz and annotated references
- **More than 90 [MicroSims and interactive posters](sims/index.md)** to experiment with
- A **[learning graph](learning-graph/index.md)** of 396 concepts showing what depends on what
- A **[glossary](glossary.md)** and an **[FAQ](faq.md)**

Chapters introduce ideas in prerequisite order, so read them in sequence the first time.

## About the Author

![Portrait of Dan McCreary](img/dan-headshot-small.png){ width="150" align=right }

Dan McCreary is a semi-retired AI researcher, solution architect, and educator with more than three decades
of experience helping large organizations reason over very large datasets. At Optum he founded the
Generative AI Center of Excellence and led the team that built a large healthcare knowledge graph. He is the
co-author of *Making Sense of NoSQL* (Manning Publications) and was the founding chair of the NoSQL Now!
conference. He has mentored students as a STEM volunteer since 2014 and now builds open intelligent
textbooks. You can reach him through the [contact page](contact.md).

## How to Cite This Book

**APA (7th edition)**

McCreary, D. (2026). *Animating mascots*. https://github.com/dmccreary/animating-mascots

**BibTeX**

```bibtex
@book{mccreary2026animatingmascots,
  title  = {Animating Mascots},
  author = {McCreary, Dan},
  year   = {2026},
  url    = {https://github.com/dmccreary/animating-mascots},
  note   = {Interactive intelligent textbook}
}
```

If your school or district hosts its own copy, you may cite the address where you read it.

## License

This book is released under the
[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License](license.md).
You may share and adapt it for non-commercial purposes if you give credit and share your changes under the
same license. Third-party projects keep their own licenses: Yaniv's code is Apache-2.0, and the artwork in
that project is CC BY-NC-SA 4.0.

[^castro]: Castro-Alonso, J. C., Wong, R. M., Adesope, O. O., & Paas, F. (2021). Effectiveness of multimedia pedagogical agents predicted by diverse theories: A meta-analysis. *Educational Psychology Review, 33*, 989–1015. <https://doi.org/10.1007/s10648-020-09587-1>
[^davis]: Davis, R. O. (2018). The impact of pedagogical agent gesturing in multimedia learning environments: A meta-analysis. *Educational Research Review, 24*, 193–209. <https://doi.org/10.1016/j.edurev.2018.05.002>
[^schroeder]: Schroeder, N. L., Adesope, O. O., & Gilbert, R. B. (2013). How effective are pedagogical agents for learning? A meta-analytic review. *Journal of Educational Computing Research, 49*(1), 1–39. <https://doi.org/10.2190/EC.49.1.a>
[^sundar]: Sundararajan, N., & Adesope, O. (2020). Keep it coherent: A meta-analysis of the seductive details effect. *Educational Psychology Review, 32*, 707–734. <https://doi.org/10.1007/s10648-020-09522-4>
[^adesope]: Adesope, O. O., & Nesbit, J. C. (2012). Verbal redundancy in multimedia learning environments: A meta-analysis. *Journal of Educational Psychology, 104*(1), 250–263. <https://doi.org/10.1037/a0026147>
[^klatte]: Klatte, M., Bergström, K., & Lachmann, T. (2013). Does noise affect learning? A short review on noise effects on cognitive performance in children. *Frontiers in Psychology, 4*, 578. <https://doi.org/10.3389/fpsyg.2013.00578>
[^wood]: Wood, S. G., Moxley, J. H., Tighe, E. L., & Wagner, R. K. (2018). Does use of text-to-speech and related read-aloud tools improve reading comprehension for students with reading disabilities? A meta-analysis. *Journal of Learning Disabilities, 51*(1), 73–84. <https://doi.org/10.1177/0022219416688170>
