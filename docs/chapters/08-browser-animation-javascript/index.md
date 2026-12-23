---
title: "Browser Animation with JavaScript"
description: "Brings a rig to life with JavaScript using animation loops, easing functions, path morphing, and motion blending, and compares popular animation libraries."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 12:00:42"
version: 1.11
---

# Browser Animation with JavaScript

## Summary

This chapter brings a rig to life with JavaScript using animation loops, easing functions, path morphing, and motion blending, and compares popular animation libraries. It shows how to base movement on elapsed time so that a mascot moves at the same speed on every computer. It also covers performance and what library licenses allow. After this chapter, students will be able to animate and blend the parts of a rig and choose a library when one is needed.

## Concepts Covered

This chapter covers the following 24 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Animation Loop | 74 |
| RequestAnimationFrame | 73 |
| Elapsed Time | 71 |
| Frame Independence | 56 |
| Linear Interpolation | 134 |
| Easing Functions | 92 |
| CSS Keyframe Animation | 5 |
| CSS Transitions | 1 |
| Web Animations API | 4 |
| Spring Motion | 1 |
| Path Morphing | 20 |
| Transform Animation | 32 |
| Time-Based Drawing | 55 |
| Animation Timeline | 19 |
| Motion Blending | 21 |
| Weighted Blending | 16 |
| State Machines | 2 |
| Animation Libraries | 3 |
| Anime.js Library | 1 |
| Animation Performance | 1 |
| Open-Source Licenses | 26 |
| Free but Proprietary Software | 3 |
| GSAP Library | 1 |
| Rive Editor | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 3: Principles of Animation](../03-principles-of-animation/index.md)
- [Chapter 4: SVG Graphics for Characters](../04-svg-graphics-for-characters/index.md)
- [Chapter 6: Tracing Pictures into Vector Paths](../06-tracing-pictures-to-paths/index.md)
- [Chapter 7: Rigging a Two-Dimensional Character](../07-rigging-a-character/index.md)

---

!!! mascot-welcome "Action!"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Your rig is built and patiently doing nothing. This chapter gets it moving smoothly, at the same speed on an old classroom laptop as on your new one. Sound and picture, together!

You know JavaScript. What is new here is thinking about movement: a picture as a function of time. [Chapter 7](../07-rigging-a-character/index.md) gave you numbers that pose a rig, and [Chapter 3](../03-principles-of-animation/index.md) gave you the animator's words for changing them well.

## The Heartbeat

### Animation Loop

An **animation loop** is code that runs repeatedly, each time working out what the mascot should look like *now* and drawing it. Each pass produces one frame. A loop has three jobs: read the time, calculate the pose, apply it. Keeping them separate makes every later technique a change to the middle job only.

A tempting first attempt is `setInterval(draw, 16)`, hoping for about 60 frames a second. The timer knows nothing about the screen. It can fire between refreshes, drift, and keep running in a hidden tab. Browsers provide something better.

### RequestAnimationFrame

**`requestAnimationFrame`** asks the browser to call your function just before it next repaints. You ask again from inside the function, which makes a loop. The browser passes a timestamp in milliseconds.

The code below starts a loop, hands each frame's time to a `draw` function, and can stop it. The `id` it keeps is what `cancelAnimationFrame` needs.

```javascript
let id = null;

function frame(now) {
  draw(now);
  id = requestAnimationFrame(frame);
}

function start() { if (id === null) id = requestAnimationFrame(frame); }
function stop()  { cancelAnimationFrame(id); id = null; }
```

The check in `start` matters. Without it, pressing Play twice starts two loops that both move the arm. Browsers usually pause these callbacks in background tabs, which saves battery and also means the gap between two frames can be large.

Worked example: a 60 Hz screen calls `frame` about every 16.7 ms, and a 120 Hz screen about every 8.3 ms. Your function runs twice as often on the second. Keep that in mind for the next two sections.

### Elapsed Time

