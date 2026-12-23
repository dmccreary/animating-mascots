# Content Generation Guide

Read this file **before** generating any student-facing content for
Animating Mascots — chapters, lesson plans, quizzes, FAQ entries, glossary prose,
or workshop material.

Instructor-facing content (teacher guides, instructor guides, answer keys)
is exempt from the tone and mascot guidance below.

## Tone: Fun and Funny

This is a book about making cartoon characters talk. It should be a pleasure to
read, and it should make readers laugh. Write like a friendly animator showing
a colleague how the trick works, not like a manual.

**Aim for a smile in every section.** Good sources of humor in this book:

- **Animation going wrong.** A waving arm that spins like a propeller. A
  beaver whose front teeth slide around like a loose drawer. A mouth that
  finishes its sentence half a second after the voice does.
- **Slate's own life.** Slate is a clapperboard learning to talk about talking.
  They take timing very seriously and treat every flop as "take two."
- **Playful examples.** Use lines like "Bouncing beavers blow big bubbles" to
  practice closed-lip mouth shapes instead of "Sample text 1."
- **Playful headings and captions,** as long as the reader can still tell what
  the section covers.

**Rules that keep it funny and useful:**

1. **The joke carries the lesson.** Build humor out of the concept being taught.
   A joke about an unrelated subject pulls attention away from the lesson, which
   is the *seductive details* problem this book teaches readers to avoid.
2. **Never joke at the reader's expense.** Laugh at the animation, the software,
   or Slate. Do not tease readers about mistakes or about what they do not know.
3. **Be clear first.** Definitions, steps, code, safety notes, costs, licenses,
   and accessibility requirements must be exact. Put the joke beside them, never
   inside them.
4. **Keep it classroom-friendly.** No sarcasm, insults, stereotypes,
   or jokes about anyone's voice, accent, speech, or disability. This matters
   more than usual in a book about mouths and voices.
5. **Do not repeat a joke** in a chapter, or lean on puns alone. Avoid jokes that
   depend on current events or on knowing one country's television.

| Instead of | Write |
|---|---|
| "Incorrect pivot placement results in unnatural rotation." | "Put the pivot in the middle of the arm and Slate stops waving and starts being a helicopter. Move it to the shoulder." |
| "Lip closure is required for bilabial consonants." | "Try saying *mop* without closing your lips. You can't, and neither can your mascot. *M*, *B*, and *P* always need a closed mouth." |

## Learning Mascot: Slate the Clapperboard

### This Book's Rules: Use Slate Generously

This is a book about animated mascots, so the mascot is part of the subject
and not only a guide to it. **Use as many Slate admonitions in a chapter as
the chapter needs.**

These rules are specific to this book. **Where they differ from the standard
placement rules further down, these win:**

- **No limit on the total.** Ignore the "one per two concepts" guideline and any
  advisory note about the count from the validator.
- **No limit on `mascot-thinking`, `mascot-tip`, `mascot-warning`,
  `mascot-encourage`, or `mascot-neutral`.** Ignore their "Per chapter" ranges.
  As a starting point, expect Slate in every major section.
- **Slate can also be the example.** Beyond the admonitions, use Slate in
  diagrams, MicroSims, worked examples, and captions: Slate's arm for pivots,
  Slate's mouth for mouth shapes, Slate's clapper for syncing sound to picture.
- **Slate can be funny in any pose.** Follow the tone rules above. The point of
  the pose still comes first: a warning must still give the fix.

These standard rules **still apply**, because the validator checks them or
because they keep Slate worth reading:

- Exactly one `mascot-welcome` to open a chapter, and at most one
  `mascot-celebration` to close it
- At least one paragraph of ordinary text between two mascot admonitions
- One to three sentences each (up to four for a welcome)
- Each one adds something: a hint, a warning, a question, or a joke that makes
  the idea stick
- The pose matches its job, and Slate introduces themselves only once, in
  Chapter 1

Use the still poses in admonitions. "Generously" applies to these still poses, not
to talking clips: the course description still limits those to one to three short
clips per chapter. Any animated Slate follows the playback rules in *MicroSims and
Interactive Posters* below.

