---
title: "Lip Syncing"
description: "Connects phonemes to visemes and mouth shapes, then builds a mouth timeline that looks natural by blending shapes and following a few key rules."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 13:02:22"
version: 1.11
---

# Lip Syncing

## Summary

This chapter connects phonemes to visemes and mouth shapes, then builds a mouth timeline that looks natural by blending shapes and following a few key rules. It uses a nine-shape mouth chart, shows how to choose and trace a reference clip frame for each shape, explains why lips must close on certain sounds, and adapts the method for beaks and other unusual faces. After this chapter, students will be able to make a mascot's mouth match its speech and combine lip sync with emotion.

## Concepts Covered

This chapter covers the following 23 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Lip Sync | 168 |
| Visemes | 152 |
| Phoneme-to-Viseme Mapping | 69 |
| Mouth Shapes | 80 |
| Nine-Shape Mouth Chart | 68 |
| Mouth Frame Selection | 4 |
| Rest Mouth | 16 |
| Mouth Layers | 7 |
| Jaw Movement | 4 |
| Tongue and Teeth Layers | 1 |
| Mouth Shape Blending | 15 |
| Lip Closure Rule | 15 |
| Minimum Shape Duration | 15 |
| Mouth Lead Time | 15 |
| Silence Mouth Closing | 15 |
| Mouths for Unusual Faces | 1 |
| Mouth Overlay on Pictures | 1 |
| Viseme Speech Services | 1 |
| Rhubarb Lip Sync Tool | 1 |
| Mouth Timeline | 14 |
| Emotional Expression | 3 |
| Mascot Personality in Motion | 2 |
| Adobe Character Animator | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 3: Principles of Animation](../03-principles-of-animation/index.md)
- [Chapter 4: SVG Graphics for Characters](../04-svg-graphics-for-characters/index.md)
- [Chapter 5: Creating Character Art with AI](../05-character-art-with-ai/index.md)
- [Chapter 6: Tracing Pictures into Vector Paths](../06-tracing-pictures-to-paths/index.md)
- [Chapter 7: Rigging a Two-Dimensional Character](../07-rigging-a-character/index.md)
- [Chapter 8: Browser Animation with JavaScript](../08-browser-animation-javascript/index.md)
- [Chapter 9: Eyes, Hands, and Body Language](../09-eyes-hands-body-language/index.md)
- [Chapter 10: The Sounds of Speech](../10-sounds-of-speech/index.md)
- [Chapter 11: Digital Audio Basics](../11-digital-audio-basics/index.md)
- [Chapter 12: Generating Speech with AI](../12-generating-speech-with-ai/index.md)
- [Chapter 14: Timing Speech and Gestures](../14-timing-speech-and-gestures/index.md)

---

!!! mascot-welcome "Read My Lips"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Until now I have been a ventriloquist with nobody on my knee. The voice plays, the arms wave, and my mouth just sits there. In this chapter the mouth joins in, and it closes when it should. Sound and picture, together!

Everything meets here: the phonemes of [Chapter 10](../10-sounds-of-speech/index.md), the times of [Chapter 14](../14-timing-speech-and-gestures/index.md), the matched paths of [Chapter 7](../07-rigging-a-character/index.md), and the blending of [Chapter 8](../08-browser-animation-javascript/index.md). Together they turn a list of sounds into a mouth that seems to be making them.

## Matching a Mouth to a Voice

### Lip Sync

**Lip sync**, short for *lip synchronization*, is matching a character's mouth movements to the sounds of its speech. When it works, nobody notices. When it fails, nobody notices anything else.

The process is a chain with five links:

```text
recording → phoneme times → mouth shapes → mouth timeline → drawing on screen
 (Ch. 11)     (Ch. 14)       (mapping)      (cleaned up)     (blended)
```

A fault in any link looks like "bad lip sync," which is why the chain is worth remembering. If the times are wrong, no drawing will save you. If the drawings are wrong, perfect times only show them punctually.

There are three levels of quality to choose from:

| Level | Driven by | Looks like | Good for |
|---|---|---|---|
| Flap | Loudness | A sock puppet | Tiny or distant characters |
| Basic | Phonemes, 5 or 6 shapes | A simple TV cartoon | Most textbook mascots |
| Full | Phonemes, 9 shapes, blended | A careful cartoon | Close-ups and promos |

**Worked example: why the flap fails.** Slate says "Big bubbles move." A loudness-driven mouth opens for every loud moment. The vowels look about right. But *B*, *B*, *B*, and *M* all need closed lips, and an *M* is a voiced, fairly loud hum. So the flap leaves the mouth ajar on the *M*, and Slate appears to say "ig ubbles oove." The viewer hears one thing, sees another, and trusts neither.