**Elapsed time** is how long the animation has been running: the current timestamp minus the starting one. It is the number every movement should be calculated from.

```javascript
let startTime = null;
function draw(now) {
  if (startTime === null) startTime = now;
  const t = (now - startTime) / 1000;   // seconds since Play
  arm.setAttribute('transform', `rotate(${waveAngle(t)} 158 122)`);
}
```

Here `t` is in seconds, and `waveAngle` is any function that turns a time into an angle. Because the pose depends only on `t`, you can draw the frame for 2.5 seconds at any moment without playing the first 2.5.

Worked example: `waveAngle` returns \(-110 + 20\sin(2\pi \cdot 2t)\), a wave of two cycles per second around a raised position. At \(t = 0\) it gives \(-110\). At \(t = 0.125\), a quarter cycle, it gives \(-90\). Pausing is equally simple: remember `t`, and on resume set the start time to `now - t * 1000`.

!!! mascot-thinking "Ask What Time It Is, Not What Happened"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A mascot that adds a little to its angle every frame only knows its history. A mascot that calculates its angle from the clock can jump to any moment. That one difference later buys you scrubbing, audio sync, and video rendering.

### Frame Independence

**Frame independence** means that movement takes the same real time regardless of how often frames are drawn. The mistake that breaks it looks harmless:

```javascript
angle += 2;                          // 2 degrees per frame: 120 per second at 60 Hz, 240 at 120 Hz
angle += 120 * (now - last) / 1000;  // 120 degrees per second on any screen
```

The second line scales the step by the time since the last frame. Calculating from elapsed time, as above, is better still, since small errors cannot accumulate.

Worked example: a 90-degree arm raise written as 3 degrees per frame takes 30 frames. That is 0.5 s at 60 frames a second, 0.25 s at 120, and 1.0 s on a struggling machine at 30. If a voice clip says "look here" 0.5 s in, only one of those readers sees the arm arrive on cue.

#### Diagram: The Great Beaver Race

<iframe src="../../sims/frame-independence-race/main.html" width="100%" height="765px" scrolling="no" title="Interactive MicroSim: The Great Beaver Race"></iframe>

[Run The Great Beaver Race Fullscreen](../../sims/frame-independence-race/main.html){ .md-button }

<details markdown="1">
<summary>The Great Beaver Race</summary>
Type: microsim
**sim-id:** frame-independence-race<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/search-microsims/tree/main/docs/sims/animation-control-panel<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>

**Learning Objective:** The learner will compare the arrival times of frame-counted and time-based movement at three frame rates.

**Prerequisites:** animation loop, elapsed time, frame independence, frames per second (defined above and in Chapter 3).

**Evidence of Mastery:** For 30 and 120 frames per second the learner predicts each runner's finishing time before the race. A prediction is correct within ±0.2 s. Mastery is 4 of 4.

**Misconceptions:** The same code moves at the same speed everywhere.

**Instructional Rationale:** Committing a time before watching turns the per-frame arithmetic into something the learner has to carry out.

**Content:** Two beaver runners cross 600 units. Runner A moves 5 units per frame. Runner B moves according to elapsed time at 300 units per second. Simulated frame rates: 30, 60, 120. Displayed for each: frames drawn, elapsed time, position.

**Provenance:** Illustrative values chosen so both runners tie at 60 frames per second (2.0 s).

**Rules:** Finish time of A = 600 / (5 × fps): 4.0 s at 30, 2.0 s at 60, 1.0 s at 120. B always takes 2.0 s. The simulated frame rate controls how often positions update, independent of the real screen.

**Learner Activity:**

1. Run the race at 60 and see a tie.
2. Predict both times at 30, then run. Repeat at 120.
3. Notice that B moves in bigger jumps at 30 but arrives on time.

**Feedback:** One attempt per prediction. Correct: "Right on cue." Incorrect: "Runner A needs 120 frames; divide by the frame rate. Runner B only reads the clock."