### Mascot File Index

When you change any of these, update the others in the same turn.

| File | Purpose |
|------|---------|
| [`docs/img/mascot/character-sheet.md`](docs/img/mascot/character-sheet.md) | Slate's look, personality, and voice. The source of truth. |
| [`docs/img/mascot/image-prompts.md`](docs/img/mascot/image-prompts.md) | Prompts for redrawing each pose. |
| [`docs/img/mascot/index.md`](docs/img/mascot/index.md) | Public gallery of the poses. |
| [`docs/css/mascot.css`](docs/css/mascot.css) | Styles for the seven admonitions. |
| [`docs/learning-graph/mascot-test.md`](docs/learning-graph/mascot-test.md) | Shows all seven admonitions and checks the image borders and transparency. |
| [`media/mascots/slate/seedance-prompt.md`](media/mascots/slate/seedance-prompt.md) | Prompt for Slate's reference clip. |

| Admonition | Image in `docs/img/mascot/` |
|------------|-----------------------------|
| `mascot-welcome` | `welcome.png` |
| `mascot-thinking` | `thinking.png` |
| `mascot-tip` | `tip.png` |
| `mascot-warning` | `warning.png` |
| `mascot-encourage` | `encouraging.png` (the two names differ) |
| `mascot-celebration` | `celebration.png` |
| `mascot-neutral` | `neutral.png` |

### Character Overview

- **Name**: Slate
- **Species**: Clapperboard
- **Personality**: precise, upbeat, patient, considerate, and funny
- **Catchphrase**: "Sound and picture, together!"
- **Visual**: A square indigo board with a cream face, an orange-and-cream
  striped clapper stick hinged on the viewer's left, and orange shoes
- **Pronouns**: Always write "Slate" or *they/them*.

### Voice Characteristics

- Short, clear sentences with a crisp rhythm
- A few film words (*take*, *scene*, *cue*, *action*), explained when new
- Dry, good-natured humor, mostly about timing and about being a clapperboard
- Signature phrases: "Ready? And... action!", "Let's line it up.",
  "Take two! That's how it gets good."

### Standard Placement Rules

The block below is generated. Do not edit it, because the next update discards
changes. Put this book's exceptions in *This Book's Rules* above.

<!-- BEGIN mascot-placement-rules — generated by render-mascot-guide.py; do not edit by hand -->

The rules below govern **when** a learning mascot may appear, **how often**, and
**which pose** carries which pedagogical job. They apply to every piece of
student-facing generated content: chapters, lesson plans, quizzes, FAQs,
glossary pages, and the home page.

**Instructor-facing content is exempt.** Teacher guides, instructor guides, and
answer keys do not use mascot admonitions at all.

### Mascot Admonition Format

