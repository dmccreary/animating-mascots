---
title: "Eyes, Hands, and Body Language"
description: "Adds life to a mascot with blinking, gaze, breathing, head tilts, and gestures, using layers and priorities to combine the movements."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 12:00:42"
version: 1.11
---

# Eyes, Hands, and Body Language

## Summary

This chapter adds life to a mascot with blinking, gaze, breathing, head tilts, and gestures, using layers and priorities to combine the movements. It explains how to vary the timing of a blink so that it looks natural and how gaze and pointing can guide a student's attention. Each gesture pose is traced from a key frame of the reference clip. After this chapter, students will be able to build a small gesture library and combine idle movement with deliberate gestures.

## Concepts Covered

This chapter covers the following 18 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Animation Layers | 4 |
| Animation Priority | 3 |
| Seeded Random Numbers | 16 |
| Eye Rig | 10 |
| Eyelid Shapes | 3 |
| Blinking | 2 |
| Blink Timing | 1 |
| Gaze Direction | 2 |
| Gaze as Attention Cue | 1 |
| Eyebrow Expression | 4 |
| Breathing Motion | 1 |
| Head Tilt | 2 |
| Hand Shapes | 22 |
| Arm Movement | 22 |
| Gestures | 21 |
| Pointing Gestures | 1 |
| Gesture Frame Tracing | 7 |
| Gesture Library | 6 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 2: Learning Research: When Animation Helps](../02-learning-research/index.md)
- [Chapter 3: Principles of Animation](../03-principles-of-animation/index.md)
- [Chapter 4: SVG Graphics for Characters](../04-svg-graphics-for-characters/index.md)
- [Chapter 5: Creating Character Art with AI](../05-character-art-with-ai/index.md)
- [Chapter 6: Tracing Pictures into Vector Paths](../06-tracing-pictures-to-paths/index.md)
- [Chapter 7: Rigging a Two-Dimensional Character](../07-rigging-a-character/index.md)
- [Chapter 8: Browser Animation with JavaScript](../08-browser-animation-javascript/index.md)

---

!!! mascot-welcome "Signs of Life"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    A mascot can wave perfectly and still look like a cardboard cutout on a stick. The cure is in small things: a blink, a glance, a breath, a well-timed point. Sound and picture, together!

[Chapter 8](../08-browser-animation-javascript/index.md) showed how to pose a rig at any moment. This chapter decides *what* the pose should be when nobody has asked for anything in particular, and how to mix that with gestures that somebody did ask for.

One rule from earlier chapters still holds: all of this runs only inside a clip the reader has started. A mascot that blinks beside a paragraph is competing with the paragraph.

## Stacking Movements

### Animation Layers

An **animation layer** is one independent source of movement, such as breathing, blinking, speech, or a gesture. Each layer proposes values for only the parts it cares about, and the player combines them. You can then change blinking without touching the gestures.

| Layer | Moves | Runs |
|---|---|---|
| Idle | body, eyes | whole clip |
| Blink | eyelids | whole clip |
| Speech | mouth | while there is sound |
| Gesture | arms, hands, brows | at chosen words |

Worked example: at 2.0 seconds the idle layer says "body 1 percent taller," the speech layer says "mouth open," and the gesture layer says "right arm up." None disagrees, so all three apply.

### Animation Priority

**Animation priority** decides what happens when two layers want the same part. Give each layer a rank, and let the higher rank win, fading over a moment rather than snapping. A common order, lowest first, is idle, gesture, speech for the mouth, with a blink always allowed on the eyelids.

Worked example: idle motion tilts the head 1 degree while a "thinking" gesture asks for 6. The gesture outranks idle, so the head goes to 6 using a 0.2 second crossfade, and returns to idle afterward.

!!! mascot-thinking "Who Owns the Arm Right Now?"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    When a mascot twitches or fights itself, two layers are usually writing the same part and whichever runs last is winning by accident. Make the winner a decision. Layers propose, one referee disposes.

### Seeded Random Numbers

Living things are irregular, so blinks and glances should be too. `Math.random()` gives different numbers each run, which means a bug seen once may never return, and a rendered video will not match the page. A **seeded random number generator** produces a sequence that looks random but is completely determined by its starting number, the **seed**.

JavaScript has no built-in seeded generator, so we supply a small one, known as *mulberry32*. Calling `rng(7)` returns a function, and each call to that function gives the next number from 0 up to 1.

```javascript
function rng(seed) {
  return function () {
    let t = (seed += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const random = rng(7);
const gap = 2 + random() * 4;   // a gap between 2 and 6 seconds
```