**Worked example: how much is at stake?** In our measured clip of "Move the pivot to the shoulder," there are 20 phonemes in about 1.25 seconds, or 16 each second. Nobody watches 16 separate drawings a second. Viewers check a few landmarks: closed lips, teeth on the lip, round shapes, and wide vowels. Get those right and on time, and the rest can be approximate. This chapter is mostly about protecting the landmarks.

You do not need photographic realism. A cartoon mouth is a symbol of a mouth. Aim for a consistent, readable performance, and stop when readers listen to Slate and forget to look at how Slate is done.

### Visemes

A **viseme** is a mouth shape that stands for one or more phonemes that look alike. The word blends *visual* and *phoneme*. Phonemes are the units of what we hear, and visemes are the units of what we see.

There are fewer visemes than phonemes, because the mouth hides much of its work. Say *pat*, *bat*, and *mat* to a mirror with no voice. All three begin with the same closed lips. The differences, breath and buzz and nose, are invisible. This is a **many-to-one** relationship.

| What viewers see | Phonemes that share it |
|---|---|
| Lips pressed together | P, B, M |
| Upper teeth on lower lip | F, V |
| Lips pushed into a small circle | W, UW |
| Teeth nearly together | S, Z, T, D, N, and others |

How many visemes are there? It depends on who is counting. The number is a design choice, not a fact of nature. Microsoft's speech service uses 22. Animators often use nine. A tiny character may need only four.

**Worked example: count what matters.** The word *mumbles* has seven phonemes: `M AH1 M B AH0 L Z`. As visemes it is closed, open, closed (M and B share one closure), open, tongue up, teeth. Seven sounds become six shapes, and the most important ones are the two closures. Now take *kick*: `K IH1 K`. Both *K* sounds are made at the back of the mouth, so on the outside the word is one vowel. Three sounds become a single visible shape.

**Worked example: why the reverse is impossible.** Watch a silent mouth close, open, and end with the tongue behind the teeth. Was the word *pat*, *bad*, *man*, or *mad*? You cannot tell, because many sounds share each shape. This is why lip reading is so hard and depends heavily on context. It is also good news for you. If viewers cannot see the difference between *P* and *B*, you never have to draw it.

!!! mascot-thinking "Fewer Drawings, Better Acting"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    It feels as though more mouth shapes must mean better lip sync. But the eye checks for a few strong landmarks and forgives the rest. Nine shapes that arrive on time beat thirty that arrive in a crowd.

## The Animators' Mouth Chart

### Mouth Shapes

A **mouth shape** is an actual drawing for a viseme, in your character's style. The viseme is the idea, "lips closed." The mouth shape is Slate's navy curve, pressed flat.

For the shapes to blend, they must be [matching paths](../07-rigging-a-character/index.md): the same commands and the same number of points in the same order. Draw one mouth and *edit* it into the others. Never draw nine separate mouths.

A practical way to guarantee a match is to describe every mouth with the same few numbers and let code draw the path. This book's lip-sync tool for drawn mascots does this with nine numbers. Here are four of them for five shapes, in units where the resting smile is 40 wide on each side:

| Shape | Half-width | Upper lip | Lower lip | Roundness |
|---|---|---|---|---|
| Closed | 36 | 18 | 18 | 0 |
| Teeth | 40 | 11 | 34 | 0.15 |
| Open | 40 | 8 | 42 | 0.25 |
| Wide open | 39 | 3 | 53 | 0.4 |
| Puckered | 15 | 5 | 36 | 1 |

Lip positions are distances down from the corners of the smile.

**Worked example.** To move halfway from *closed* to *wide open*, average each number: width 37.5, upper lip 10.5, lower lip 35.5, roundness 0.2. The result is a sensible half-open mouth, and no one had to draw it. The gap between the lips has gone from 0 to 25, halfway to 50. In the closed shape both lips are at 18, so the gap is *exactly* zero. If your closed mouth has a gap of even one unit, viewers will see a bright sliver and read it as open.

### Nine-Shape Mouth Chart

