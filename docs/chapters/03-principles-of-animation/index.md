---
title: "Principles of Animation"
description: "Teaches the classic principles of animation, including keyframes, timing, easing, and staging, and shows how limited animation achieves a lot with only a few drawings."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 11:36:55"
version: 1.11
---

# Principles of Animation

## Summary

This chapter teaches the classic principles of animation, including keyframes, timing, easing, and staging, and shows how limited animation achieves a lot with only a few drawings. Students new to animation learn how a series of still frames becomes convincing movement. The chapter ends with three levels of mascot animation, starting with a simple swap between poses. After this chapter, students will be able to plan a short movement using keyframes, timing, and easing.

## Concepts Covered

This chapter covers the following 24 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Persistence of Motion | 249 |
| Frames | 706 |
| Frame Rate | 248 |
| Keyframes | 430 |
| In-Betweens | 310 |
| Timing | 145 |
| Spacing | 135 |
| Easing | 95 |
| Easing Curves | 93 |
| Squash and Stretch | 4 |
| Anticipation | 3 |
| Follow-Through | 16 |
| Overlapping Action | 14 |
| Motion Arcs | 23 |
| Secondary Action | 9 |
| Staging | 15 |
| Exaggeration | 3 |
| Character Appeal | 4 |
| Held Poses | 80 |
| Limited Animation | 39 |
| Idle Motion | 8 |
| Pose-to-Pose Animation | 40 |
| Three Animation Levels | 30 |
| Pose Swap Animation | 20 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)

---

!!! mascot-welcome "Ready? And... Action!"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    In this chapter you will learn how a handful of drawings turns into movement that feels alive, and how to plan it before you write any code. I have volunteered my own arm, which I expect to get back. Sound and picture, together!

[Chapter 2](../02-learning-research/index.md) ended with a rule: animate only when motion shows something the page cannot. This chapter is about what to do once an idea passes that test. Good movement is mostly a matter of a few choices about *when* things happen and *how far* they travel. Animators worked those choices out with pencils long before anyone could type `requestAnimationFrame`, and every one of them still applies.

## How Stillness Turns Into Motion

### Persistence of Motion

**Persistence of motion** is the experience of seeing one continuous movement when you are shown a quick series of still pictures. Show a ball on the left, then a moment later a ball a little to the right, and you do not report two balls. You report that the ball moved. Your visual system connects the positions and supplies the trip between them.

You may see this called *persistence of vision*, the idea that each image lingers in the eye and blends into the next. A lingering image helps explain why a flickering light can look steady, but it does not explain why you see *movement*. That is the work of the brain, which researchers study under the name **apparent motion**. Old toys such as the flip book and the zoetrope relied on it long before film.

The illusion has two conditions, and both matter for a mascot:

- **The pictures must come quickly enough.** Too slow, and you see a slideshow.
- **Each change must be small enough.** If Slate's hand is at their hip in one picture and above their head in the next, you may see a hand vanish in one place and appear in another, however fast the pictures arrive.

Here is a worked example. Slate's hand must travel 600 pixels across the screen in one second. At 6 pictures a second, it jumps 100 pixels each time. If the hand itself is 40 pixels wide, there are 60 empty pixels between one hand and the next, and the eye sees a series of hands. At 30 pictures a second, it moves 20 pixels each time, so each hand overlaps the last one, and the movement joins up. You can rescue a jumpy motion in two ways: show more pictures, or move less far.