The same seed gives the same gaps on every computer. Worked example: generate all the blink times once, when the clip loads, by adding gaps until you pass the clip's length. `poseAt(t)` then only looks them up, so scrubbing backward shows the same blinks. Store the seed with the clip.

#### Diagram: Layer Referee

<iframe src="../../sims/layer-priority-mixer/main.html" width="100%" height="603px" scrolling="no" title="Interactive MicroSim: Layer Referee"></iframe>

[Run Layer Referee Fullscreen](../../sims/layer-priority-mixer/main.html){ .md-button }

<details markdown="1">
<summary>Layer Referee</summary>
Type: microsim
**sim-id:** layer-priority-mixer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>

**Learning Objective:** The learner will examine which layer controls each part at chosen moments of a clip.

**Prerequisites:** animation layers, priority, idle motion, gesture (defined above).

**Evidence of Mastery:** For five (time, part) questions the learner names the controlling layer before it is revealed. Mastery is 4 of 5.

**Misconceptions:** The last layer to start always wins.

**Instructional Rationale:** Reading overlapping bars and applying the ranks makes the learner take the combination apart.

**Content:** A 6 s clip with four layers. Idle moves body and eyes, 0 to 6 s. Blink moves eyelids, 3.0 to 3.2 s. Speech moves mouth, 0.5 to 4.5 s. Gesture moves arm and body, 2.0 to 3.5 s.

| Time (s) | Part | Answer | Why (feedback) |
|---|---|---|---|
| 1.0 | body | Idle | No gesture yet. |
| 2.5 | body | Gesture | Gesture outranks idle. |
| 2.5 | mouth | Speech | Only speech moves the mouth. |
| 3.1 | eyelids | Blink | Blink is always allowed on eyelids. |
| 4.0 | body | Idle | The gesture ended at 3.5 s. |

**Provenance:** Illustrative timings written for this sim.

**Rules:** Rank for body: gesture above idle. An event covers start <= t < end. Parts with no active layer are at rest, except where idle covers them.

**Learner Activity:** 1. See the four layers on a shared time axis. 2. Answer each question. 3. Scrub the time and watch Slate and the owner of each part.

**Feedback:** One attempt each with the Why text, then free scrubbing. Score out of 5.

**Starting State:** Time 0, first question shown. The question on screen is "Who is in charge of this part?"

**Chapter Anchors:** Gesture outranks idle; speech owns the mouth; blinks are always allowed.
</details>

## Eyes

### Eye Rig

An **eye rig** is the set of parts that lets an eye look and close: the white, a pupil, an eyelid, and a [clip path](../04-svg-graphics-for-characters/index.md). The clip path has the shape of the white, so the pupil and lid can move freely and never spill outside the eye.

```xml
<clipPath id="eye-left-shape"><ellipse cx="80" cy="105" rx="12" ry="15"/></clipPath>
<ellipse cx="80" cy="105" rx="12" ry="15" fill="#FFFFFF"/>
<g clip-path="url(#eye-left-shape)">
  <circle id="pupil-left" cx="82" cy="108" r="5" fill="#1A237E"/>
  <rect id="lid-left" x="66" y="58" width="28" height="32" fill="#FFF3DC"/>
</g>
```

The white is drawn first, then the clipped pupil and a lid in the face color, parked just above the eye. Its bottom edge is at \(58 + 32 = 90\), the top of the white. Worked example: slide the lid down by 30 units and it covers the whole eye; by 15, half of it. Draw the eye's navy outline last so that it stays crisp over the lid.

### Eyelid Shapes

**Eyelid shapes** are the forms a lid takes: a flat edge when neutral, lowered for sleepy or skeptical, curved upward from below for a happy squint. Draw them as matched paths so that they can [morph](../08-browser-animation-javascript/index.md). Closed eyes drawn as a downward arc read as content; an upward arc reads as laughing.

### Blinking

**Blinking** is a quick close and reopen of the lids. Closing is faster than opening. A workable shape is about 0.06 seconds to close, 0.04 held, and 0.10 to open, about 0.2 seconds in all. Both eyes blink together; one alone is a wink, which is a gesture and says something else.

### Blink Timing

**Blink timing** is when blinks happen. Use irregular gaps of roughly 2 to 6 seconds from the seeded generator, not a fixed beat. Blinks often fall at pauses and the ends of phrases, so you may nudge one to a nearby pause. Avoid blinking on the stressed word of a sentence, when you want the reader to see open eyes.