**Starting State:** Both at the start, 60 selected, not running. The question on screen is "Same code, different computers. Who wins?"

**Chapter Anchors:** Frame counting changes speed with frame rate; elapsed time does not.
</details>

## Getting From Here to There

### Linear Interpolation

**Linear interpolation**, usually called **lerp**, finds a value part of the way between two others. It is the arithmetic behind every [in-between](../03-principles-of-animation/index.md).

\[ \text{lerp}(a, b, p) = a + (b - a)\,p \]

Here \(a\) is the starting value, \(b\) the ending value, and \(p\) the **progress**, from 0 at the start to 1 at the end.

```javascript
const lerp  = (a, b, p) => a + (b - a) * p;
const clamp = p => Math.min(1, Math.max(0, p));
```

`clamp` holds progress between 0 and 1, so a late frame cannot overshoot. Progress usually comes from time: \(p = (t - t_{start}) / duration\).

Worked example: raise the arm from 0 to \(-110\) degrees, starting at \(t = 1.0\) s and lasting 0.4 s. At \(t = 1.1\), progress is \(0.1 / 0.4 = 0.25\), so the angle is \(0 + (-110 - 0)(0.25) = -27.5\). At \(t = 1.3\) progress is 0.75 and the angle is \(-82.5\). At \(t = 2.0\) the raw progress is 2.5, clamped to 1, and the arm rests at \(-110\).

The same function moves positions, opacities, colors (one channel at a time), and every number in a matched mouth path. One tiny function does a large share of the work in this book.

| Progress \(p\) | 0 | 0.25 | 0.5 | 0.75 | 1 |
|---|---|---|---|---|---|
| Arm angle | 0 | -27.5 | -55 | -82.5 | -110 |

Equal steps in time give equal steps in angle. That is constant speed, and constant speed looks mechanical.

**Worked example: one function, three kinds of value.** A point is two numbers and a color is three, so interpolate each number separately with the same progress.

```javascript
const lerpArray = (a, b, p) => a.map((v, i) => lerp(v, b[i], p));

lerpArray([178, 162], [190, 90], 0.5);          // [184, 126], a position
lerpArray([255, 152, 0], [255, 243, 220], 0.5); // [255, 197.5, 110], a color
```

The first result is the point halfway between the hand's two positions. The second is halfway between Slate's orange and cream. Round color channels before using them.

Interpolating a position this way moves in a straight line. A hand on a real arm moves in an arc, so for limbs interpolate the *angle* and let the rotation produce the position.

Angles have one trap of their own. Going from 350 degrees to 10 degrees by plain lerp turns 340 degrees the long way around. To take the short way, work out the difference first:

```javascript
const lerpAngle = (a, b, p) => a + (((b - a + 540) % 360) - 180) * p;
lerpAngle(350, 10, 0.5);   // 360, which is the same direction as 0
```

For joints with a limited range, such as Slate's shoulder, plain `lerp` is the safer choice, because the short way could pass through the forbidden side.

Sometimes you need the question backward: a value is known and you want its progress. That is \(p = (v - a) / (b - a)\), often called *inverse lerp*. At an angle of −82.5 on a path from 0 to −110, \(p = 0.75\).

### Easing Functions

An **easing function** reshapes progress before you interpolate. It takes a number from 0 to 1 and returns another, so that movement can start gently, end gently, or overshoot. It is the code form of an [easing curve](../03-principles-of-animation/index.md).

```javascript
const easeIn    = p => p * p * p;
const easeOut   = p => 1 - (1 - p) ** 3;
const easeInOut = p => p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
const backOut   = p => 1 + 2.70158 * (p - 1) ** 3 + 1.70158 * (p - 1) ** 2;

const angle = lerp(0, -110, easeOut(clamp(p)));
```

The pattern never changes: clamp, ease, lerp. `easeIn` starts slowly, `easeOut` settles slowly, `easeInOut` does both, and `backOut` overshoots the target before coming back.