!!! mascot-thinking "Nothing Moved"
    ![Slate looking up with one hand under their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Every animation you have ever seen was a row of things holding perfectly still. The motion happened in you. That is why the same drawings can read as graceful or broken, depending only on how you hand them to a viewer's brain.

### Frames

A **frame** is one still picture in an animation. It is the complete image that the viewer sees for one short slice of time: not only the arm that is moving, but everything on screen during that slice.

It helps to separate two ideas that sound alike. A **drawing** is a picture that somebody had to make. A frame is a slot in time that shows a picture. One drawing can fill several frames. When an animator shows each drawing for two frames, this is called animating **on twos**, and at 24 frames per second it needs only 12 drawings for each second.

| Clip | Frames shown | Drawings needed |
|---|---|---|
| 2 seconds at 24 fps, on ones | 48 | 48 |
| 2 seconds at 24 fps, on twos | 48 | 24 |
| 2 seconds, one pose held the whole time | 48 | 1 |

In a browser, you usually do not store frames at all. You store the parts of the character and compute each frame when the screen is ready for it, which is the "recipe" from [Chapter 1](../01-meet-the-talking-mascot/index.md). The idea of a frame does not go away. Your code still has to answer one question, again and again: *what does the character look like right now?*

Worked example: a blink lasts about a fifth of a second. How many frames is that? At 60 frames per second, \( 0.2 \times 60 = 12 \) frames. You have room for the lid to close, pause briefly, and open. At 10 frames per second you have \( 0.2 \times 10 = 2 \) frames, so the eye is open and then it is shut, with nothing between. That is less of a blink and more of a light switch.

### Frame Rate

The **frame rate** is the number of frames shown each second, measured in **fps**. It sets how finely time is sliced. It does not set how fast anything moves, which is the most common mix-up in this chapter. A wave that lasts half a second lasts half a second at 12 fps and at 60 fps. The higher rate simply shows more steps along the way.

Two formulas cover almost everything you need:

\[ \text{frames} = \text{seconds} \times \text{fps} \]

\[ \text{time per frame in milliseconds} = \frac{1000}{\text{fps}} \]

| Frame rate | Time per frame | Where you meet it |
|---|---|---|
| 12 fps | about 83 ms | Hand-drawn style, on twos |
| 24 fps | about 42 ms | Cinema |
| 30 fps | about 33 ms | Common for online video |
| 60 fps | about 17 ms | A typical screen refresh |

The times in that table matter later. A mouth that should close on *M* may need to be shut for only 60 or 80 milliseconds. At 60 fps that is four or five frames. At 12 fps it is a single frame, or none if you are unlucky, and then Slate says "ooh" when they meant "moo."

Screens do not all refresh at the same rate, and a busy computer may skip frames. So never write code that says "move 2 degrees each frame." On a faster screen the arm would swing faster. Instead, work out the position from the **elapsed time**, as [Chapter 8](../08-browser-animation-javascript/index.md) shows. A slow machine then drops some steps and still arrives on schedule.

!!! mascot-warning "Frame Rate Is Not a Speed Knob"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    If an animation feels sluggish, raising the frame rate will not hurry it. You will get the same sluggish move in finer slices. Shorten the duration instead, and use the frame rate to control smoothness.

#### Diagram: Frame Rate and Jump Size Lab

<iframe src="../../sims/frame-rate-jump-lab/main.html" width="100%" height="631px" scrolling="no" title="Interactive MicroSim: Frame Rate and Jump Size Lab"></iframe>

[Run Frame Rate and Jump Size Lab Fullscreen](../../sims/frame-rate-jump-lab/main.html){ .md-button }

<details markdown="1">
<summary>Frame Rate and Jump Size Lab</summary>
Type: microsim
**sim-id:** frame-rate-jump-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>

**Learning Objective:** The learner will examine how frame rate and travel distance together decide whether a moving hand looks continuous.

**Prerequisites:** persistence of motion, frame, frame rate, fps (defined in the sections above).

**Evidence of Mastery:** For four cases the learner predicts, before playing, the jump per frame in pixels and whether neighboring hands will overlap or leave a gap. A case is correct when the jump is within 1 pixel of the model value and the overlap answer matches. Mastery is 3 of 4 correct on the first attempt.

**Misconceptions:** (1) A higher frame rate makes the movement finish sooner. (2) Smoothness depends on frame rate alone.

**Instructional Rationale:** Predicting from the two quantities before watching makes the learner relate them, instead of only noticing that something looks choppy.

**Content:**

A hand 40 pixels wide travels across the screen. The learner can change:

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Frame rate | 2 | 60 | 1 | 12 | fps |
| Travel distance | 100 | 600 | 50 | 600 | pixels |
| Duration | 0.5 | 2.0 | 0.5 | 1.0 | seconds |

Prediction cases, in this order:

| # | Frame rate | Distance | Duration | Jump (pixels) | Neighbors | Why (shown as feedback) |
|---|---|---|---|---|---|---|
| 1 | 6 | 600 | 1.0 | 100 | Gap | 600 pixels in 6 steps is 100 each, wider than the hand. |
| 2 | 30 | 600 | 1.0 | 20 | Overlap | 20 is less than the hand's 40. |
| 3 | 12 | 600 | 2.0 | 25 | Overlap | Twice the time gives twice the steps. |
| 4 | 12 | 600 | 0.5 | 100 | Gap | The same rate with half the time gives half the steps. |

A "show all positions" option draws every frame's hand at once.

**Provenance:** The distances and hand width are illustrative. Jumps are computed from the Rules.

**Rules:** Jump = distance ÷ (frame rate × duration). Neighbors overlap when jump < 40 and leave a gap when jump >= 40. Playback runs once per request, lasts the stated duration at every frame rate, and then stops. The sim states that the overlap test is a rule of thumb and that viewers differ.

**Learner Activity:**

1. The learner reads a case and predicts the jump and the overlap.
2. The learner plays the case and then shows all positions.
3. After four cases, the learner changes all three quantities freely.
4. The learner should notice that changing only the frame rate never changes how long the trip takes.

**Feedback:** Four cases, one attempt each. Correct: "Yes." plus the Why text. Incorrect: "Divide the distance by the number of steps." plus the Why text. A count "Correct: n of 4" is shown.

**Starting State:** Case 1 is shown with the hand at rest. The question on screen is "Will this look like one hand moving, or several hands?"

**Chapter Anchors:** The hand is 40 pixels wide. 600 pixels in one second gives 100-pixel jumps at 6 fps and 20-pixel jumps at 30 fps.
</details>

## The Animator's Plan

### Keyframes

A **keyframe** is a frame that records an important position, the kind that tells the story of a movement. Each keyframe pairs two facts: a **time** and the **values** of the character at that time, such as the angle of an arm or how far a clapper is open.

To find them, ask where the movement *changes its mind*. A wave starts with the arm down, goes up, tips out, tips in, tips out again, and comes down. Those turning points are the keys. Everything between them is travel.

Here is a worked example, a single wave for Slate. The angle is measured from the arm hanging straight down.

| Key | Time (seconds) | Arm angle (degrees) | What the viewer reads |
|---|---|---|---|
| 1 | 0.0 | 0 | At rest |
| 2 | 0.4 | 125 | "Over here!" |
| 3 | 0.6 | 105 | Tip in |
| 4 | 0.8 | 125 | Tip out |
| 5 | 1.3 | 0 | Done |

Five rows describe 1.3 seconds of movement, which would be 78 frames at 60 fps. You can read the rows, change one number, and predict the effect. As data, the first two keys look like this:

```json
[
  { "time": 0.0, "armAngle": 0 },
  { "time": 0.4, "armAngle": 125 }
]
```

That is the reason keyframes are the working language of animation software, of CSS animations (the percentages in `@keyframes`), and of the JSON you will write for your own rigs.

!!! mascot-tip "Block the Keys First"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Set every keyframe with no smoothing at all, and flip between them. If the story is not clear from the keys alone, no amount of smooth motion will rescue it. It will only confuse people more gracefully.

### In-Betweens

The **in-betweens** are the frames that fill the gap from one keyframe to the next. In a hand-drawn studio, a lead animator drew the keys and an assistant drew the in-betweens, which is why you will also hear the word *tweening*. In your project, the browser is the assistant, and it never asks for a coffee break.

The simplest way to make an in-between is **linear interpolation**: find how far through the time gap you are, as a fraction from 0 to 1, and move the same fraction of the way between the two values.

\[ \text{value} = \text{start} + (\text{end} - \text{start}) \times p \]

Here \( p \) is the progress, the fraction of the gap that has passed. Worked example: between key 1 and key 2 above, what is the arm angle at 0.1 seconds? The gap is 0.4 seconds, so \( p = 0.1 / 0.4 = 0.25 \). The angle is \( 0 + (125 - 0) \times 0.25 = 31.25 \) degrees.

```js
function between(start, end, p) {
  return start + (end - start) * p;
}
```

In the function above, `start` and `end` are the two key values and `p` is the progress from 0 to 1. Calling `between(0, 125, 0.25)` returns 31.25.

Computing in-betweens has one limit that shapes the whole book. It needs two values of the *same kind* to move between. An angle can move to another angle. A drawing of an open hand cannot move smoothly to an unrelated drawing of a fist, because nothing says which point goes where. [Chapter 7](../07-rigging-a-character/index.md) solves this by building the character from parts that keep their identity.

#### Diagram: Keyframe Blocking Table

<iframe src="../../sims/keyframe-blocking-table/main.html" width="100%" height="567px" scrolling="no" title="Interactive MicroSim: Keyframe Blocking Table"></iframe>

[Run Keyframe Blocking Table Fullscreen](../../sims/keyframe-blocking-table/main.html){ .md-button }

<details markdown="1">
<summary>Keyframe Blocking Table</summary>
Type: microsim
**sim-id:** keyframe-blocking-table<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>

**Learning Objective:** The learner will calculate the arm angle of an in-between frame by linear interpolation from two keyframes, to within 1 degree.

**Prerequisites:** frame, keyframe, in-between, linear interpolation, progress (defined in the sections "Keyframes" and "In-Betweens" above).

**Evidence of Mastery:** For four requested times, the learner types an angle before it is drawn. An answer is correct when within 1 degree of the model value. Mastery is 3 of 4 correct within two attempts each.

**Misconceptions:** (1) The in-between angle is the average of the two keys at every time. (2) Progress is the clock time, not the fraction of the gap.

**Instructional Rationale:** Applying the formula to different gaps, including a falling one, shows whether the learner can find progress within a gap.

**Content:**

Keys, shown as a table beside Slate:

| Key | Time (s) | Arm angle (degrees) |
|---|---|---|
| 1 | 0.0 | 0 |
| 2 | 0.4 | 125 |
| 3 | 0.6 | 105 |
| 4 | 0.8 | 125 |
| 5 | 1.3 | 0 |

Challenges:

| # | Time (s) | Model angle | Feedback when wrong |
|---|---|---|---|
| 1 | 0.1 | 31.25 | Progress is 0.1 ÷ 0.4 = 0.25. |
| 2 | 0.2 | 62.5 | Progress is 0.2 ÷ 0.4 = 0.5. |
| 3 | 0.7 | 115 | The gap is from 0.6 to 0.8, so progress is 0.5, between 105 and 125. |
| 4 | 1.2 | 25 | The gap is 0.5 long and progress is 0.8. The angle is falling from 125 to 0. |

**Provenance:** The keys are the worked example in the section "Keyframes". Angles are computed from the Rules.

**Rules:** Angle = start + (end − start) × p, where p = (time − start time) ÷ (end time − start time). A time equal to a key time shows that key's angle. After the challenges, a time control runs from 0.0 to 1.3 seconds in steps of 0.05, default 0.0.

**Learner Activity:**

1. The learner reads a requested time and types an angle.
2. The sim draws Slate's arm at the model angle and shows the gap and progress used.
3. After four challenges, the learner scrubs the time freely and may change the angle of key 3 (min 0, max 125, step 5, default 105, degrees).
4. The learner should notice that changing one key changes only the two gaps beside it.

**Feedback:** Four challenges in order, two attempts each. Correct: "On the mark: <angle> degrees." First incorrect: "Which two keys surround this time?" Second incorrect: the "Feedback when wrong" text. A count "Correct: n of 4" is shown.

**Starting State:** Slate's arm is down and challenge 1 is shown. The question on screen is "Where is the arm at 0.1 seconds?"

**Chapter Anchors:** Five keys over 1.3 seconds. The angle at 0.1 seconds is 31.25 degrees.
</details>

## Time Is the Actor

### Timing

**Timing** is how long an action takes, and when it starts. In frames, it is how many frames sit between two keys. It is the cheapest tool in animation and the most powerful, since changing one number changes what the character seems to feel.

Watch what one nod can mean, using the same two keys each time:

| Duration of the nod | What it reads as |
|---|---|
| 0.15 seconds | A startled jerk |
| 0.4 seconds | A brisk "yes" |
| 1.0 seconds | A thoughtful "I see" |
| 2.5 seconds | Someone falling asleep at a meeting |

Timing also includes the pauses. A wave that begins the instant the page reacts can feel abrupt, while a short beat of stillness first lets the eye arrive. A gesture that lands on its word looks intentional. The same gesture half a second late looks like an afterthought, or a bad video call.

Worked example. Slate says a line in which the word *look* starts at 1.20 seconds, and the point should be fully extended at that moment. The arm takes 0.3 seconds to rise. So the movement starts at \( 1.20 - 0.30 = 0.90 \) seconds. Animation is often planned backward like this, from the moment that matters to the moment you must begin.

!!! mascot-thinking "Same Drawings, Different Character"
    ![Slate looking up with one hand under their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    If you keep my poses and change only the timing, I can seem eager, bored, or suspicious. Acting is mostly in the clock. I find this humbling, as someone who was hoping it was mostly in my eyebrows.

### Spacing

**Spacing** is how far something moves from one frame to the next. Timing says how long the trip takes. Spacing says how the distance is shared out along the way. Two movements can have identical timing and feel completely different.

Picture the dots left by each frame of a moving hand. **Even spacing** means the dots are equally far apart, so the speed is constant. **Close spacing** means slow movement, and **wide spacing** means fast movement. Here is Slate's arm rising from 0 to 125 degrees in five frames, spaced two ways:

| Frame | Even spacing (degrees) | Step | Eased spacing (degrees) | Step |
|---|---|---|---|---|
| 1 | 0 | | 0 | |
| 2 | 31 | 31 | 16 | 16 |
| 3 | 63 | 32 | 63 | 47 |
| 4 | 94 | 31 | 109 | 46 |
| 5 | 125 | 31 | 125 | 16 |

Both columns start and end in the same places and take the same time. The first looks like a barrier arm at a parking lot. The second looks like a limb with some weight, which has to get going and then has to stop. Living things rarely reach full speed in an instant, and viewers notice even if they cannot say why.

Worked example: to read spacing from data, subtract neighboring values. The steps 16, 47, 46, 16 grow and then shrink, so the arm speeds up and then slows down. If you find a list such as 31, 31, 31, 31 where you expected a natural gesture, you have even spacing, and you know what to change without watching anything.

### Easing

**Easing** is changing the speed of a movement over its duration, instead of keeping it constant. It is spacing expressed as a rule that a computer can follow. Animators call the gentle start and finish **slow in and slow out**.

There are three kinds you will use constantly:

- **Ease-in:** starts slowly and speeds up. Good for something leaving.
- **Ease-out:** starts quickly and slows down. Good for something arriving, such as a hand reaching a point.
- **Ease-in-out:** slow at both ends. Good for most gestures that start and end at rest.

An easing rule takes the progress \( p \) and returns an adjusted progress, which you then use in the same interpolation formula as before. Each of the functions below is a short piece of arithmetic. `p * p` stays small at first, which gives a slow start, and the other two are that shape turned around or joined together.

```js
const linear    = p => p;
const easeIn    = p => p * p;
const easeOut   = p => 1 - (1 - p) * (1 - p);
const easeInOut = p => p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p);

const angle = between(0, 125, easeInOut(p));
```

Worked example: one quarter of the way through the time, where is the arm?

| Easing | Adjusted progress at \( p = 0.25 \) | Arm angle (degrees) |
|---|---|---|
| Linear | 0.25 | 31 |
| Ease-in | 0.06 | 8 |
| Ease-out | 0.44 | 55 |
| Ease-in-out | 0.125 | 16 |

Four different pictures at the same instant, from the same two keys. Note that every easing rule still starts at 0 and ends at 1, so easing changes the journey and never the destination or the arrival time.

!!! mascot-warning "Do Not Ease the Mouth Into the Next Week"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Slow in and slow out suits arms. A mouth has to hit its shapes on time, and a lazy ease can stop the lips from ever closing on *M*. Keep mouth transitions very short, and check that the closed shape actually appears.

### Easing Curves

An **easing curve** is a graph of an easing rule. Time progress runs along the bottom from 0 to 1, and movement progress runs up the side from 0 to 1. The **slope**, or steepness, of the line shows the speed.

- A straight diagonal line is constant speed.
- A flat part means almost no movement.
- A steep part means fast movement.
- A line that rises above 1 and comes back means the part **overshoots** its target and then settles.

CSS gives these curves names: `linear`, `ease`, `ease-in`, `ease-out`, and `ease-in-out`. It also lets you shape your own with `cubic-bezier(x1, y1, x2, y2)`. The four numbers are the positions of two handles that pull the curve toward themselves. [Chapter 4](../04-svg-graphics-for-characters/index.md) explains how such curves work; for now, think of two magnets bending a wire. The CSS named curves are close cousins of the simple formulas above, not exact copies.

```css
.arm { transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
```

The line above moves the arm over 0.4 seconds. The second number, 1.56, is greater than 1, so the arm swings slightly past its goal and comes back, which suits an enthusiastic wave and does not suit a solemn warning.

| The moment | A sensible curve | Why |
|---|---|---|
| Arm rising to point | Ease-out | It arrives gently where the reader must look |
| Arm returning to rest | Ease-in-out | No special attention needed |
| Clapper snapping shut | Ease-in | A clap gets faster until it hits |
| Celebration jump | Overshoot | Extra energy is the message |
| A progress bar | Linear | Honest, steady measurement |

#### Diagram: Easing Curve Race

<iframe src="../../sims/easing-curve-race/main.html" width="100%" height="659px" scrolling="no" title="Interactive MicroSim: Easing Curve Race"></iframe>

[Run Easing Curve Race Fullscreen](../../sims/easing-curve-race/main.html){ .md-button }

<details markdown="1">
<summary>Easing Curve Race</summary>
Type: microsim
**sim-id:** easing-curve-race<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/calculus/tree/main/docs/sims/speed-change-analyzer<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>

**Learning Objective:** The learner will compare four easing curves by matching each curve's graph to the movement it produces.

**Prerequisites:** easing, ease-in, ease-out, ease-in-out, easing curve, slope (defined in the sections above).

**Evidence of Mastery:** Four unlabeled movements are matched to four curve graphs, then the learner answers three questions about the graphs. Mastery is all four matches and at least 2 of 3 questions correct on the first attempt.

**Misconceptions:** (1) An eased movement takes longer than a linear one. (2) A steep part of the curve means the arm is high. (3) Ease-in and ease-out look the same.

**Instructional Rationale:** Matching motion to graph in both directions makes the learner read slope as speed.

**Content:**

Four curves, computed from p: linear (p), ease-in (p²), ease-out (1 − (1 − p)²), ease-in-out (2p² for p < 0.5, otherwise 1 − 2(1 − p)²). Four identical copies of Slate's arm move from 0 to 125 degrees in 1.0 second, one per curve.

Questions:

| # | Question | Correct answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | At the halfway time, which curve has moved the arm farthest? | Ease-out | At p = 0.5 it is at 0.75, ahead of 0.5 and 0.25. |
| 2 | Which curve ends first? | All end together | Every curve reaches 1 at p = 1. |
| 3 | Which curve is fastest at the very end? | Ease-in | Its slope is greatest at p = 1. |

The learner can set the duration: min 0.2, max 3.0, step 0.2, default 1.0 seconds.

**Provenance:** The formulas are the code in the section "Easing".

**Rules:** All four arms start together and run once per request. Curves are not labeled by name until matched. The graph marks the current progress while an arm moves.

**Learner Activity:**

1. The learner plays each lettered arm and assigns one graph to it.
2. The names are revealed.
3. The learner answers the three questions, then changes the duration and replays.

**Feedback:** Matching: two attempts, then the answers are shown. Correct: "Matched." Incorrect: "Watch where the arm is slowest, and find the flat part of a graph." Questions: one attempt each, with the Why text. A count of correct answers is shown.

**Starting State:** Four arms rest at 0 degrees beside four unnamed graphs. The question on screen is "Which graph is moving which arm?"

**Chapter Anchors:** The arm moves from 0 to 125 degrees. Every curve starts at 0 and ends at 1.
</details>

## Principles That Make It Feel Alive

In *The Illusion of Life*, published in 1981, Disney animators Frank Thomas and Ollie Johnston described twelve **principles of animation** that their studio had developed. Timing, slow in and slow out, and several others on that list are exactly what you need for a mascot. Use them in small doses. A textbook character is there to help a reader, and not to audition.

### Squash and Stretch

**Squash and stretch** is changing a shape to show weight and softness: a ball flattens when it lands and lengthens as it flies. The key rule is to keep the apparent amount of stuff the same, so a shape that gets shorter also gets wider. In code, if the vertical scale is 0.8, the horizontal scale is about \( 1 / 0.8 = 1.25 \). Bounce, being a ball, was born for this. Slate is a stiff board whose squareness is part of their identity, so Slate keeps it to a slight squish of the shoes.

### Anticipation

**Anticipation** is a small movement in the opposite direction just before the main one. You bend your knees before you jump and pull your arm back before you throw. It tells the eye where to look, so the main action is not missed. For Slate, the clapper opens a little wider for a tenth of a second before it snaps shut. Without it, the clap happens before anyone is watching.

### Follow-Through

**Follow-through** means that movement does not stop all at once. When the main body stops, loose or trailing parts keep going for a moment and then settle. Slate's arm stops at the top of a wave, and the hand carries on a few degrees and returns. A robot stops everything on the same frame, which is correct for a robot and odd for everybody else.

Worked example: the arm reaches 125 degrees at 0.40 seconds. The hand, turning at the wrist, reaches a bend of 12 degrees at 0.48 seconds and settles back to 0 by 0.60. The whole effect is three extra keyframes on one part.

### Overlapping Action

**Overlapping action** means that different parts move on different schedules. They start at different times, move at different rates, and finish at different times. It is the wider idea, and follow-through is what you see at the end of it.

The recipe is to offset the keys. When Slate turns to point, let the eyes move first, then the board tilt, then the arm, then the hand, each starting 50 to 100 milliseconds after the one before:

| Part | Starts (seconds) | Finishes (seconds) |
|---|---|---|
| Eyes | 0.00 | 0.12 |
| Body tilt | 0.08 | 0.35 |
| Arm | 0.14 | 0.45 |
| Hand | 0.22 | 0.55 |

Start all four at 0.00 and end them all at 0.45, and Slate looks like a single cardboard cutout being tipped. That is called **twinning** when the two arms do it in mirror image, and it is worth avoiding too.

### Motion Arcs

A **motion arc** is the curved path that a moving part follows. Limbs turn around joints, so hands, heads, and feet naturally travel in curves. If you slide a hand in a straight line from hip to shoulder, the arm seems to shrink and grow along the way, because the distance to the shoulder keeps changing.

The fix is to animate the **angle** at the joint rather than the position of the hand. Worked example: with a shoulder-to-hand length of 100 pixels, an arm at angle \( \theta \) from straight down puts the hand \( 100 \sin\theta \) pixels out and \( 100 \cos\theta \) pixels below the shoulder. At 0 degrees the hand is at (0, 100), at 45 degrees near (71, 71), and at 90 degrees at (100, 0). Every point is exactly 100 pixels from the shoulder. The straight-line halfway point, (50, 50), would be only about 71 pixels away.

!!! mascot-encourage "A Little Trigonometry, Gently"
    ![Slate giving a thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If sines and cosines bring back a difficult Tuesday, relax. When you rotate a shoulder in the browser, the arc comes for free. The numbers above only show why rotating beats sliding.

### Secondary Action

A **secondary action** is a smaller movement that supports the main one. While Slate points (the main action), their eyebrows lift and their clapper tips open a little. It adds meaning, so it must agree with the main action and stay quieter than it. Test it by asking which movement a viewer would describe afterward. If the answer is the eyebrows, the eyebrows have staged a takeover.

Worked example: Slate points at a diagram over 0.35 seconds. The secondary action is an eyebrow lift of a few units that starts 0.05 seconds after the arm and finishes with it. Remove it and the point still makes sense, which is how you know it is secondary. Replace it with a hop and the reader watches the hop, which is how you know you have overdone it.

### Staging

**Staging** is presenting an idea so that it is unmistakable. It covers where the character stands, which way they look, what else is moving, and how clear the shape of the pose is. The working rule is **one idea at a time**. When Slate points at a diagram, the diagram should not also be animating, and Slate's pointing hand should stick out from the body where the silhouette shows it.

Worked example: compare two versions of "look at the hinge." In the first, Slate holds a pointing hand in front of their own indigo frame, where it is lost against the body, while the clapper flaps. In the second, the arm extends out to the side, clear of the board, the eyes look at the hinge, and everything else holds still. The second reads at thumbnail size.

### Exaggeration

**Exaggeration** is pushing a movement or expression further than life so that it reads clearly. Small characters on small screens need it: an eyebrow raised by one pixel communicates nothing. Exaggerate the thing that carries the message, such as a wider mouth for a shout, and leave the rest alone. When everything is exaggerated, nothing stands out.

### Character Appeal

**Character appeal** is the quality that makes viewers want to watch a character. It does not mean cute. A villain can have appeal. It comes from a clear silhouette, a simple design, a readable face, and a consistent personality, which is to say the character identity you listed in [Chapter 1](../01-meet-the-talking-mascot/index.md). Appeal is why readers forgive a mascot with only three movements and tire quickly of one with thirty random ones.

#### Diagram: Name That Principle Poster

<iframe src="../../sims/animation-principles-poster/main.html" width="100%" height="767px" scrolling="no" title="Interactive poster: Name That Principle Poster"></iframe>

[View Poster Fullscreen](../../sims/animation-principles-poster/main.html){ .md-button }

<details markdown="1">
<summary>Name That Principle Poster</summary>
Type: infographic
**sim-id:** animation-principles-poster<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>

**Learning Objective:** The learner will classify eight short mascot movements by the animation principle each one shows.

**Prerequisites:** squash and stretch, anticipation, follow-through, overlapping action, motion arcs, secondary action, staging, exaggeration (all defined in the section "Principles That Make It Feel Alive" above).

**Evidence of Mastery:** For each of eight movements the learner chooses a principle. A choice is correct when it matches the answer column. Mastery is 7 of 8 correct on the first attempt.

**Misconceptions:** (1) Follow-through and overlapping action are unrelated. (2) Secondary action is any second thing that moves. (3) Anticipation means waiting.

**Instructional Rationale:** Naming the principle from a movement, rather than from its definition, shows that the learner recognizes it.

**Content:**

Each card plays once on request and has a text description, so it works without motion.

| # | Movement | Correct principle | Why (shown as feedback) |
|---|---|---|---|
| 1 | Bounce flattens and widens on landing | Squash and stretch | The shape changes while its amount stays the same. |
| 2 | Slate dips slightly before jumping | Anticipation | A small opposite move comes first. |
| 3 | Slate's hand carries past the arm's stop and returns | Follow-through | A trailing part keeps going, then settles. |
| 4 | Eyes, body, arm, and hand start one after another | Overlapping action | Parts move on different schedules. |
| 5 | Slate's hand travels a curve around the shoulder | Motion arcs | Turning at a joint makes a curved path. |
| 6 | Eyebrows lift while Slate points | Secondary action | A smaller movement supports the main one. |
| 7 | Everything else holds still while Slate points clear of the body | Staging | The one idea is unmistakable. |
| 8 | Slate's mouth opens far wider than life on "Action!" | Exaggeration | The movement is pushed so it reads. |

**Provenance:** The principles are from this chapter. The movements were written for this poster.

**Rules:** Each principle is the answer exactly once, and the sim does not say so. With reduced motion requested, each card shows its start and end pictures side by side.

**Learner Activity:**

1. The learner selects a card and plays it.
2. The learner chooses the principle.
3. The poster shows the reason.
4. After eight cards, the learner replays any that were missed.

**Feedback:** Eight cards in any order, one attempt each. Correct: "That's the one." plus the Why text. Incorrect: "Play it again and watch what moves first and last." plus the correct principle and Why text. A count "Correct: n of 8" is shown.

**Starting State:** Eight cards are shown at rest. The question on screen is "What is the animator doing here?"

**Chapter Anchors:** none
</details>

## Doing More With Less

### Held Poses

A **held pose** is a drawing that stays on screen, unchanged, long enough for the viewer to read it. It is the opposite of a transition, and good animation needs both. The movement says "something is changing," and the hold says "here is what it means."

Worked example: Slate raises both hands for a warning. The rise takes 0.25 seconds. If the arms start down immediately, the reader sees a flail. Hold them up for 1.2 seconds, and the reader sees a warning. In keyframes, a hold is two keys with the same values:

| Time (seconds) | Arm angle | Meaning |
|---|---|---|
| 0.00 | 0 | At rest |
| 0.25 | 110 | Arms arrive |
| 1.45 | 110 | Same values, so this is a hold |
| 1.80 | 0 | Arms return |

Holds are also free. They need no new drawings and no thought from the reader's computer.

### Limited Animation

**Limited animation** is a style that gets the most from the fewest drawings. It holds poses, reuses parts, moves only what needs to move, and lets the voice carry much of the performance. Television studios such as Hanna-Barbera used it to make weekly cartoons on tight budgets. A character could stand perfectly still while only the mouth moved.

It suits a textbook for four reasons:

- **Small files.** Fewer parts and drawings mean less to download.
- **Less distraction.** Only the meaningful thing moves, which is coherence and signaling at work.
- **Less labor.** One person can make it.
- **Easier repair.** Changing a line means changing data, not redrawing.

Compare a ten-second line done two ways at 24 fps. Drawing every frame needs 240 drawings. A limited approach might use one body, nine mouth shapes, two eye states, and two arm poses, about a dozen pieces, recombined as the line plays.

Worked example: in a warning clip, the body holds, the arms move once into the raised pose and stay there, and only the mouth and eyelids change while Slate speaks. Three things move in total, and one of them moves once. A viewer reads this as a character talking seriously, and not as a character who forgot to move.

### Idle Motion

**Idle motion** is the small, repeating movement of a character who is not doing anything in particular: breathing, blinking, a slight shift of weight. During a clip it keeps a character from looking frozen between gestures, as if the video had stalled.

Keep it small. A breath might change the body height by 1 percent over about 3 or 4 seconds. Vary the gaps between blinks, because a blink exactly every 3 seconds reads as a clock. Do not let two cycles line up perfectly.

In this book, idle motion lives **only inside a clip the reader has started**. Before Play and after the end, the mascot is a still picture. A character breathing quietly beside a paragraph is precisely the decoration that competes for attention in [Chapter 2](../02-learning-research/index.md).

!!! mascot-warning "Stop Me When the Scene Ends"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Idle loops are usually written to run forever, so they keep running after the voice stops. Tie the loop to the clip, and cancel it on pause, stop, and end. An actor who keeps fidgeting after "cut" is a problem for everyone.

Worked example: a 1 percent breath on a character drawn 200 pixels tall is a change of 2 pixels. That is enough to notice over a few seconds and not enough to pull the eye from a sentence. In code, the height scale follows a gentle wave of the clip time, `1 + 0.01 * Math.sin(2 * Math.PI * t / 4)`, where `t` is in seconds and 4 is the length of one breath.

#### Diagram: Idle Motion Tuning Bench

<iframe src="../../sims/idle-motion-bench/main.html" width="100%" height="660px" scrolling="no" title="Interactive MicroSim: Idle Motion Tuning Bench"></iframe>

[Run Idle Motion Tuning Bench Fullscreen](../../sims/idle-motion-bench/main.html){ .md-button }

<details markdown="1">
<summary>Idle Motion Tuning Bench</summary>
Type: microsim
**sim-id:** idle-motion-bench<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>

**Learning Objective:** The learner will assess whether each of six idle motion settings is lifelike, lifeless, or distracting.

**Prerequisites:** idle motion, held pose, limited animation (defined in the sections above).

**Evidence of Mastery:** For six presets the learner chooses Lifeless, Lifelike, or Distracting. A choice is correct when it matches the answer column. Mastery is 5 of 6 correct on the first attempt. Adjusting the controls is exploration, not evidence.

**Misconceptions:** (1) More movement makes a character more alive. (2) Regular timing looks natural.

**Instructional Rationale:** Judging contrasting settings while a short paragraph sits beside the character lets the learner feel the competition for attention.

**Content:**

| # | Breath (height change, %) | Breath period (s) | Blink gap (s) | Correct verdict | Why (shown as feedback) |
|---|---|---|---|---|---|
| 1 | 0 | none | never | Lifeless | A character that never changes looks frozen. |
| 2 | 1 | 4 | 2 to 6, varied | Lifelike | Small and irregular. |
| 3 | 8 | 1 | 2 to 6, varied | Distracting | A large, fast breath pulls the eye. |
| 4 | 1 | 4 | exactly 0.5 | Distracting | Constant blinking looks like a signal. |
| 5 | 0 | none | 2 to 6, varied | Lifelike | Blinks alone are enough to seem awake. |
| 6 | 5 | 0.5 | exactly 1.0 | Distracting | Fast, regular motion competes with reading. |

Controls for free exploration: breath height change min 0, max 8, step 1, default 1, percent; breath period min 1, max 6, step 1, default 4, seconds; blinking on or off, default on.

**Provenance:** The values are illustrative and were written for this sim. The sim labels them as such.

**Rules:** Nothing moves until the learner starts a preset. A preset runs for 8 seconds and stops. Verdicts are design judgments for a character beside text, and the sim says so.

**Learner Activity:**

1. The learner starts a preset and reads the paragraph beside Slate while it runs.
2. The learner chooses a verdict.
3. After six presets, the learner tunes a setting of their own.

**Feedback:** Six presets in a fixed order, one attempt each. Correct: "Agreed." plus the Why text. Incorrect: "Try reading the paragraph again while it runs." plus the correct verdict and Why text. A count "Correct: n of 6" is shown.

**Starting State:** Slate is still and preset 1 is ready. The question on screen is "Alive, asleep, or annoying?"

**Chapter Anchors:** A lifelike breath is about 1 percent over 3 to 4 seconds. Blink gaps vary.
</details>

### Pose-to-Pose Animation

There are two classic ways to plan a movement. In **straight-ahead animation**, you draw frame 1, then frame 2, then frame 3, discovering the movement as you go. It can be lively and surprising, and the character can quietly change size on the way. In **pose-to-pose animation**, you first draw the important poses, check that they work, and then fill in between them.

Pose-to-pose is the method for mascots. It is predictable, it keeps the character on model, it lets you set each pose's time to match a word, and it is exactly what keyframes and computed in-betweens do. Here is the plan for a short line, "Watch my lips!":

1. **Key poses:** rest, hand pointing at mouth, rest.
2. **Holds:** hold the point while "lips" is spoken.
3. **Timing:** the hand arrives as *lips* begins.
4. **In-betweens:** ease-out on the way up, ease-in-out on the way down.
5. **Then add** one blink and a small eyebrow lift as secondary action.

## Three Levels of Mascot Animation

The **three animation levels** are three ways to build a talking mascot, in order of effort. You can stop at whichever one does the job.

| Level | How it works | Best for | Effort |
|---|---|---|---|
| **1. Pose swap** | Switch between still pictures, with small bobs, tilts, and fades | Quick promos and short tips | An afternoon at most |
| **2. Hybrid** | Keep the original picture, cover the painted mouth and eyes, draw moving ones on top | Characters with fur, shading, or texture | Moderate |
| **3. Full vector rig** | Every part is a shape that can move or change form | Frequently used characters with many gestures | Highest |

Worked example: which level for each job? A 15-second promo due tomorrow calls for level 1. Bailey's textured fur, which would be painful to trace, points to level 2. Slate, flat-colored and appearing in every chapter, is worth level 3. The decision turns on how often the character appears and how hard the art is to separate, not on which level sounds most impressive.

!!! mascot-tip "Start One Level Lower"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Build the pose swap version of a clip first, even if you plan a full rig. It takes minutes, and it shows whether the script and timing work before you spend a weekend on my elbows.

### Pose Swap Animation

**Pose swap animation** replaces one whole picture with another at chosen times, using the [seven standard poses](../01-meet-the-talking-mascot/index.md) you already have. You built the smallest possible one in Chapter 1 with a button.

A pose swap has no in-betweens, since the pictures are unrelated drawings. Three cheap tricks soften the jump: a short **fade**, a small **bob** (a quick dip and recovery) on the swap, and a slight **tilt**. Timing the swap to a stressed word does more than any of them.

```js
const cues = [
  { time: 0.0, pose: "neutral" },
  { time: 0.8, pose: "welcome" },
  { time: 2.4, pose: "tip" },
  { time: 4.0, pose: "celebration" }
];

function poseAt(t) {
  return cues.filter(c => c.time <= t).at(-1).pose;
}
```

The list above says when each pose begins, in seconds. The function `poseAt` keeps every cue that has already started and returns the pose from the last one, so `poseAt(3)` gives `"tip"`. Because the answer depends only on the time, you can jump to any moment and get the right picture.

#### Diagram: Pose Swap Storyboard

<iframe src="../../sims/pose-swap-storyboard/main.html" width="100%" height="770px" scrolling="no" title="Interactive MicroSim: Pose Swap Storyboard"></iframe>

[Run Pose Swap Storyboard Fullscreen](../../sims/pose-swap-storyboard/main.html){ .md-button }

<details markdown="1">
<summary>Pose Swap Storyboard</summary>
Type: microsim
**sim-id:** pose-swap-storyboard<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Create<br/>
**Bloom Verb:** design<br/>

**Learning Objective:** The learner will design a pose swap sequence for a six-second spoken line that meets four stated checks.

**Prerequisites:** pose swap animation, held pose, timing, the seven standard poses (defined in this chapter and Chapter 1).

**Evidence of Mastery:** The learner builds a list of cues and submits it. The sequence passes when all four checks are met. Mastery is a passing sequence; the number of submissions is recorded.

**Misconceptions:** (1) Changing pose more often is more lively. (2) The pose may be chosen without regard to the words.

**Instructional Rationale:** Designing under explicit constraints turns the ideas of holding, timing, and pose purpose into choices.

**Content:**

The line, with the start time of each phrase: "Hi there." (0.5 s), "Here is a shortcut." (2.0 s), "Now you can do it!" (4.2 s). Total length 6.0 s. Poses: the seven standard poses, using images copied from docs/img/mascot/.

Checks:

| # | Check | Message when failed |
|---|---|---|
| 1 | Every pose the learner adds is held at least 1.0 s | "That pose flashed past. Hold it longer." |
| 2 | A welcome pose starts within 0.2 s of 0.5 s | "Say hello when you say hello." |
| 3 | A tip pose starts within 0.2 s of 2.0 s | "The shortcut needs its gesture." |
| 4 | A celebration pose starts within 0.2 s of 4.2 s | "The reader did it. Celebrate on the word." |

Cue times: min 0.0, max 5.0, step 0.1 seconds. The sequence starts with neutral at 0.0.

**Provenance:** The line was written for this sim. Pose jobs come from Chapter 1.

**Rules:** A pose lasts from its cue to the next cue or to 6.0 s. The opening neutral is not checked for length, because the first line starts at 0.5 s. Tolerances are inclusive. The preview runs once on request and shows the words as captions. No sound is used.

**Learner Activity:**

1. The learner adds cues by choosing a pose and a start time.
2. The learner previews the sequence with captions.
3. The learner submits, and each check is marked.
4. The learner revises and resubmits.

**Feedback:** Unlimited attempts. All checks met: "That's a take!" Otherwise the message for each failed check.

**Starting State:** Only the neutral cue at 0.0 s is present. The question on screen is "Can you storyboard this line?"

**Chapter Anchors:** Pose swap uses the seven standard poses.
</details>

## Worked Take: One Line From Plan to Pose

Here is the whole chapter applied to a single line: Slate says, "Look at the hinge." The recording (which you will learn to make in [Chapter 12](../12-generating-speech-with-ai/index.md)) puts *look* at 0.60 seconds and *hinge* at 1.20 seconds, and ends at 1.70. The times are made up for the example.

**Step 1: Stage it.** One idea: the hinge. Slate will point to it with the arm on the hinge side, held clear of the board. Nothing else in the diagram moves.

**Step 2: Find the moments that matter.** The hand should be fully up as *hinge* is spoken, and the eyes should get there first, around *look*.

**Step 3: Plan backward.** The arm needs 0.35 seconds to rise, so it starts at \( 1.20 - 0.35 = 0.85 \) seconds. A small anticipation, a dip of 8 degrees the other way, takes the 0.10 seconds before that.

**Step 4: Block the keys and choose the easing** that carries the movement *into* each key:

| Time (s) | Arm angle | Eyes | Easing into this key | Principle at work |
|---|---|---|---|---|
| 0.00 | 0 | Forward | None | Rest |
| 0.60 | 0 | At hinge | None for the arm | Eyes lead: overlapping action |
| 0.75 | 0 | At hinge | Hold | Stillness lets the eye arrive |
| 0.85 | -8 | At hinge | Ease-out | Anticipation |
| 1.20 | 135 | At hinge | Ease-out | Timing to the word, along an arc |
| 1.90 | 135 | At hinge | Hold | Held pose |
| 2.30 | 0 | Forward | Ease-in-out | Return to rest |

**Step 5: Check one in-between.** Halfway through the rise, at 1.025 seconds, \( p = 0.5 \). Ease-out turns that into 0.75, so the angle is \( -8 + (135 - (-8)) \times 0.75 \), or about 99 degrees. The arm has covered most of the distance in half of the time and spends the rest settling onto its target.

**Step 6: Count the cost.** The plan moves two parts, the eyes and one arm, with seven rows of data. It needs no new drawings once the character has those parts. That is limited animation doing its job.

Play the plan in your head and then cut something. If the anticipation makes the point feel fussy in a quiet study page, remove that one row. Keys make experiments cheap.

## Before You Go

- Motion is something the viewer's brain builds from **frames**, when changes are quick and small enough.
- **Frame rate** controls smoothness. **Duration** controls speed.
- **Keyframes** say where the story turns, and **in-betweens** fill the gaps.
- **Timing** says how long. **Spacing** and **easing** say how the distance is shared, and an **easing curve** draws it.
- Anticipation, follow-through, overlap, arcs, and secondary action add life. **Staging** keeps it clear.
- **Holds** and **limited animation** save work and attention. **Idle motion** belongs inside a playing clip.
- Plan **pose to pose**, and pick the lowest of the **three levels** that does the job.

### Take Two: Try It Yourself

Plan a movement in which Slate notices a mistake and warns about it. Write a keyframe table with times and arm angles, choose an easing for each gap, mark one hold, and add one anticipation and one secondary action.

??? question "Check your plan"
    One reasonable answer: eyes move first (0.00 to 0.12 s), a slight lean back as anticipation (to 0.20 s), both arms rise with ease-out (0.20 to 0.45 s, 0 to 110 degrees), hold until 1.70 s, then return with ease-in-out by 2.10 s, with eyebrows tilting as the secondary action. Yours may differ. Check that the hold is long enough to read and that the reader could name the one idea.

You can now describe a movement precisely. To perform it, you need a character made of parts that can move separately, and [Chapter 4](../04-svg-graphics-for-characters/index.md) shows how to draw those parts in code.

!!! mascot-celebration "Scene Complete"
    ![Slate jumping with both arms raised among pieces of confetti](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now block a movement with keyframes, work out any in-between, choose an easing for a reason, and hold a pose long enough to be understood. My arm thanks you for animating the angle and not sliding the hand.

[See Annotated References](./references.md)