#### Diagram: Blink Timing Lab

<iframe src="../../sims/blink-timing-lab/main.html" width="100%" height="813px" scrolling="no" title="Interactive MicroSim: Blink Timing Lab"></iframe>

[Run Blink Timing Lab Fullscreen](../../sims/blink-timing-lab/main.html){ .md-button }

<details markdown="1">
<summary>Blink Timing Lab</summary>
Type: microsim
**sim-id:** blink-timing-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>

**Learning Objective:** The learner will judge which of three blink schedules looks most natural and identify the property that makes it so.

**Prerequisites:** blinking, blink timing, seeded random numbers (defined above).

**Evidence of Mastery:** After watching all three unlabeled schedules, the learner picks the most natural one and one reason from a list. Both must be correct.

**Misconceptions:** (1) A perfectly regular blink is safest. (2) Random means different every run.

**Instructional Rationale:** Comparing unlabeled alternatives forces a judgment by observation before the rule is named.

**Content:** Three schedules on identical Slate faces over 20 s: A, a blink every 3.0 s; B, seeded irregular gaps from 2 to 6 s; C, seeded irregular gaps from 0.3 to 1.0 s. Reasons offered: "Irregular gaps of a few seconds", "Perfectly even spacing", "As many blinks as possible". Correct: B, with the first reason.

**Provenance:** Gap ranges from the section "Blink Timing". Schedules generated by mulberry32.

**Rules:** Blink: 0.06 s closing, 0.04 s closed, 0.10 s opening. Seed: min 1, max 99, step 1, default 7. The same seed always gives the same times, which are listed after the answer.

**Learner Activity:** 1. Start playback. 2. Watch the three faces. 3. Choose a face and a reason. 4. Change the seed, then return to the first seed and compare the listed times.

**Feedback:** Two attempts. Correct: "Alive, not ticking and not fluttering." Wrong A: "Even spacing reads as a clock." Wrong C: "Constant blinking reads as distress or a fault."

**Starting State:** Three open-eyed faces, not moving, with a Play control. The question on screen is "Which one is alive?"

**Chapter Anchors:** Blink about 0.2 s; gaps 2 to 6 s.
</details>

### Gaze Direction

**Gaze direction** is where the eyes point. Move both pupils by the same small offset, staying inside the white. Real eyes jump quickly and then rest, so move in about 0.05 to 0.1 seconds and hold. Looking straight ahead means "I am talking to you."

### Gaze as Attention Cue

People tend to look where a face looks. **Gaze as an attention cue** uses that to guide the reader, a form of the signaling principle from [Chapter 2](../02-learning-research/index.md). Turn the pupils, and perhaps the head, toward the diagram *just before* the words that mention it, then look back. A glance at nothing in particular sends the reader hunting, so only look at something that is there.

### Eyebrow Expression

**Eyebrow expression** changes feeling with very little movement. Each brow needs a small vertical offset and a rotation.

| Brows | Reads as |
|---|---|
| Both raised | Surprise, or "notice this" |
| Inner ends raised | Concern |
| Inner ends lowered | Determination, or annoyance |
| One raised | Curiosity or doubt |

Raise brows slightly on an important word, a few units, then let them settle. For a warning, concern works better than annoyance, because the mascot should never seem cross with the reader.

!!! mascot-warning "Tiny Moves, Please"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Eyes and brows are magnified by attention: a few units is plenty. If the pupils travel to the rim on every word, I look less "attentive" and more "tracking a wasp." Halve the amount and watch again.

## Body and Head

### Breathing Motion

**Breathing motion** is a slow rise and fall that keeps a still character from looking frozen. Scale the body vertically by about 1 percent over 3 to 4 seconds, pivoting at the feet so they stay planted:

\[ s_y(t) = 1 + 0.01 \sin\left(\frac{2\pi t}{3.5}\right) \]

If a reader consciously notices the breathing, it is too big.

### Head Tilt

A **head tilt** is a small rotation, often 3 to 8 degrees, that suggests interest, curiosity, or sympathy. Slate's head and body are one board, so the whole board tilts about a point near its base. Tilt for a question, straighten for the answer. A small nod, down and back in about 0.3 seconds, can mark a stressed word.

## Hands and Gestures

### Hand Shapes

**Hand shapes** are the few drawings a hand switches between. Fingers are hard to morph and easy to swap, so store each shape as its own group under the wrist and show one at a time. Five cover most needs: relaxed, open palm, pointing, thumbs up, and flat "stop."