Worked example: at \(p = 0.25\), linear gives 0.25, `easeOut` gives \(1 - 0.75^3 = 0.578\), and `easeIn` gives 0.016. Multiplied by \(-110\), the arm is at \(-27.5\), \(-63.6\), or \(-1.7\) degrees at the very same instant.

| Movement | Easing | Why |
|---|---|---|
| Arm arriving at a point | ease out | Quick response, gentle stop |
| Head tilt and back | ease in-out | Calm, no jolt |
| Celebration jump | back out | A little overshoot feels springy |
| Mouth during speech | linear or very gentle | Timing matters more than style |

!!! mascot-tip "When in Doubt, Ease Out"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    For a gesture, try ease out first. It answers the cue at once and lands softly. A slow start reads as if I had to think about whether to wave.

Here are the four functions at five moments, so you can see their characters as numbers:

| \(p\) | Linear | Ease in | Ease out | Ease in-out | Back out |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0.25 | 0.25 | 0.02 | 0.58 | 0.06 | 0.82 |
| 0.5 | 0.50 | 0.13 | 0.88 | 0.50 | 1.09 |
| 0.75 | 0.75 | 0.42 | 0.98 | 0.94 | 1.06 |
| 1 | 1 | 1 | 1 | 1 | 1 |

Every column starts at 0 and ends at 1, so easing never changes where a movement begins or finishes. It changes only *when* the distance is covered. Back out goes past 1 and returns, which is the overshoot.

**Worked example: check the overshoot against the joint.** A celebration raises the arm from 0 to −140 with `backOut`. The curve peaks at about 1.10, so the arm reaches \(-140 \times 1.10 = -154\) degrees. The shoulder's range ends at −150. A clamp on the joint would flatten the top of the bounce into a visible stall. Aim a little short, at −135, and the peak stays around −149, inside the range with the spring intact.

You can also apply an easing to a morph or a fade, not only an angle, because it acts on progress before any value is involved. Keep the functions in one small module, name each movement's easing in your timeline data, and the whole character can be retuned without touching the player.

#### Diagram: Progress Bender

<iframe src="../../sims/lerp-easing-calculator/main.html" width="100%" height="748px" scrolling="no" title="Interactive MicroSim: Progress Bender"></iframe>

[Run Progress Bender Fullscreen](../../sims/lerp-easing-calculator/main.html){ .md-button }

<details markdown="1">
<summary>Progress Bender</summary>
Type: microsim
**sim-id:** lerp-easing-calculator<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>

**Learning Objective:** The learner will calculate an arm angle from a time, using clamping, an easing function, and linear interpolation, to within 1 degree.

**Prerequisites:** linear interpolation, progress, clamp, easing functions (defined above).

**Evidence of Mastery:** The learner types the angle for four problems. Correct is within ±1 degree. Mastery is 3 of 4.

**Misconceptions:** (1) Easing changes the start or end value. (2) Progress can exceed 1.

**Instructional Rationale:** Carrying the three steps out by hand, then watching the arm confirm them, links the formula to the motion.

**Content:** A rig arm, a progress readout, and the four function definitions from this chapter.

| # | a | b | start (s) | duration (s) | t (s) | easing | answer (degrees) |
|---|---|---|---|---|---|---|---|
| 1 | 0 | -110 | 1.0 | 0.4 | 1.1 | linear | -27.5 |
| 2 | 0 | -110 | 1.0 | 0.4 | 1.1 | ease out | -63.6 |
| 3 | 0 | -110 | 1.0 | 0.4 | 2.0 | ease in | -110 |
| 4 | -30 | -90 | 0.0 | 1.0 | 0.5 | ease in-out | -60 |

**Provenance:** Computed from the Rules; problem 1 and 2 repeat the chapter's worked examples.