The **nine-shape mouth chart** is a standard set used by many two-dimensional animators, labeled A to H plus X. According to the [Rhubarb Lip Sync](https://github.com/DanielSWolf/rhubarb-lip-sync#mouth-shapes) documentation, the six basic shapes, A to F, were developed at the Hanna-Barbera studios. G, H, and X are optional extras.

| Shape | Mouth | Main sounds | Try saying |
|---|---|---|---|
| **A** | Closed, lips pressed | M, B, P | **m**ap |
| **B** | Slightly open, teeth together | S, T, K, and most consonants; EE | s**ee** |
| **C** | Open | EH, AE | b**e**d, c**a**t |
| **D** | Wide open | AA | f**a**ther |
| **E** | Slightly rounded | AO, ER | **o**ff, b**ir**d |
| **F** | Puckered | UW, W | f**oo**d, **w**e |
| **G** | Upper teeth on lower lip | F, V | **f**an |
| **H** | Open, tongue raised | L | **l**ook |
| **X** | Closed and relaxed | Silence | (nothing at all) |

The letters are only labels. *A* has nothing to do with the letter A, which is unfortunate, and everyone gets caught by it once.

**Worked example: perform the chart.** Say "Bob loves movies" slowly in a mirror. You should see A-D-A for *Bob*, H-C-G-B for *loves*, and A-F-G-B-B for *movies*. Eight of the sounds in that short line are landmarks that must be visible: three from *Bob*'s and *movies*'s closed lips, two from the *V* sounds, one pucker, one raised tongue, and one wide vowel. It is an excellent test line, and you will not find a cheaper one.

If you draw only six shapes, use B in place of G, C in place of H, and A in place of X. The voice will still be readable. Add G first when you have time, because teeth on the lip is the most noticeable of the three.

#### Diagram: The Nine Faces of Slate

<iframe src="../../sims/nine-shape-mouth-chart/main.html" width="100%" height="574px" scrolling="no" title="Interactive MicroSim: The Nine Faces of Slate"></iframe>

[Run The Nine Faces of Slate Fullscreen](../../sims/nine-shape-mouth-chart/main.html){ .md-button }

<details markdown="1">
<summary>The Nine Faces of Slate</summary>
Type: infographic
**sim-id:** nine-shape-mouth-chart<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Remember<br/>
**Bloom Verb:** identify<br/>

**Learning Objective:** The learner will identify the chart letter for each of nine mouth shapes from the drawing alone.

**Prerequisites:** viseme, mouth shape, nine-shape mouth chart (defined above).

**Evidence of Mastery:** In quiz mode the learner names the letter for each unlabeled mouth. Mastery is 8 of 9 on the first attempt.

**Misconceptions:** (1) Chart letters match alphabet letters. (2) A and X are the same. (3) F is for the sound F.

**Instructional Rationale:** Recall practice after exploration makes the chart usable without looking it up.

**Content:** Nine drawings of Slate's mouth. Exploring one shows its letter, description, sounds, and sample words. All nine use matched paths.

| Letter | Mouth | Sounds | Words | Quiz feedback |
|---|---|---|---|---|
| A | Closed, pressed | M, B, P | map, big, pop | Pressed lips: M, B, P. |
| B | Slightly open, teeth together | S, T, K, EE | see, tea | Teeth nearly together. |
| C | Open | EH, AE | bed, cat | A medium opening. |
| D | Wide open | AA | father | The jaw is at its lowest. |
| E | Slightly rounded | AO, ER | off, bird | Rounded, but not a pucker. |
| F | Puckered | UW, W | food, we | F is the pucker, not the sound F. |
| G | Teeth on lower lip | F, V | fan, van | This is the shape for the sound F. |
| H | Open, tongue raised | L | look | The tongue tip is up. |
| X | Closed, relaxed | silence | (none) | Like A without the pressure. |

**Provenance:** Shapes and sounds from the Rhubarb Lip Sync documentation, as summarized in this chapter.

**Rules:** Quiz order is shuffled. One attempt each is scored, then the shape may be reviewed.

**Learner Activity:** 1. Explore the nine shapes. 2. Say each sample word in a mirror. 3. Take the quiz. 4. Review the misses.

**Feedback:** Quiz feedback as listed. Score out of 9.

**Starting State:** Nine labeled mouths. The question on screen is "Which mouth goes with which sound?"

**Chapter Anchors:** Six basic shapes, A to F, and three optional ones, G, H, and X.
</details>

### Phoneme-to-Viseme Mapping

**Phoneme-to-viseme mapping** is the table that says which mouth shape to use for each phoneme. In code it is a small object. Everything not listed falls to B, since most remaining consonants are made with the teeth close together:

```javascript
const SHAPE = {
  M: 'A', B: 'A', P: 'A',   F: 'G', V: 'G',   L: 'H',   W: 'F', UW: 'F',
  AO: 'E', OW: 'E', ER: 'E', UH: 'E', R: 'E', SH: 'E', CH: 'E', JH: 'E', ZH: 'E',
  AA: 'D', AY: 'D', AW: 'D',   AE: 'C', AH: 'C', EH: 'C', EY: 'C', IH: 'C',
};

const shapeFor = p => SHAPE[p.replace(/\d$/, '')] ?? 'B';
```

The `replace` removes a stress digit, so `AH0` and `AH1` are both found as `AH`. The `??` supplies B when there is no entry.

**Worked example.** *Slate* is `S L EY1 T`. The lookup gives B, H, C, B. *Move* is `M UW1 V`, giving A, F, G: three landmarks in one small word.

Good mappings differ. Rhubarb puts OW (*go*) on F, and this table puts it on E. Both are reasonable, because the sound glides from one to the other. A more careful version gives [diphthongs](../10-sounds-of-speech/index.md) two shapes: OW becomes E then F, and AY becomes D then B, switching a little past the middle. HH has no mouth of its own, so it should borrow the shape of the vowel that follows. Start simple, watch the result, and refine only what looks wrong.

#### Diagram: Say It in Shapes

<iframe src="../../sims/word-to-mouth-stepper/main.html" width="100%" height="802px" scrolling="no" title="Interactive MicroSim: Say It in Shapes"></iframe>

[Run Say It in Shapes Fullscreen](../../sims/word-to-mouth-stepper/main.html){ .md-button }

<details markdown="1">
<summary>Say It in Shapes</summary>
Type: microsim
**sim-id:** word-to-mouth-stepper<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** use<br/>

**Learning Objective:** The learner will use the phoneme-to-viseme table to choose the mouth shape for each sound in five words.

**Prerequisites:** ARPAbet, viseme, nine-shape chart, phoneme-to-viseme mapping (defined above and in Chapter 10).

**Evidence of Mastery:** The learner chooses a shape for each phoneme before Slate's mouth shows it. A word is correct when every shape matches. Mastery is 4 of 5 words.

**Misconceptions:** (1) Shapes follow spelling. (2) Every consonant has its own shape. (3) P and B need different drawings.

**Instructional Rationale:** Applying the table sound by sound, and then watching the word performed, connects data to a face.

**Content:** 

| Word | Phonemes | Shapes | Point to notice (feedback) |
|---|---|---|---|
| map | M AE1 P | A C A | Two closures around one open vowel. |
| slate | S L EY1 T | B H C B | The final e is silent. |
| move | M UW1 V | A F G | Every sound is a landmark. |
| father | F AA1 DH ER0 | G D B E | The th uses teeth, and D is the widest shape. |
| bubbles | B AH1 B AH0 L Z | A C A C H B | Two closures; the final s sounds like z. |

**Provenance:** Pronunciations from the CMU Pronouncing Dictionary. Shapes follow the chapter's SHAPE table.

**Rules:** Stress digits are ignored for shape. A phoneme with no entry uses B. The learner may open the table at any time.

**Learner Activity:** 1. Read the phonemes. 2. Choose a shape for each. 3. Check. 4. Step through the word, or play it at a slow or normal pace.

**Feedback:** Two attempts per word. Wrong shapes are marked. The first miss shows the row the learner chose, and the second shows the right row. Score out of 5 on the first attempt.

**Starting State:** "map" with three empty slots. The question on screen is "What should my mouth do for each sound?"

**Chapter Anchors:** slate is B H C B; move is A F G.
</details>

### Mouth Frame Selection

**Mouth frame selection** is choosing the frame of the [reference clip](../05-character-art-with-ai/index.md) to trace for each shape. Find every moment where the character makes the sound, lay those frames side by side, and pick the clearest. The middle of the sound is not always the best. For Bounce, a person chose frame 31 for *M*, 147 for *EE*, 36 for *AA*, and 140 for *F* and *V*. Trace each by editing the master mouth path until it matches, using the [camera lucida](../06-tracing-pictures-to-paths/index.md) view.

### Rest Mouth

The **rest mouth**, shape X, is what the character shows when it is silent. It is the face the reader sees most, including before Play is ever pressed. So it carries the personality: Slate's is a small friendly smile.

X and A are both closed and should not be identical. A has pressed lips and looks like effort. X is relaxed.

**Worked example.** Slate says "Stop." and finishes. With A as the last shape, Slate seems to be holding back another word. With X, Slate has clearly finished. Draw X first, since it is also the start and end of every clip. If X differs from the mouth painted in the still picture, there will be a visible twitch at the moment the reader presses Play.

#### Diagram: How Late Is Too Late?

<iframe src="../../sims/lip-sync-listener-test/main.html" width="100%" height="698px" scrolling="no" title="Interactive MicroSim: How Late Is Too Late?"></iframe>

[Run How Late Is Too Late? Fullscreen](../../sims/lip-sync-listener-test/main.html){ .md-button }

<details markdown="1">
<summary>How Late Is Too Late?</summary>
Type: microsim
**sim-id:** lip-sync-listener-test<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>

**Learning Objective:** The learner will judge whether a mouth is early, in sync, or late at seven hidden offsets, and compare their own limits with the chapter's advice.

**Prerequisites:** lip sync, viseme, mouth shapes (defined above).

**Evidence of Mastery:** For each hidden offset the learner chooses Early, In sync, or Late. Offsets of 120 ms or more have correct answers. Mastery is at least three of the four large offsets correct.

**Misconceptions:** (1) Early and late errors are equally noticeable. (2) Exact zero always looks best.

**Instructional Rationale:** Judging blind trials gives the learner evidence from their own eyes and not only a rule.

**Content:** One recorded line, "Big bubbles move very fast.", performed by Slate's mouth with captions. A visual version replaces the voice with a pulsing waveform for learners who are not using sound.

| Trial offset (ms, positive = mouth late) | Judged against | Shown afterward |
|---|---|---|
| -240 | Early | The mouth leads by a quarter of a second. |
| -120 | Early | Noticeable to many people. |
| -60 | your own opinion | Within the lead the example mascots use. |
| 0 | your own opinion | Exactly together. |
| 60 | your own opinion | Slightly late. |
| 120 | Late | The voice speaks before the lips. |
| 240 | Late | Badly dubbed. |

**Provenance:** The clip was made with Kokoro voice am_puck. Offsets are chosen for this sim. The sim says that perception varies between people and devices.

**Rules:** Trials are shuffled. After the trials, a free slider: min -300, max 300, step 20, default 0, unit ms.

**Learner Activity:** 1. Press Play for a trial. 2. Judge it. 3. After seven, see a chart of the answers. 4. Explore with the slider.

**Feedback:** One replay per trial. Answers are revealed only at the end. Large offsets are scored out of 4; the rest are shown as "your range".

**Starting State:** Trial 1, silent and still until Play. The question on screen is "Does the voice belong to the mouth?"

**Chapter Anchors:** The example mascots lead by 45 to 80 ms.
</details>

## Building the Mouth

### Mouth Layers

**Mouth layers** are the separate drawings stacked inside one mouth, so that each can move alone. From back to front:

1. The dark inside of the mouth
2. The tongue
3. The lower and upper teeth
4. The lip outline

Everything between the first and last is [clipped](../04-svg-graphics-for-characters/index.md) by the lip shape. The teeth then disappear behind the lips by themselves when the mouth closes, and you never have to hide them.

**Worked example.** Slate's mouth goes from D to A. The lip path narrows to a line, and the clip path, which uses the same `d` value, narrows with it. Teeth, tongue, and dark fill all vanish at the instant the lips meet. Without the clip, a white bar of teeth floats across a closed mouth, and Slate appears to be eating a piano.

### Jaw Movement

**Jaw movement** lowers the bottom of the face as the mouth opens. On a human face the chin drops. Slate's face is a solid board, so the lower lip simply travels further. On a muzzle or a beak, move the lower jaw as a part of its own, with a pivot near the ear or cheek. Keep it small, a few degrees, and let the jaw follow *vowels*. It should hardly move for *S* or *T*.

### Tongue and Teeth Layers

The **tongue layer** shows in H for *L*, and as a hint at the bottom of C and D. The **teeth layers** show in B and G. In G, the upper teeth must touch the lower lip, so check that no dark gap shows between them. Fix the upper teeth to the *face*, not to the moving lip. Upper teeth are attached to the skull, and teeth that travel up and down with the lip are the loose drawer you were warned about.

### Mouth Shape Blending

**Mouth shape blending** moves smoothly from one shape to the next instead of switching. It is the drawing form of [coarticulation](../10-sounds-of-speech/index.md). Hold each shape, then travel to the next one during a short window just before it is due, about 75 ms.

The function below finds where the mouth is at time `t`. It returns the two shapes to mix and a progress `p` from 0 to 1. When the mouth is closed, it guarantees at least 35 ms of complete closure before moving on:

```javascript
function mouthAt(keys, t, move = 75) {
  const i = keys.findLastIndex(k => k.at <= t);
  const now = keys[i], next = keys[i + 1];
  if (!next) return { from: now.shape, to: now.shape, p: 0 };
  const gap = next.at - now.at;
  const span = Math.max(1, Math.min(move, now.shape === 'A' ? gap - 35 : gap * 0.7));
  const p = Math.max(0, (t - (next.at - span)) / span);
  return { from: now.shape, to: next.shape, p };
}
```

Each key has a time `at`, in milliseconds, by which its shape must have arrived. **Worked example.** The keys are A at 163 and F at 263. The gap is 100, so the span is \(\min(75, 100 - 35) = 65\), and travel starts at 198. At 180 ms, `p` is 0 and the lips are fully closed. At 230 ms, \(p = 32/65 \approx 0.49\), and the mouth is halfway to the pucker. Pass the result to the `morph` function from [Chapter 8](../08-browser-animation-javascript/index.md).

Never average three or more shapes at once. The result is a permanent soft oval that says everything and means nothing.

## The Rules That Make It Believable

### Lip Closure Rule

The **lip closure rule** says that lips must be *completely* closed for every *M*, *B*, and *P*, for at least one displayed frame, no matter how short the sound is. Nothing may override it: not smoothing, not a gesture, not a loud vowel next door.

Closures are the landmarks viewers check, and they are also the shortest sounds. In our measured clip, the *B* in *Big* lasts 25 ms. At 30 frames a second, a frame is 33 ms, so a mouth that obeys the raw timing can miss the *B* completely.

**Worked example.** Test line: "Big bubbles move very fast." It needs four closures: *Big*, two in *bubbles*, and *move*. Step through the animation frame by frame and count the frames where the lip gap is exactly zero. Four groups means a pass. Three means that one was smoothed away, and the likely victim is the second *b* in *bubbles*, squeezed between two vowels.

!!! mascot-warning "Almost Closed Is Open"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A lip gap of two pixels during an *M* reads as a mistake, though nobody can say exactly what is wrong. Blending is the usual culprit, because it eats the short closed moment from both sides. Hold the closed shape for at least one whole frame, then blend.

### Minimum Shape Duration

**Minimum shape duration** is the shortest time a shape may stay on screen. Anything shorter flickers. This book uses 70 ms, about two frames at 30 frames a second.

When a sound is too short, something must give. A simple ranking decides. Lip shapes (A, F, G) win over vowels (C, D, E, H), and vowels win over teeth (B).

**Worked example.** In *pivot*, the vowel IH starts at 623 ms and the *V* at 673, only 50 ms later. Both cannot be shown for 70 ms. G, teeth on the lip, outranks C, so G takes the whole space. Nobody misses the vowel, because the ear supplies it. If you dropped the *V* instead, "pivot" would look like "pih-ut."

### Mouth Lead Time

**Mouth lead time** is how far the mouth's movement runs ahead of the sound. Your lips really do close before an *M* begins, since you cannot make the sound until they have. A small lead also matches everyday experience: across a room, light arrives before sound. A mouth that is *late* looks wrong much sooner than one that is equally early.

Bounce, Bailey, and Volt lead by 45 to 80 ms. A good default is 60.

**Worked example.** *Pivot*'s *V* begins at 673 ms. With a lead of 60, the teeth reach the lip at \(673 - 60 = 613\) ms. Set the lead to 0 and watch, then 60, then 200. At 200, Slate appears to know what they are about to say, which is impressive but unsettling. Apply the lead only to the mouth, and never shift the audio to fake it.

### Silence Mouth Closing

**Silence mouth closing** returns the mouth to X during real pauses. Tiny gaps between words are not pauses, and closing for each one makes the mouth chatter. Use two thresholds: ignore gaps under about 120 ms, and close for silences of 180 ms or more. In between, hold the last shape.

**Worked example.** In "Now, press play," the comma gives 300 ms of silence. The mouth should relax to X soon after *Now* and open again just before *press*. In "press play" the gap is 50 ms, so the mouth goes straight from one word to the next.

Trust the *sound* for the final closing. In our clip the last phoneme supposedly ends at 1,775 ms, but the voice is silent by 1,490. Close at 1,490, or Slate will stand there with an open mouth for over a quarter of a second, as if about to add something.

### Mouth Timeline

A **mouth timeline** is the finished list of shapes and arrival times. It is made once, when the clip is built, and the player only reads it. This function applies all of the rules above. `phonemes` is a flat list from the [clip file](../14-timing-speech-and-gestures/index.md), and `endMs` is when the voice really stops:

```javascript
const rank = s => ('AFG'.includes(s) ? 2 : s === 'B' ? 0 : 1);

function mouthTimeline(phonemes, endMs, { lead = 60, min = 70, pause = 180 } = {}) {
  const keys = [{ at: 0, shape: 'X' }];
  let spokenUntil = null;
  for (const { p, startMs, endMs: stop } of phonemes) {
    if (spokenUntil !== null && startMs - spokenUntil >= pause)
      keys.push({ at: spokenUntil, shape: 'X' });              // a real pause
    spokenUntil = stop;

    const shape = shapeFor(p);
    const last = keys.at(-1);
    if (shape === last.shape) continue;                        // already there
    let at = Math.max(0, startMs - lead);
    if (at - last.at < min && last.shape !== 'X') {            // too soon after the last one
      if (rank(shape) > rank(last.shape) && keys.at(-2).shape !== shape) {
        last.shape = shape;                                    // the stronger shape takes over
        continue;
      }
      if (rank(shape) < 2 && last.at + min >= stop) continue;  // its moment has passed
      at = last.at + min;                                      // wait for the last one to be seen
    }
    keys.push({ at, shape });
  }
  keys.push({ at: endMs, shape: 'X' });
  return keys;
}
```

**Worked example.** Run it on "Move the pivot to the shoulder," with 48 ms added to Kokoro's times. The first two words and *pivot* come out like this:

| Arrives (ms) | Shape | Because of |
|---|---|---|
| 0 | X | Silence before speech |
| 163 | A | M |
| 263 | F | UW |
| 333 | G | V |
| 403 | A | P, which replaced *the* |
| 563 | G | V, which replaced IH |
| 663 | C | AH |
| 733 | B | T |

Twenty phonemes become 14 keys plus the opening and closing X, and no key is closer than 70 ms to the next. One detail protects the lip closure rule: a stronger shape does not take over when the shape before it is the same. Without that check, the two *b* sounds in *bubbles* would merge into one long closure, and the test line would show three closures instead of four. Look at 403. The *P* starts at 523, so the lips arrive 120 ms early, because *the* was too short to show. That is a little eager. If it bothers you in playback, nudge that one key later by hand. Tools produce a good draft, and a person finishes it.

#### Diagram: The Mouth Mechanic

<iframe src="../../sims/mouth-timeline-repair/main.html" width="100%" height="904px" scrolling="no" title="Interactive MicroSim: The Mouth Mechanic"></iframe>

[Run The Mouth Mechanic Fullscreen](../../sims/mouth-timeline-repair/main.html){ .md-button }

<details markdown="1">
<summary>The Mouth Mechanic</summary>
Type: microsim
**sim-id:** mouth-timeline-repair<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>

**Learning Objective:** The learner will distinguish which lip-sync rule is broken in each of six mouth timelines.

**Prerequisites:** lip closure rule, minimum shape duration, mouth lead time, silence mouth closing, viseme mapping, rest mouth (defined above).

**Evidence of Mastery:** The learner names the broken rule before it is repaired. Mastery is 5 of 6.

**Misconceptions:** (1) Every fault is a timing offset. (2) More keys give a better result.

**Instructional Rationale:** Telling similar-looking faults apart is what lets an animator fix the right thing.

**Content:** Each case shows phonemes above and mouth keys below, for part of the line "Now, move the big map."

| Case | What the timeline does | Broken rule | Repair (feedback) |
|---|---|---|---|
| 1 | The M of "map" shows C | Lip closure | Use A for every M, B, and P. |
| 2 | Three keys fall within 60 ms | Minimum duration | Keep the lip shape and drop the weaker ones. |
| 3 | Every key arrives 150 ms after its sound | Lead time | Shift all the keys earlier, to a 60 ms lead. |
| 4 | O stays open through 300 ms of silence after "Now" | Silence closing | Add X at the pause. |
| 5 | The V of "move" shows A | Wrong mapping | V uses G, teeth on the lip. |
| 6 | The clip ends on D and stays there | Silence closing | End on X when the voice stops. |

**Provenance:** Timelines are synthetic, built from the chapter's rules, and labeled so.

**Rules:** Thresholds: lead 60 ms, minimum 70 ms, pause >= 180 ms. Each case breaks one rule. In case 4, "O" means the open vowel shape of "Now", which is D. An open mouth on M, B, or P counts as lip closure; wrong mapping covers every other sound. Case 6 uses "Now." as a clip of its own.

**Learner Activity:** 1. Play or step through a case. 2. Name the broken rule. 3. Watch the repaired version beside it. 4. Continue.

**Feedback:** Two attempts per case. The Repair column follows. Score out of 6 on the first attempt.

**Starting State:** Case 1, paused. The question on screen is "What is wrong with this mouth?"

**Chapter Anchors:** Lead 60 ms; minimum 70 ms; close for silences of 180 ms or more.
</details>

!!! mascot-encourage "It Will Look Strange Before It Looks Right"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Everyone's first talking mouth is slightly alarming. Watch it at normal speed first, then find the one moment that bothers you most and fix only that. Three or four rounds usually turn "alarming" into "oh, they're talking."

## Unusual Mouths and Ready-Made Tools

### Mouths for Unusual Faces

**Mouths for unusual faces** keep the *landmarks* and change the anatomy. A beak has no lips, so "closed" means the two halves meet, and "puckered" can be a narrow opening. A robot can show A as a flat line of lights and D as a tall bar. A beaver's front teeth stay visible in every shape, so G is shown by lifting the lower lip to meet them. For each of the nine shapes ask, "What would a viewer of this face accept as that sound?" Then draw the closures first.

### Mouth Overlay on Pictures

A **mouth overlay on a picture** is the Level 2 method: a drawn mouth on top of a painted character. Cover the painted mouth with a patch of matching face, then draw the moving one in the same position and at the same angle. Volt the Robot's promo works this way. A script finds the dark smile in each pose, measures its width and tilt, and fills it from the surrounding colors. That script expects a dark smile on a pale face. A beak or a muzzle needs its position marked by hand.

### Viseme Speech Services

**Viseme speech services** return mouth shapes along with the voice. [Azure AI Speech](https://learn.microsoft.com/azure/ai-services/speech-service/how-to-speech-synthesis-viseme) reports 22 numbered visemes, where 0 is silence, 21 is *P*, *B*, *M*, and 18 is *F*, *V*. [Amazon Polly](https://docs.aws.amazon.com/polly/latest/dg/speechmarks.html) returns viseme "speech marks" with its neural, long-form, and standard voices. You write a small table from their numbers to your nine letters, and then apply the same rules. They time only their *own* voices, so they cannot help with a cloned one.

### Rhubarb Lip Sync Tool

[Rhubarb Lip Sync](https://github.com/DanielSWolf/rhubarb-lip-sync) is a free, MIT-licensed program that goes straight from a recording to timed A-to-X shapes. It reads WAV or Ogg Vorbis files. Giving it the script with `-d` improves the result:

```bash
rhubarb -f json -d script.txt -o mouth.json clip.wav
```

It is a quick route to a good mouth, with no aligner to set up. For languages other than English, add `-r phonetic`, which its authors describe as less precise. It gives no word times, so you will still need an aligner if words trigger gestures.

### Adobe Character Animator

**Adobe Character Animator** is a commercial program that animates a layered puppet from a microphone and webcam, live, including lip sync. It is fast and enjoyable for promos and presentations. Its output is video, or a performance inside Adobe's tools, and not a small rig for a web page, so it does not suit clips inside a book.

## Acting, Not Just Talking

### Emotional Expression

**Emotional expression** layers a feeling over the speech. Keep the two apart. The *viseme* decides how open and how round the mouth is. The *emotion* adjusts the corners and the eyes. Raise the corners for a happy line, lower them slightly for concern, and add brows and lids from [Chapter 9](../09-eyes-hands-body-language/index.md). Apply the corner change to every shape except A, which must stay closed. "The arm fell off" delivered with a broad grin is a different story from the same words with raised inner brows.

### Mascot Personality in Motion

**Mascot personality in motion** is the set of habits that makes one character move differently from another with the same rig and the same line.

| | Slate | Mossy the tortoise |
|---|---|---|
| Mouth opening | Crisp, medium | Small, slow |
| Gestures | Exact, one per line | Rare and unhurried |
| Blinks | Quick | Long |
| Signature | A clapper snap on the last word | A slow nod after it |

Store these as numbers in the rig file: an openness factor, a gesture speed, and a blink range. The [character sheet](../05-character-art-with-ai/index.md) says who they are. These numbers say how they behave.

!!! mascot-tip "Record Yourself, Then Steal From Yourself"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Film your own face saying the line, once, in the mood you want. Notice where your eyebrows move and which word you lean on. Copy two of those choices and ignore the rest. It is the cheapest acting coach in the business.

## Before You Go

### Take Two: Try It Yourself

1. Draw or adjust the four landmark shapes for your mascot: A, D, F, and G. Check that A closes completely.
2. Build a mouth timeline for "Bob loves movies" and count the closures.
3. Try leads of 0, 60, and 200 ms, and ask a friend which one belongs to the voice.

## Summary

- Lip sync is a chain: recording, phoneme times, shapes, timeline, drawing. Find the broken link before fixing anything.
- Many phonemes share a viseme, so nine matched shapes are enough.
- Close the lips fully for *M*, *B*, and *P*, for at least one frame, always.
- Give each shape 70 ms, lead the sound by about 60 ms, and close the mouth in real silence.
- Blend between two shapes at a time, and keep emotion separate from speech.

!!! mascot-celebration "Sound and Picture. Together."
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You took a list of sounds and made a face say them, with every *M*, *B*, and *P* properly shut. This is the hardest thing in the book, and I got to be the one talking. Next we build a proper player around it.

[See Annotated References](./references.md)