```javascript
function setHand(side, shape) {
  document.querySelectorAll(`#hand-${side} > g`)
    .forEach(g => g.style.display = g.dataset.shape === shape ? '' : 'none');
}
```

The function hides every shape group under one wrist except the one whose `data-shape` matches. Worked example: swap to `point` while the arm is moving, not after it stops. The motion hides the change, just as a film cut hides inside an action. Keep the thumb and three fingers in every shape.

### Arm Movement

**Arm movement** looks natural when the hand travels along an [arc](../03-principles-of-animation/index.md), which rotation at the shoulder gives you for free. Let the hand lag the arm slightly for follow-through, and add a little anticipation, a few degrees the other way, before a big gesture.

Worked example of a point, using times from the start of the gesture:

| Time (s) | Shoulder (degrees) | Note |
|---|---|---|
| 0.00 | 0 | rest |
| 0.10 | 8 | anticipation |
| 0.45 | -100 | arrive, eased out |
| 1.45 | -100 | hold so it can be read |
| 1.95 | 0 | return, eased in-out |

The return is slower than the arrival. A gesture that snaps back looks retracted, as if Slate thought better of it.

### Gestures

A **gesture** is a deliberate movement that carries meaning along with the words: a wave, a point, a shrug. The embodiment principle from [Chapter 2](../02-learning-research/index.md) suggests that such humanlike movement can help learners, when it is purposeful. Its parts are preparation, **stroke** (the meaningful moment), hold, and return.

Time the *stroke* to the word, which means starting earlier. In the table above, the stroke lands at 0.45 s. To point as Slate says "here" at 3.20 s, start the gesture at \(3.20 - 0.45 = 2.75\) s.

A **gesture map** links words in a script to gestures, such as `{"hello": "wave", "here": "point"}`. Leave at least a moment of rest between gestures and drop any that would overlap. One or two in a sentence is lively. Six is a mascot fighting bees.

!!! mascot-tip "Start Early, Land on the Word"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Note where each gesture's stroke falls, then subtract that from the word's time. A point that arrives after "here" looks like I just remembered where here was.

### Pointing Gestures

A **pointing gesture** directs the eye to a place on the page or in the diagram. It works best with gaze: eyes first, then the arm, then the word. Point only at things that are visible, and remember that a page reflows on phones, so "to the side" may become "below." Pair the point with a highlight on the target itself.

### Gesture Frame Tracing

**Gesture frame tracing** builds a pose from the reference clip of [Chapter 5](../05-character-art-with-ai/index.md). Extract the frame at the stroke, lay it under the rig at half opacity, and adjust angles and hand shape until they match, as in [camera lucida tracing](../06-tracing-pictures-to-paths/index.md). Record the angles, not a new drawing. Where a shape truly differs, such as a new hand, redraw it from the matched template so that its points still correspond.

Worked example: a frame from Slate's clip shows both arms open wide on "together." You set the left shoulder to 70 and the right to \(-70\), switch both hands to open palm, and save the pose as `open-arms`. The frame supplied the angles, and your rig supplied the clean art.

### Gesture Library

A **gesture library** is a named set of gestures, each with keyframes, a stroke time, and a hand shape. It builds on the [pose library](../07-rigging-a-character/index.md): a pose is a position, while a gesture is a short performance that passes through poses.

```json
{
  "point": {
    "stroke": 0.45,
    "hand": { "right": "point" },
    "keys": [ [0, 0], [0.10, 8], [0.45, -100], [1.45, -100], [1.95, 0] ]
  }
}
```

Each key is a time in seconds and a shoulder angle. Start with five entries: wave, point, thumbs up, open arms, and shrug.

#### Diagram: Gesture Cue Timeline

<iframe src="../../sims/gesture-cue-timeline/main.html" width="100%" height="844px" scrolling="no" title="Interactive MicroSim: Gesture Cue Timeline"></iframe>

[Run Gesture Cue Timeline Fullscreen](../../sims/gesture-cue-timeline/main.html){ .md-button }

<details markdown="1">
<summary>Gesture Cue Timeline</summary>
Type: microsim
**sim-id:** gesture-cue-timeline<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Create<br/>
**Bloom Verb:** compose<br/>

**Learning Objective:** The learner will compose a gesture plan for one sentence in which every stroke lands within 0.1 s of its word and no gestures overlap.

**Prerequisites:** gesture, stroke, gesture library, gesture map, gaze (defined above).

**Evidence of Mastery:** The learner places two gestures and checks. It passes when both strokes are within ±0.1 s of their words, the gestures do not overlap, and each gesture suits its word.

**Misconceptions:** (1) A gesture starts on its word. (2) More gestures are better.

**Instructional Rationale:** Composing a short performance against three constraints requires combining timing and meaning.

**Content:** Sentence with word times: "Hello(0.60) there, the(1.40) answer(1.70) is(2.20) right(2.60) here(3.20)." Clip length 6 s. Gestures: wave (stroke 0.40, length 1.60), point (stroke 0.45, length 1.95), thumbs up (stroke 0.35, length 1.20), shrug (stroke 0.40, length 1.40). Suitable pairs: "Hello" with wave; "here" with point.

**Provenance:** Illustrative word times. Point timing from the chapter's table; other lengths written for this sim.

**Rules:** Gesture start: min 0.00, max 5.00, step 0.05, default 0.00, unit s. Stroke time = start + stroke. Overlap when one gesture's start is earlier than another's end. Suitability: only the two listed pairs pass.

**Learner Activity:** 1. Choose a gesture and place its start. 2. Choose a second. 3. Play to watch. 4. Check and revise.

**Feedback:** Unlimited attempts. Each failed rule is named with the number, for example "The point lands 0.35 s late. Start it earlier." Pass: "Sound and picture, together!"

**Starting State:** Timeline with words marked, no gestures placed. The question on screen is "When should Slate start moving?"

**Chapter Anchors:** To land a point on 3.20 s, start at 2.75 s.
</details>

#### Diagram: What Keeps Slate Alive

<iframe src="../../sims/life-signs-poster/main.html" width="100%" height="714px" scrolling="no" title="Interactive MicroSim: What Keeps Slate Alive"></iframe>

[Run What Keeps Slate Alive Fullscreen](../../sims/life-signs-poster/main.html){ .md-button }

<details markdown="1">
<summary>What Keeps Slate Alive</summary>
Type: infographic
**sim-id:** life-signs-poster<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** summarize<br/>

**Learning Objective:** The learner will summarize the job of six small movements by matching each to what it communicates.

**Prerequisites:** breathing, blinking, gaze, eyebrow expression, head tilt, pointing gesture (defined above).

**Evidence of Mastery:** The learner matches six movements to six jobs. Mastery is 5 of 6.

**Misconceptions:** Idle movements are decoration with no rules.

**Instructional Rationale:** Matching movement to purpose asks for the idea in other words.

**Content:** Slate with six labeled spots. Each reveals a typical amount.

| Movement | Typical amount | Job (answer and feedback) |
|---|---|---|
| Breathing | about 1 percent over 3 to 4 s | Keeps a still body from looking frozen |
| Blinking | about 0.2 s every 2 to 6 s | Makes the eyes look alive |
| Gaze | quick shift, then hold | Shows where to look |
| Eyebrows | a few units | Shows feeling about the words |
| Head tilt | 3 to 8 degrees | Suggests interest or a question |
| Pointing | one clear stroke and hold | Directs attention to a place |

**Provenance:** From the sections of this chapter.

**Rules:** Jobs are offered in shuffled order.

**Learner Activity:** 1. Reveal each spot. 2. Start the quiz. 3. Match. 4. Review.

**Feedback:** One scored attempt each, then retries. The amount is restated with each answer. Score out of 6.

**Starting State:** Slate with six markers. The question on screen is "What is each little move for?"

**Chapter Anchors:** Breathing 1 percent over 3 to 4 s; head tilt 3 to 8 degrees.
</details>

!!! mascot-neutral "Where the Words Come In"
    ![Slate standing calmly](../../img/mascot/neutral.png){ class="mascot-admonition-img" }
    The word times in these examples were made up. Chapter 14 shows how to get real ones from a recording, and how to hang gestures on them.

## Before You Go

### Take Two: Try It Yourself

1. Add seeded blinks and breathing to your rig. Turn each off and compare.
2. Build one gesture with anticipation, stroke, hold, and return.
3. Make your mascot glance at something, then check that the something is really there.

## Summary

- Layers keep movements separate, and priority settles who owns a part.
- Seeded randomness gives irregular timing that is repeatable.
- Eyes, brows, breath, and tilt work in small amounts.
- A gesture has a stroke; start early so the stroke lands on the word.
- Trace gesture poses from clip frames as angles and hand shapes.

!!! mascot-celebration "It's Alive (Politely)"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    Your mascot can now blink, breathe, look, and point on cue. It still has nothing to say, so next we take speech apart into its sounds.

[See Annotated References](./references.md)