**Rules:** p = (t - start) / duration, clamped to 0 to 1; angle = a + (b - a) × ease(p). Functions as printed in the chapter.

**Learner Activity:** 1. Read a problem. 2. Type an angle. 3. Check; the arm moves to that time. 4. After four problems, change the easing freely and replay.

**Feedback:** Two attempts per problem. Correct: the three steps with numbers. Incorrect: show p first, then on the second miss the eased value and answer.

**Starting State:** Problem 1 with the arm at a. The question on screen is "Where is the arm at this moment?"

**Chapter Anchors:** -27.5 and -63.6 at p = 0.25.
</details>

### Time-Based Drawing

**Time-based drawing** combines the ideas so far into one rule: write a function that takes a time and returns the whole pose. Nothing else is remembered between frames.

```javascript
function poseAt(t) {
  const up = easeOut(clamp((t - 1.0) / 0.4));
  return { 'arm-right': lerp(0, -110, up) };
}
```

`poseAt(1.1)` always returns the same pose, whether it is asked during playback, while a reader drags a scrubber, or by a program rendering a video. It is also easy to test: call it and compare numbers, with no browser animation involved. Worked example: `poseAt(0)` returns 0, and `poseAt(5)` returns \(-110\). Two assertions verify the start and end of the gesture.

## Ready-Made Motion in the Browser

### CSS Keyframe Animation

**CSS keyframe animation** declares [keyframes](../03-principles-of-animation/index.md) in a `@keyframes` rule and lets the browser interpolate. The rule below rocks the clapper once when the `speaking` class is added.

```css
#clapper { transform-origin: 46px 58px; }
.speaking #clapper { animation: tap 0.4s ease-in-out 1; }
@keyframes tap { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-20deg); } }
```

It suits small, fixed, repeating motion. Synchronizing many parts to an audio clip in CSS alone quickly becomes awkward. Worked example: a two-part idle bob works well here; a 40-event speech timeline does not.

### CSS Transitions

A **CSS transition** animates a property from its old value to its new one when it changes: `transition: transform 0.3s ease-out;`. Set a new transform from JavaScript and the browser does the in-betweens. It is handy for pose swaps, and it offers no timeline to scrub.

### Web Animations API

The **Web Animations API** runs keyframe animations from JavaScript with `element.animate(keyframes, options)`. It returns an object that you can pause, seek by setting `currentTime`, and await through its `finished` promise. For example, `arm.animate([{transform:'rotate(0deg)'}, {transform:'rotate(-110deg)'}], {duration: 400, easing: 'ease-out', fill: 'forwards'})` raises the arm and holds it there.

### Spring Motion

**Spring motion** moves a value as if it were attached to its target by a spring with damping, so it overshoots and settles naturally. Each step adds a pull toward the target to the velocity and removes some velocity for friction. A spring depends on its previous state, so it is harder to scrub than an eased lerp. It gives lively follow-through, such as a clapper that wobbles after snapping.

## Changing and Combining Shapes

### Transform Animation

**Transform animation** moves a part by changing its translate, rotate, or scale over time. It is the cheapest and most common kind of rig animation, since the shapes themselves never change. It joins the pivot from [Chapter 7](../07-rigging-a-character/index.md) to the easing functions above:

```javascript
function setRotate(el, angle, [px, py]) {
  el.setAttribute('transform', `rotate(${angle} ${px} ${py})`);
}
```

Worked example: a welcome wave uses two transforms. The arm eases from 0 to \(-110\) over 0.4 s. Then the hand swings \(\pm 20\) degrees about the wrist for two cycles. Because the hand is a child of the arm, you write its swing as though the arm never moved. Scaling the body to 1.03 wide and 0.97 tall for a moment gives squash on a landing.

### Path Morphing

**Path morphing** changes one outline into another by interpolating the numbers in two [matched paths](../07-rigging-a-character/index.md).