Always place the mascot image in the admonition **body**, never in the title
bar, and always use Markdown image syntax with `attr_list` — never a raw HTML
`<img>` tag:

    !!! mascot-welcome "Title Here"
        ![Slate waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
        Admonition text goes here after the image.

**Image paths — Markdown and raw HTML use different base directories.**

- **Markdown images** `![alt](path)` resolve relative to the **source `.md`
  file's directory**; the site generator rewrites them for the rendered URL.
  From `docs/chapters/01-intro/index.md` that is `../../img/mascot/`. From a
  non-index page such as `docs/learning-graph/mascot-test.md` it is
  `../img/mascot/`.
- **Raw HTML `<img src>`** depends on the generator, which is why it is not
  used. Zensical rewrites it like a Markdown path (relative to the source
  file). MkDocs passes it through verbatim (relative to the rendered URL).

Getting this wrong produces a page that displays correctly but emits a
"target is not found among documentation files" warning that fails
`zensical build --strict` (or `mkdocs build --strict`).

### Placement Rules

| Context | Admonition type | Per chapter |
|---------|-----------------|-------------|
| Chapter opening | `mascot-welcome` | Exactly 1 |
| Key concept or mental model | `mascot-thinking` | 1–4 |
| Heuristic or shortcut | `mascot-tip` | 0–3 |
| Common mistake or pitfall | `mascot-warning` | 0–3 |
| Known difficult passage | `mascot-encourage` | 0–2 |
| End-of-chapter closure | `mascot-celebration` | 0–1 |
| General aside or framing | `mascot-neutral` | 0–1 |

### Total Count Guideline (Informal)

There is no fixed per-chapter ceiling. Instead, scale the total roughly to the
number of concepts the chapter covers — about **one mascot admonition per two
concepts**:

| Concepts covered | Informal guideline |
|-------------------|--------------------|
| ~20 concepts (typical chapter) | ~9–10 total |
| ~30 concepts (a larger-than-recommended chapter) | ~14–15 total |

This is a starting point to reason from, not a target to fill or a hard cap to
enforce. Adjust it for:

- **Chapter length and density.** A short chapter with few genuine
  signal-worthy moments should sit well below its guideline; a long chapter
  with many distinct sections may legitimately reach or slightly exceed it.
- **Target reader age.** Younger audiences generally benefit from more
  frequent mascot interjections for pacing and encouragement; older or more
  advanced audiences usually prefer a sparer, less frequent presence. Shift
  toward the top of (or above) the guideline for younger readers and toward
  the bottom of (or below) the guideline for older ones.
- **The per-context ranges above**, which already bound how many admonitions
  of each individual pose are appropriate.

Every admonition still has to earn its place under Hard Limit 4 below — the
guideline describes a reasonable order of magnitude, it never overrides the
"never decorative" rule.

### Hard Limits

1. **Never place two mascot admonitions back-to-back.** At least one paragraph
   of ordinary prose must separate any two of them.
2. **At most one `mascot-welcome` and one `mascot-celebration` per chapter.**
3. **Body text is 1–3 sentences** (a `mascot-welcome` may run to 4). Longer
   than that and the admonition starts to read as the primary content, which
   defeats its purpose as an interjection.
4. **Never decorative.** Every mascot admonition must carry a message the
   reader gains something from. If the surrounding prose already says it, cut
   the admonition.

### Mascot Admonition Guidelines (Instructional Design Rules)

Each pose carries a distinct cognitive and pedagogical job. The pose is a
signal to the reader, not decoration — an agent that picks a pose by vibe
rather than by function destroys the wayfinding value of the whole system.
Agents generating these admonitions must follow the rules below.

#### 1. `mascot-welcome` (Motivational Hook / Advance Organizer)

- **Instructional purpose**: Addresses the "What's In It For Me?" (WIIFM)
  question and lowers learning anxiety before technical content begins. It is
  not there to teach the chapter — it is there to **sell** the chapter.
- **Rule**: Do not summarize technical concepts or explain mechanics. Tell the
  reader *why* they should care and *what they will be able to build* by the
  end.
- **Tone**: Warm, sincere, and a little fun. Use Animating talking mascots for intelligent textbooks-flavored
  metaphors. Include the signature catchphrase "Sound and picture, together!".
- **Length**: Strictly 2-4 sentences. *(Exception: Chapter 1, where
  Slate introduces themselves — see "Chapter 1 Self-Introduction"
  below.)*

#### 2. `mascot-thinking` (Cognitive Scaffolding / Mental Models)

- **Instructional purpose**: Marks a "eureka" moment, an abstraction, or a
  shift in mental model. Signals that the reader should pause and process the
  *why* behind the *how*.
- **Rule**: Never use this for a mere fact or a piece of syntax. Reserve it
  for underlying algorithms, core mechanics, or architectural patterns —
  the ideas a reader must restructure their thinking around.
- **Tone**: Insightful and reflective. Rhetorical questions and analogies work
  well ("Notice how…", "Think of it like…").

#### 3. `mascot-tip` (Just-in-Time Support / Heuristics)

- **Instructional purpose**: Delivers a heuristic, shortcut, or best practice
  that isn't strictly required but measurably reduces cognitive load. This is
  expert insight whispered to a novice.
- **Rule**: Must be immediately actionable — a concrete shortcut, a diagnostic
  question, a naming convention, a way to sanity-check an answer. If the
  reader cannot *do* something differently after reading it, it is not a tip.
- **Tone**: Conspiratorial and clever ("Here's a shortcut…", "Want to save
  yourself an hour?").

#### 4. `mascot-warning` (Anticipatory Guidance / Pitfall Prevention)

- **Instructional purpose**: Anticipatory guidance that heads off a known
  novice pitfall. It deliberately interrupts reading flow to prevent
  downstream frustration.
- **Rule**: State the pitfall, *why* it happens, and exactly how to avoid or
  recover from it. A warning without a remedy is just anxiety — always supply
  the fix.
- **Tone**: Alert but reassuring; never scolding or ominous ("Watch out
  for…", "A common trap here is…").

#### 5. `mascot-encourage` (Affective Support / Normalizing Struggle)

- **Instructional purpose**: Emotional support at a known point of high
  cognitive friction. Normalizes struggle and supports a growth mindset.
- **Rule**: Use ONLY when introducing a notoriously difficult topic — not as
  generic cheerleading. Validate that the difficulty is real, connect it to
  something the reader has already succeeded at, and suggest a concrete way
  forward (experiment, break it into steps, revisit a prerequisite).
- **Tone**: Empathetic and validating ("If this feels like a lot, that's
  normal — most people need two passes at it.").

#### 6. `mascot-celebration` (Formative Reinforcement / Closure)

- **Instructional purpose**: Positive reinforcement and closure at a genuine
  milestone. Satisfies the "Satisfaction" component of the ARCS motivation
  model, consolidating what was learned.
- **Rule**: Never just "Good job." Name the *specific* concept or skill the
  reader just mastered, so the achievement is concrete and reviewable.
- **Tone**: Joyful and proud ("You just built…", "That's this topic handled —
  and it's one of the harder ones.").

#### 7. `mascot-neutral` (General Aside / Framing)

- **Instructional purpose**: A general-purpose aside for content that carries
  no particular emotional charge — context, a historical note, a pointer to a
  related chapter.
- **Rule**: Use this when none of the six purposeful poses genuinely fits.
  Reaching for `mascot-neutral` more than once per chapter usually means the
  content did not need a mascot admonition at all — use plain prose or a
  standard admonition instead.
- **Tone**: Calm and matter-of-fact.

### Chapter 1 Self-Introduction (one time only)

The **first mascot admonition in Chapter 1** is not a normal welcome — it is a
**self-introduction** that orients the reader to the mascot's role for the rest
of the book. This sets reader expectations once, so every later chapter can use
the mascot without re-explaining what it is.

- Use the `mascot-welcome` type; it doubles as the chapter-opening welcome.
- Have Slate **state their name, species, and one personality
  detail** in a warm first-person voice, matching the voice this book defines.
- **Enumerate every pose-role** as a numbered list, in the order they typically
  appear during a chapter (welcome → think → tip → warn → encourage →
  celebrate). Each item is one short sentence describing *what the mascot does*
  in that pose, not what the pose looks like.
- **End with a contract sentence** — for example "If I'm not doing one of those
  six things, I'm not in the chapter." — so the reader understands the mascot
  is a *signal*, not decoration.
- Do not invent poses this book does not define.

Do this **only in Chapter 1, only on the mascot's very first appearance**, and
never again. Chapters 2+ open with a normal `mascot-welcome` that gets straight
into chapter-specific content.

### Do's and Don'ts

**Do:**

- Use Slate to introduce new topics warmly
- Include the catchphrase in welcome admonitions
- Keep dialogue brief (1-3 sentences, except the 2-4 sentence welcome)
- Match the pose to the *instructional purpose* above, not to the vibe
- Open each chapter with `mascot-welcome` and close it with
  `mascot-celebration`

**Don't:**

- Pad a chapter with mascot admonitions well past what its concept count and
  reader age justify — the total count guideline above is a ceiling to reason
  from, not a target to fill
- Put mascot admonitions back-to-back
- Use the mascot for purely decorative purposes
- Change Slate's personality or speech patterns
- Use more than one `mascot-welcome` or `mascot-celebration` per chapter
- Use gendered pronouns for the mascot — use the name or *they/them*

### Quality Assurance & Validation

Language models drift away from strict formatting constraints, so mascot
placement must be checked programmatically rather than by eye.

**Post-generation rule**: after writing or editing any chapter, run the
validator before reporting the work complete:

    python "$BK_HOME/skills/book-installer/scripts/validate-chapter-mascots.py" docs/chapters/NN-slug/index.md

It fails the chapter on: duplicate `mascot-welcome` or `mascot-celebration`,
back-to-back mascot admonitions, any admonition missing its
`mascot-admonition-img` image, and body text that is clearly too short or too
long for the 1-3 sentence rule. It also counts the concepts listed in the
chapter's own "Concepts Covered" table and, if the total mascot count is well
above the informal guideline for that many concepts, prints an advisory note —
this is informational only and does not fail the check, since the right count
also depends on factors like reader age.

If the validator reports failures, fix the chapter and re-run it until it
exits clean. Do not report completion on a chapter that still fails, and do
not relax a rule to make the check pass. An advisory note about the total
count is not a failure — use judgment about whether the chapter's count is
actually justified rather than mechanically trimming to hit a number.

<!-- END mascot-placement-rules -->

---

## Concept Depth & Word-Count Targets

Not every concept deserves equal space. A concept that many other concepts
depend on — directly or transitively — needs more careful explanation, since
a shaky foundation cascades into everything built on top of it, while a leaf
concept that nothing depends on can be treated more lightly.

**This is driven by each concept's Concept Impact Score (CIS)**, a
PageRank-style recursive importance measure computed by
`learning-graph-generator` (v1.06+) and written into `learning-graph.json` as
`node.cis`: `CIS(x) = 1 + sum(CIS(d) for d in direct dependents of x)`. CIS
is a strictly better importance signal than a plain dependents count because
it captures *transitive* impact — a concept with only one or two direct
dependents can still be highly foundational if those dependents themselves
have many dependents, which raw in-degree misses entirely.

`book-chapter-generator` (v1.0.0+) writes each concept's CIS into its
chapter's "Concepts Covered" table, and `chapter-content-generator` (v1.09+)
converts CIS into a per-concept word-count and required-element budget in its
**Elaboration Budget** step (Step 2.3b): CIS is normalized globally against
the book's maximum CIS into an Elaboration Score `E(c)`, then assigned a tier:

| Tier | `E(c)` range | Target words | Required elements |
|------|--------------|---------------|--------------------|
| A (full treatment) | `>= 0.5` | 500-750 | worked example + diagram/chart/table/MicroSim |
| B (standard) | `0.2 <= E(c) < 0.5` | 250-400 | worked example |
| C (brief) | `< 0.2` | 120-200 | clear definition; example optional |

A chapter's total word count is the **sum** of its concepts' individual
targets, not an independent flat number — a chapter with several Tier A
concepts will naturally run longer than one of mostly Tier C concepts, and
that variation is intentional, not something to normalize away.

For the exact normalization formula, tier cut-points, and worked table
format, see `skills/chapter-content-generator/SKILL.md`, Step 2.3b
("Compute the Elaboration Budget (CIS-Driven)") — that skill is the
canonical source; this section is a summary so writers know the *why*
without duplicating the math in two places that could drift out of sync.

## Anti-Padding & Writing Style Rules

Models inflate text to hit word-count targets, producing repetitive and
sometimes hallucinated content. All generating agents must follow these rules.

1. **Quality over quantity.** Per-concept Elaboration Budgets (see *Concept
   Depth & Word-Count Targets* above) are guidelines, not requirements. A
   dense, correct chapter beats a padded one at the target length. Never
   inflate length artificially — a Tier A concept should reach its target
   through a worked example or MicroSim walkthrough, never restated prose,
   and a Tier C concept should stop once it is correctly explained even if
   that's well under its target.
2. **Expand by showing, not telling.** If a chapter is genuinely thin, add a
   concrete worked example, another MicroSim, or more technical detail. Never
   expand by restating earlier paragraphs, summarizing what was just said, or
   adding generic filler. Jokes and Slate admonitions do not excuse padding.
3. **No formulaic templates.** Avoid boilerplate scaffolding like "Let's talk
   about X. The concept of X is fundamental…". Weave concepts into flowing
   narrative prose.
4. **Examples over prose.** When explaining abstract logic, prefer a short
   commented example or a MicroSim to a long descriptive passage.

## MicroSims and Interactive Posters

Readers cannot learn timing from a paragraph. Animation and sync ideas have to
be moved, scrubbed, and broken to make sense, so **use MicroSims and interactive
infographic posters generously in every chapter.**

- **How many**: there is no limit. As a starting point, plan at least one
  interactive element for each major section, and at least one MicroSim and one
  interactive poster in each chapter.
- **Default to interactive.** If an idea involves movement, timing, layers, or a
  comparison, build something the reader can control before you write a long
  explanation.
- **Each one teaches one idea.** State the question it answers, tell the reader
  what to try, and follow it with what they should have noticed. Interactive does
  not mean decorative.
- **Let readers break things.** The best sims in this book let the reader make the
  mistake: slide the voice late, move the pivot, or remove the blinks.

### Which One to Use

| Use | When the reader needs to | How it is built |
|---|---|---|
| **MicroSim** | Change something and watch the result | p5.js, or SVG and JavaScript when the lesson is about SVG |
| **Interactive infographic poster** | Explore the parts of a picture or process by hovering, clicking, and quizzing themselves | The infographic overlay in `microsim-generator`; labels live in `data.json`, never in the image |
| **Chart, graph, or flow diagram** | See data, connections, or a sequence | Chart.js, vis-network, or Mermaid |

A still image of a poster is not enough on its own. Posters must be interactive
and must work with touch and the keyboard as well as hover.

### Ideas for Animation and Sync

| Topic | MicroSim | Interactive poster |
|---|---|---|
| Mouth shapes | Type a word and step through its mouth shapes | The nine-shape mouth chart, with the sounds and sample words for each |
| Lip sync timing | Slide the mouth earlier or later than the voice until it looks wrong | A waveform with words, sounds, and mouth shapes lined up beneath it |
| Pivots and rigging | Drag the pivot and watch Slate's arm swing | Slate taken apart into labeled layers and pivot points |
| Easing | Race the same movement with different easing curves | A gallery of easing curves and what each one feels like |
| Gestures and speech | Move a gesture along the timeline to match a word | Slate's seven poses and the job each one does |
| Idle movement | Turn blinking and breathing on and off | What keeps a still character looking alive |
| The full workflow | Put the production steps in order | The path from one drawing to a talking mascot |

### Playback Rules

These apply to every sim, poster, and animated character:

- **Nothing plays by itself.** Motion and sound start only when the reader presses
  a control or has turned on auto-play in the book's preferences.
- Provide a clear way to pause or stop, and a mute control if there is sound.
- Respect `prefers-reduced-motion`.
- Include captions or a transcript for speech, and never make sound the only way
  to get the point.

### Building and Embedding

- Embed finished sims with an `<iframe>` pointing at the simulation's `main.html`,
  followed by a fullscreen button link.
- Follow the MicroSim rules in `AGENTS.md`: one folder per sim, a `nav:` entry, and
  a `status:` value. A new sim that is only a specification is `scaffold`, and only
  the author marks one `approved`.

## Markdown Formatting Rules

1. **List spacing.** EVERY Markdown list — bulleted or numbered — MUST have a
   blank line before it. Zensical will not render the list otherwise.
2. **Image paths.** Write every image path relative to the **source `.md`
   file's directory**, using Markdown image syntax `![alt](path)`. Avoid raw
   HTML `<img src>`: Zensical rewrites it like a Markdown path, but MkDocs
   leaves it relative to the rendered URL, so one raw tag cannot be right for
   both on a page that is not an `index.md`. A wrong path fails `zensical build
   --strict` with a warning about a missing target.
3. **Admonition bodies** are indented four spaces.