```javascript
const nums = d => d.match(/-?\d*\.?\d+/g).map(Number);

function morph(from, to, p) {
  const b = nums(to);
  let i = 0;
  return from.replace(/-?\d*\.?\d+/g, a => lerp(Number(a), b[i++], p).toFixed(2));
}
```

The function walks through the numbers in the first path and replaces each with a blend of it and the number in the same position in the second. It keeps the command letters, so it is correct only when the two paths match.

Worked example: blending the closed and open mouths at \(p = 0.5\) turns the bottom control y of 143 and 168 into 155.5. When paths cannot be matched, the [Flubber](https://github.com/veltman/flubber) library estimates a correspondence, with results that are smooth but not always what an artist would choose.

### Motion Blending

**Motion blending** combines two movements so that one can give way to another without a jump. Switching instantly from a wave to a thinking pose snaps the arm. Instead, evaluate both motions at time \(t\) and interpolate between the results, raising the progress from 0 to 1 over a short **crossfade**, often 0.15 to 0.3 seconds.

```javascript
const fade  = clamp((t - switchTime) / 0.25);
const angle = lerp(waveAngle(t), thinkAngle(t), easeInOut(fade));
```

Worked example: the wave gives \(-95\) and the thinking motion gives \(-60\) at the middle of the fade. The arm shows \(-77.5\). Both motions keep running during the handover, so neither one freezes while the other takes over.

### Weighted Blending

**Weighted blending** generalizes this to any number of motions, each with a **weight** saying how much it counts:

\[ \text{result} = \frac{\sum w_i v_i}{\sum w_i} \]

Dividing by the total weight keeps the result within the range of the inputs.

Worked example: for body tilt, idle motion proposes 2 degrees with weight 1, and a "lean in" gesture proposes 8 degrees with weight 3. The result is \((1 \cdot 2 + 3 \cdot 8) / 4 = 6.5\) degrees. Handle the case where all weights are zero by returning the rest value, or you will divide by zero and your mascot will become `NaN`, which is not a flattering pose.

!!! mascot-warning "Never Average the Mouth Into Mush"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Blending works for arms and body. Averaging several full mouth shapes can leave lips slightly open on *M*, *B*, and *P*. Give a lip closure priority over everything else for its short moment.

## Organizing a Performance

### Animation Timeline

An **animation timeline** is a list of events with start times, durations, and values. `poseAt(t)` reads it. Storing motion as data lets you edit timing without editing code.

```json
[
  { "part": "arm-right", "start": 0.2, "duration": 0.4, "from": 0,    "to": -110, "ease": "easeOut" },
  { "part": "clapper",   "start": 1.0, "duration": 0.2, "from": -20,  "to": 0,    "ease": "easeIn" },
  { "part": "arm-right", "start": 2.0, "duration": 0.5, "from": -110, "to": 0,    "ease": "easeInOut" }
]
```

For each part, use the latest event that has started. Before its first event, a part is at rest. Worked example: at \(t = 1.5\) the arm's latest event is the first one, finished, so it holds at \(-110\). At \(t = 2.25\) it is halfway through the third, so with ease in-out it is at \(-55\).

### State Machines

A **state machine** is a model with a fixed set of states and rules for moving between them. A mascot player needs only a few: `idle`, `playing`, `paused`, and `ended`. Writing them down stops impossible combinations, such as a mouth moving while paused.

| State | Play | Pause | Audio ends | Stop |
|---|---|---|---|---|
| idle | playing | ignore | ignore | ignore |
| playing | ignore | paused | ended | idle |
| paused | playing | ignore | ignore | idle |
| ended | playing (from start) | ignore | ignore | idle |

#### Diagram: Blend Mixer

<iframe src="../../sims/motion-blend-mixer/main.html" width="100%" height="672px" scrolling="no" title="Interactive MicroSim: Blend Mixer"></iframe>

[Run Blend Mixer Fullscreen](../../sims/motion-blend-mixer/main.html){ .md-button }

<details markdown="1">
<summary>Blend Mixer</summary>
Type: microsim
**sim-id:** motion-blend-mixer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** use<br/>

**Learning Objective:** The learner will use blend weights to produce three target body tilts to within 0.5 degrees.

**Prerequisites:** weighted blending, weight, idle motion, gesture (defined above and in Chapter 3).

**Evidence of Mastery:** The learner sets weights and checks. Mastery is all three targets.

**Misconceptions:** (1) Weights must add to 1. (2) A blend can exceed its largest input.

**Instructional Rationale:** Reaching a target by choosing weights applies the formula in both directions.

**Content:** Three motions with fixed proposals: idle 2 degrees, lean-in 8 degrees, recoil -4 degrees. Targets: 6.5, 2, and 0 degrees. The formula and the current numerator and denominator are shown.

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Each weight | 0 | 5 | 0.5 | 0 | none |

**Provenance:** Illustrative values; idle and lean-in repeat the chapter's example.

**Rules:** result = sum(w × v) / sum(w); when all weights are 0 the result is 0 (rest) and the sim says so. A target is met within ±0.5 degrees. For the 0 target at least one weight must be above 0.

**Learner Activity:** 1. Change weights and watch Slate tilt. 2. Meet each target. 3. Notice that doubling all weights changes nothing.

**Feedback:** Unlimited attempts. Met: "Blended." Not met: "You are at x degrees; raise the motion on the side you want to move toward."

**Starting State:** All weights 0, Slate upright, target 6.5. The question on screen is "How much of each?"

**Chapter Anchors:** idle 2 at weight 1 and lean-in 8 at weight 3 give 6.5.
</details>

## Libraries, Speed, and Licenses

### Animation Libraries

An **animation library** supplies timelines, easing, and morphing that you would otherwise write. Begin with the browser and the small functions in this chapter. Add a library when you can name the job it does for you. Each one adds download size, an update to track, and a license to honor.

### Anime.js Library

[Anime.js](https://github.com/juliangarnier/anime) is a small MIT-licensed library with animation, timelines, easing, springs, and SVG helpers. In version 5, `animate()` and `createTimeline()` are named imports, and `svg.morphTo()` morphs one path into another by resampling points along both, so the paths need not match. The resampled shape is made of straight segments, so check that curves still look smooth.

```javascript
import { animate, svg } from 'animejs';
animate('#mouth', { d: svg.morphTo('#mouth-open'), duration: 120 });
```

### Animation Performance

**Animation performance** is whether each frame is finished in time: about 16.7 ms at 60 frames a second, shared with the rest of the page. Rigs with a few dozen elements are light. Trouble comes from paths with thousands of points, large blur and shadow filters, and code that reads layout and writes styles back and forth. Record a few seconds in the developer tools' Performance panel before you optimize anything. A loop that stops when the clip ends costs nothing at all.

### Open-Source Licenses

An **open-source license** lets anyone use, study, change, and share software, under stated conditions. The differences are in those conditions.

| License family | Examples | Main obligation when you distribute |
|---|---|---|
| Permissive | MIT, BSD, Apache-2.0 | Keep the copyright and license notice (Apache adds a few terms, including a patent grant) |
| Copyleft | GPL | Distributed derived works must be offered under the same license, with source |
| Weak copyleft | LGPL, MPL | The sharing duty applies to the library or its files, not your whole program |

Worked example: you ship Anime.js inside a textbook page. It is MIT, so keep its license notice with the file, and your own code stays under your own terms. You use Inkscape (GPL) to *draw* Slate. Using a GPL editor does not put your drawing under the GPL. This is general guidance, not legal advice, so read the license of what you actually ship.

### Free but Proprietary Software

**Free but proprietary software** costs nothing to use but keeps its owner's rights: the license decides what you may do, and it can change. "No charge" answers a question about money. "Open source" answers a question about freedom.

### GSAP Library

[GSAP](https://gsap.com/community/standard-license/) is a widely used animation library, now free for commercial websites, including its shape-morphing plugin. It remains proprietary, and its license forbids some uses, such as building it into a competing no-code animation tool. Read the current license before you adopt it.

### Rive Editor

[Rive](https://rive.app/) is a visual editor for interactive animations with bones and state machines, played in the browser by its runtime libraries. It can save much hand coding. The editor is a commercial service and the runtimes are open source, so check current terms and pricing for both. Its binary files are not something you can edit in a text editor or compare in Git.

#### Diagram: Build or Borrow Poster

<iframe src="../../sims/animation-library-chooser/main.html" width="100%" height="689px" scrolling="no" title="Interactive MicroSim: Build or Borrow Poster"></iframe>

[Run Build or Borrow Poster Fullscreen](../../sims/animation-library-chooser/main.html){ .md-button }

<details markdown="1">
<summary>Build or Borrow Poster</summary>
Type: infographic
**sim-id:** animation-library-chooser<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** recommend<br/>

**Learning Objective:** The learner will recommend an animation approach for five project needs, taking licenses into account.

**Prerequisites:** animation library, CSS transitions, requestAnimationFrame, open source, free but proprietary (defined above).

**Evidence of Mastery:** The learner matches each need to one option. Mastery is 4 of 5.

**Misconceptions:** (1) Free means open source. (2) A library is always the professional choice.

**Instructional Rationale:** A recommendation under constraints requires weighing features against cost and license.

**Content:** Six option cards, each revealing what it is and its license: Browser APIs (built in); Anime.js (MIT); Motion (MIT); Flubber (MIT); GSAP (free, proprietary); Rive (commercial editor, open-source runtimes).

| # | Need | Answer | Why (feedback) |
|---|---|---|---|
| 1 | A pose fade with no download | Browser APIs | A CSS transition does this. |
| 2 | Morph two shapes with different point counts, open-source only | Flubber | It estimates the correspondence and is MIT. |
| 3 | A timeline, easing, and morphing in one small MIT library | Anime.js | It covers all three. |
| 4 | A team already licensed and comfortable, building an ordinary free textbook site, wanting a mature morph plugin | GSAP | Allowed for websites; it is not open source. |
| 5 | A designer who wants to rig and animate visually | Rive | It is an editor, not only a library. |

**Provenance:** From this chapter and the Tools section of docs/course-description.md (licenses checked December 2026). The sim shows that date.

**Rules:** Needs are shuffled. Each has one answer.

**Learner Activity:** 1. Reveal the cards. 2. Take the five needs one at a time. 3. Pick a card. 4. Read the reason.

**Feedback:** One scored attempt each, then retries. Why text follows. Score out of 5.

**Starting State:** Cards face up with details hidden. The question on screen is "Build it or borrow it?"

**Chapter Anchors:** GSAP is free but proprietary; Anime.js is MIT.
</details>

!!! mascot-encourage "That Was a Lot of Moving Parts"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Loops, easing, blending, and timelines can feel like four subjects. They are one: give me a time and I give you a pose. Build `poseAt` for a single arm and add the rest as you need them.

## Before You Go

### Take Two: Try It Yourself

1. Write `poseAt(t)` for a raise, a wave, and a return. Scrub it with a range input.
2. Swap the easing functions on the raise and say which one your mascot would use.
3. Crossfade from the wave to a second pose over 0.25 seconds.

## Summary

- Loop with `requestAnimationFrame` and calculate from elapsed time, so speed is the same everywhere.
- Clamp, ease, then lerp: that pattern drives arms, colors, and mouth paths.
- Blend with weights, and keep events in a timeline as data.
- A few states keep a player honest.
- Use a library for a named job, and read its license.

!!! mascot-celebration "It Moves!"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now pose a rig for any instant you like, at the right speed on any screen. Next we teach it to blink, look around, and gesture like it means it.

[See Annotated References](./references.md)
