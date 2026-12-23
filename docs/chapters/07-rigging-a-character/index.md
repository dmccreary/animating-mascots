---
title: "Rigging a Two-Dimensional Character"
description: "Builds a reusable character rig by separating body parts, setting pivots and joints, and storing the seven standard poses as data."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 12:00:42"
version: 1.11
---

# Rigging a Two-Dimensional Character

## Summary

This chapter builds a reusable character rig by separating body parts, setting pivots and joints, and storing the seven standard poses as data. It shows how parts connect to one another, how to hide the gaps at joints, and how one rig can move smoothly between poses. After this chapter, students will be able to build a rig with named parts and a pose library that JavaScript can control.

## Concepts Covered

This chapter covers the following 20 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Character Rig | 329 |
| Rest Pose | 127 |
| Body Part Separation | 88 |
| Part Hierarchy | 81 |
| Parent-Child Transforms | 69 |
| Pivot Points | 68 |
| Joints | 33 |
| Hidden Joint Overlap | 6 |
| Rig Draw Order | 6 |
| Forward Kinematics | 24 |
| Inverse Kinematics | 1 |
| Bone-Based Deformation | 2 |
| Matching Path Points | 149 |
| Shape-Based Deformation | 81 |
| Pose Deltas | 40 |
| Pose Library | 39 |
| Rig Naming Conventions | 11 |
| Rig Data Format | 10 |
| Reusable Mascot Rig | 5 |
| Hybrid Picture Plate | 2 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 3: Principles of Animation](../03-principles-of-animation/index.md)
- [Chapter 4: SVG Graphics for Characters](../04-svg-graphics-for-characters/index.md)
- [Chapter 5: Creating Character Art with AI](../05-character-art-with-ai/index.md)
- [Chapter 6: Tracing Pictures into Vector Paths](../06-tracing-pictures-to-paths/index.md)

---

!!! mascot-welcome "Strings Attached"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    This is the chapter where your drawing becomes a puppet. Build the rig once and every gesture, mouth shape, and blink after it gets cheaper. Sound and picture, together!

[Chapter 6](../06-tracing-pictures-to-paths/index.md) produced named parts. Now we decide how they hang together, what each one turns around, and how to write the whole puppet down as data that JavaScript can use.

## From Drawing to Puppet

### Character Rig

A **character rig** is a drawing organized so that its parts can be moved independently and predictably. It has four ingredients: separate parts, a structure that says which part is attached to which, a pivot for each moving part, and a set of rules for poses. The drawing is how the mascot looks. The rig is how it *can* look.

Animating without a rig means redrawing the character for every frame. With one, a wave is a few numbers. Compare the two ways of raising Slate's arm:

| Approach | What you store per frame | To change the arm color |
|---|---|---|
| Redrawn frames | A whole picture | Edit every frame |
| Rig | An angle, such as -110 | Edit one shape |

Worked example: Slate's smallest useful rig has nine groups: `legs`, `shoes`, `arm-left`, `arm-right`, `board`, `eyes`, `mouth`, `clapper`, and `hinge`. Four of them move in a first clip: both arms, the mouth, and the clapper. A wave changes one number, the angle of `arm-right`. Everything else stays exactly where the artist put it.

A rig is also a promise about names. Code asks for a part by `id`, so the drawing and the script must agree. We fix those names later in this chapter.

!!! mascot-thinking "Draw Once, Pose Forever"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Stop thinking of poses as pictures. A pose is a short list of how far each part has moved from home. Once that clicks, I stop being seven drawings of a clapperboard and become one clapperboard with seven moods.

```text
drawing (named shapes) ─┐
hierarchy and pivots ───┼──> rig ──> script applies a pose
pose data ──────────────┘
```

**Worked example: what a three-second wave costs.** At 12 frames a second, a three-second wave is 36 frames. Drawn frame by frame, that is 36 pictures of the whole character, and a change of color means touching all of them. With a rig, you store a few moments of one angle:

| Time (s) | `arm-right` angle |
|---|---|
| 0.0 | 0 |
| 0.4 | -110 |
| 0.9 | -90 |
| 1.4 | -110 |
| 1.9 | -90 |
| 3.0 | 0 |

The program calculates the angle for all 36 frames from these six rows, and for 180 frames just as happily if you switch to 60 a second. The drawing is stored once.

A rig has limits, and it pays to know them early. It can move and reshape what you drew. It cannot show the back of Slate's board if you never drew one. Before building, list the movements your scripts need, such as wave, point, blink, and talk, and check that each has a part to carry it. A movement with no part is a drawing job, and it is cheaper to discover that now.

### Rest Pose

The **rest pose** is the character's home position: every part untransformed, exactly as drawn. All other poses are measured from it. Choose a calm, open pose with limbs clear of the body, because a part hidden in the rest pose is a part you cannot easily rig.

The rest pose comes from the **master drawing**, which for Slate is `neutral.png`. The other six poses are guides for moving the parts, not separate drawings to trace. Seven independent traces would give seven unrelated sets of shapes.

Worked example: you are tempted to make the celebration pose the rest pose because it is cheerful. Its arms are raised and its clapper wide open. Then a calm pose means rotating the arms *down* and the clapper *shut*, every clip starts mid-cheer, and the shoulder overlap was drawn for the wrong angle. Make neutral the rest pose. Cheer is something you add.

A good test: with no script running at all, the SVG should show the character you would be happy to print on the page. That is also what a reader sees before pressing Play.

Three checks tell you whether a drawing is a good rest pose:

| Check | Question | Why it matters |
|---|---|---|
| Visibility | Can you see all of every moving part? | Hidden art has not been drawn yet |
| Middle of range | Is each joint near the middle of its travel? | Large turns strain joint overlaps |
| Calm | Would you print it beside a paragraph? | It is what readers see before Play |

**Worked example: moving the home position is expensive.** Suppose rest has the right arm at 0 degrees, and the welcome pose stores −110. Later you redraw the rest pose with the arm already raised by 30 degrees. The stored −110 is now applied on top of the new drawing, and the arm ends up at −140 as seen on screen. Every pose that touches the arm needs 30 added to keep its look, so welcome becomes −80, and each one needs rechecking. Settle the rest pose before you write the pose library.

In code, returning to rest should be trivial, and that is a good test of the design. Removing the transforms the player added must give back the original picture:

```javascript
const rest = new Map(parts.map(el => [el, el.getAttribute('transform') || '']));
const goHome = () => rest.forEach((value, el) => el.setAttribute('transform', value));
```

The first line remembers each part's own transform as drawn, such as the clapper's slight opening. The second puts them back. If the character looks different after `goHome()` than on first load, something else is changing the drawing.

The rest pose also sets the starting point for every clip and the ending point for most. Ending where you began means a reader who presses Play twice sees no jump, and the finished picture on the page matches the one they saw before pressing anything.

### Body Part Separation

**Body part separation** means cutting the character into pieces that move on their own, and only those. Too few pieces and nothing can move. Too many and you manage fifty objects to say hello.

[Chapter 5](../05-character-art-with-ai/index.md) used segmentation masks to find parts in the picture, and [Chapter 6](../06-tracing-pictures-to-paths/index.md) redrew them as shapes. The question for the rig is different: what will ever need to move separately?

| Part | Separate? | Reason |
|---|---|---|
| Each arm | Yes | Gestures |
| Each hand | Yes, if hand shapes change | Pointing, thumbs up |
| Pupils | Yes | Gaze |
| Eyelids | Yes | Blinks |
| Mouth | Yes | Speech |
| Clapper stick | Yes | Mood and stressed words |
| Board and face panel | One piece | They never move apart |
| Stripes on the stick | No | They ride with the stick |

Worked example: apply the question "Will these two ever move differently?" to Slate's shoes and legs. In a talking clip, the feet stay planted. One `legs` group and one `shoes` group are enough. If you later add a tapping foot, split the right leg and shoe out then. Separation is cheap to add when the parts are already named shapes.

The cut lines matter as much as the list. Cut where the character bends or slides, and give the piece *underneath* a little extra drawing beyond the cut.

```text
body
├── board
│   ├── eyes
│   └── mouth
├── arm-left
│   └── hand-left
├── arm-right
│   └── hand-right
└── clapper
```

**Worked example: separating one arm from a flat drawing.** The picture shows the arm overlapping the frame.

1. Mask the arm, as in Chapter 5, and save it on its own.
2. Fill the hole it left in the frame, since the frame will be seen when the arm moves.
3. Redraw each piece as a shape, extending the arm's shoulder end under the frame.
4. Rotate the arm by 90 degrees. Look for a notch in the frame or a flat, cut-off shoulder.
5. Rotate it back and save.

Step 2 is the one people skip, because the hole is invisible until the arm leaves.

Count the parts against your time. Each extra part needs a name, a pivot, a test, and a decision about its place in the draw order. A nine-part Slate can wave, blink, and talk. A forty-part Slate with separate fingers can also count to three, so ask whether any script needs that.

Faces deserve extra care, since they carry most of the expression. Keep the face panel plain under the eyes and mouth, with nothing painted on it, so that both can change shape freely. If the source picture has a shadow or highlight crossing the mouth area, remove it before tracing, or it will stay behind as a ghost of the old mouth.

#### Diagram: Slate Taken Apart

<iframe src="../../sims/slate-rig-parts-poster/main.html" width="100%" height="647px" scrolling="no" title="Interactive MicroSim: Slate Taken Apart"></iframe>

[Run Slate Taken Apart Fullscreen](../../sims/slate-rig-parts-poster/main.html){ .md-button }

<details markdown="1">
<summary>Slate Taken Apart</summary>
Type: infographic
**sim-id:** slate-rig-parts-poster<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>

**Learning Objective:** The learner will classify each part of Slate's rig by the part it is attached to.

**Prerequisites:** character rig, rest pose, body part separation, pivot (the pivot was defined in Chapter 4 as the transform origin).

**Evidence of Mastery:** For each of eight parts the learner picks its parent from a list. Mastery is 7 of 8 on the first attempt.

**Misconceptions:** (1) The hand is attached to the board. (2) The stripes need their own pivot.

**Instructional Rationale:** Choosing a parent makes the learner sort the parts into the structure that the next section names.

**Content:** A picture of Slate with the parts pulled slightly apart. Each part reveals a name and job.

| Part | Parent | Job (feedback) |
|---|---|---|
| board | root | Everything on the body rides with it. |
| arm-right | board | Turns at the shoulder and carries its hand. |
| hand-right | arm-right | Goes wherever the arm goes. |
| arm-left | board | Turns at the other shoulder. |
| hand-left | arm-left | Goes wherever the arm goes. |
| eyes | board | Stay on the face when the board tilts. |
| mouth | board | Stays on the face when the board tilts. |
| clapper | board | Turns at the hinge. |

Parent choices: root, board, arm-right, arm-left, clapper.

**Provenance:** Part names follow docs/img/slate-example.svg, with hands separated as described in this chapter. Picture drawn for this sim from the character sheet.

**Rules:** "root" means the whole character. "right" and "left" are the viewer's.

**Learner Activity:** 1. Reveal each part. 2. Start the quiz. 3. Pick a parent for each. 4. See the tree assemble.

**Feedback:** One scored attempt per part, free retries. The job sentence follows each answer. Score out of 8.

**Starting State:** Slate assembled. The question on screen is "What holds what?"

**Chapter Anchors:** Feet stay planted; stripes ride with the stick.
</details>

## Who Carries Whom

### Part Hierarchy

A **part hierarchy** is a tree that records which parts carry which. Moving a part moves everything below it. In SVG the tree is simply nested groups: a `<g>` inside a `<g>`.

```xml
<g id="body">
  <g id="board">…</g>
  <g id="arm-right">
    <path id="upper-arm-right" d="…"/>
    <g id="hand-right">…</g>
  </g>
</g>
```

In this fragment, `hand-right` is a **child** of `arm-right`, its **parent**. The parts `board` and `arm-right` are **siblings**: moving one does not move the other. Because a tilt should carry the face, arms, and clapper together, they all sit inside one `body` group.

Worked example: you want Slate to lean 5 degrees. If the eyes are a sibling of the board at the top level, the board leans and the eyes stay behind, hovering in space. Put both inside `body` and rotate `body` once.

Note a conflict with [layer order](../04-svg-graphics-for-characters/index.md). Nesting controls movement *and* paint order, since children are painted in sequence inside their parent. When the two wishes disagree, the hierarchy usually wins and you reorder siblings.

### Parent-Child Transforms

**Parent-child transforms** combine down the tree. A child's final position is its own transform, then its parent's, then its grandparent's. The child's transform is written in the parent's coordinates, as though the parent had never moved.

For angles in the flat plane, rotations along a chain simply add. If the body tilts 5 degrees and the arm turns \(-100\) degrees relative to the body, the arm points \(-95\) degrees on screen. If the hand then turns 20 degrees relative to the arm, its screen angle is \(5 - 100 + 20 = -75\) degrees.

Worked example in code. This turns the arm about its shoulder and the hand about its wrist, both using the `rotate(angle, x, y)` form, where `x` and `y` are the pivot in the drawing's coordinates:

```javascript
arm.setAttribute('transform', 'rotate(-100 158 122)');
hand.setAttribute('transform', 'rotate(20 178 162)');
```

The wrist pivot is given as (178, 162), its position *in the rest pose*. You do not recalculate it after the arm moves. SVG applies the arm's rotation on top, and the wrist travels with it.

### Pivot Points

A **pivot point** is the point a part turns around. You met it as the transform origin. In a rig, every moving part has exactly one, and it belongs where the real joint would be: shoulder, wrist, hinge. Store pivots as data, not buried in code.

| Part | Pivot (x, y) in Slate's example drawing |
|---|---|
| arm-right | (158, 122) |
| arm-left | (42, 122) |
| clapper | (46, 58) |

Worked example: the clapper's pivot is its hinge bolt at (46, 58), near the stick's left end. Turn it \(-25\) degrees about that point and the right end lifts, as a clapperboard should. Turn it about the stick's middle and one end rises while the other digs into Slate's forehead.

!!! mascot-warning "Check the Pivot Before the Motion"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A wrong pivot looks fine at 0 degrees, which is exactly when you are looking. Test every part at a large angle, such as 90, before you animate it. An arm that leaves its shoulder will confess immediately.

### Joints

A **joint** is the place where two parts connect and can turn relative to each other. The pivot is the mathematical point. The joint includes what the viewer sees there: how the shapes meet, and how far they can sensibly bend. Give each joint a range, such as \(-150\) to 30 degrees for a shoulder, and clamp angles to it. A limit of this kind stops a script from folding an arm through the face.

Worked example: a gesture asks for \(-200\) degrees. The rig's shoulder range is \(-150\) to 30, so it applies \(-150\) and, during development, logs a warning. The clamp is `Math.min(30, Math.max(-150, angle))`.

### Hidden Joint Overlap

**Hidden joint overlap** is extra drawing that stays covered in the rest pose and keeps a joint closed when the part turns. Without it, a rotating part opens a wedge of background.

The simplest form is a round end. If an arm's end is a circle centered *on the pivot*, rotation cannot change its outline there, so no gap can open. A stroked path with `stroke-linecap="round"` starting at the pivot does this automatically.

Worked example: Slate's arm begins at (158, 122), while the frame's edge is at x = 160. The arm starts 2 units inside the frame, and the round cap of its 9-unit stroke is centered on the pivot, so from 0 to \(-150\) degrees the shoulder looks attached. Where the parts are filled shapes, continue the hidden end under the covering part, filling it in as [inpainting](../05-character-art-with-ai/index.md) did for the raster art.

### Rig Draw Order

**Rig draw order** is the paint order chosen for how parts overlap during movement, not only at rest. An arm behind the board at rest may need to be in front of it to point at the face or cover a yawn.

SVG paints in document order, so changing what is in front means moving an element:

```javascript
// appendChild moves an existing element to the end, so it paints last (on top).
body.appendChild(document.getElementById('arm-right'));
```

The call does not copy the arm. It moves the one element, and you move it back by inserting it before the board. Worked example: in a "hand on chin" thinking pose, the right arm must pass in front of the face panel. The pose data says `"front": ["arm-right"]`, and the player reorders when it applies that pose. Switch order while the arm is clear of the board, or the reader sees it jump from back to front.

#### Diagram: Pivot and Hierarchy Workbench

<iframe src="../../sims/rig-hierarchy-workbench/main.html" width="100%" height="701px" scrolling="no" title="Interactive MicroSim: Pivot and Hierarchy Workbench"></iframe>

[Run Pivot and Hierarchy Workbench Fullscreen](../../sims/rig-hierarchy-workbench/main.html){ .md-button }

<details markdown="1">
<summary>Pivot and Hierarchy Workbench</summary>
Type: microsim
**sim-id:** rig-hierarchy-workbench<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** solve<br/>

**Learning Objective:** The learner will solve three hand-placement targets by setting shoulder, wrist, and body angles to within 6 units.

**Prerequisites:** part hierarchy, parent and child, pivot point, joint range, adding angles along a chain (defined above).

**Evidence of Mastery:** The learner sets the angles and checks. A target is met when the hand's center is within 6 units of it. Mastery is 3 of 3.

**Misconceptions:** (1) Turning a child moves its parent. (2) The wrist pivot must be recalculated after the shoulder turns.

**Instructional Rationale:** Placing a hand through joint angles is the forward calculation an animator performs, with an immediate geometric check.

**Content:** Slate with body, right arm, and right hand, in a drawing 200 by 220 units. Shoulder pivot (158, 122), wrist pivot (178, 162), body pivot (100, 190).

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Body tilt | -10 | 10 | 1 | 0 | degrees |
| Shoulder | -150 | 30 | 2 | 0 | degrees |
| Wrist | -60 | 60 | 2 | 0 | degrees |

Targets are the hand positions produced by (body, shoulder, wrist) = (0, -90, 0), (0, -130, 30), and (8, -60, -20).

**Provenance:** Coordinates from docs/img/slate-example.svg. Targets computed from the Rules.

**Rules:** The hand center at rest is the wrist pivot. World position applies the wrist rotation, then the shoulder rotation, then the body rotation, each about its own pivot. Screen angle of the hand = body + shoulder + wrist, and it is displayed. Positive angles turn clockwise.

**Learner Activity:**

1. Change the three angles and watch which parts move.
2. Press Check for the current target.
3. Turn the wrist alone and notice that the arm does not move.

**Feedback:** Unlimited attempts. Met: "Hand delivered." Not met: the distance in units. After three misses, show which single angle is furthest from a working value.

**Starting State:** Rest pose with target 1 marked. The question on screen is "Can you get Slate's hand to the mark?"

**Chapter Anchors:** Shoulder range -150 to 30; pivot (158, 122); angles add along the chain.
</details>

## Reaching and Bending

### Forward Kinematics

**Forward kinematics** computes where the end of a chain lands from the angles of its joints. You choose angles; the hand's position follows. It is how every example so far works, and for a mascot it is almost always enough.

For one segment of length \(L\) pivoting at \((x_0, y_0)\), turned to angle \(\theta\) measured from the positive x-axis, the end is:

\[ x = x_0 + L\cos\theta \qquad y = y_0 + L\sin\theta \]

With a second segment, add its own length times the cosine and sine of the *total* angle \(\theta_1 + \theta_2\).

Worked example: shoulder at (158, 122), upper arm and forearm each 25 units. The shoulder points at 0 degrees (straight right) and the elbow adds \(-90\) degrees (up, because screen y grows downward). The elbow is at (183, 122). The hand is at (183 + 25 cos(−90°), 122 + 25 sin(−90°)) = (183, 97).

### Inverse Kinematics

**Inverse kinematics** runs the question backward: given where the hand should be, find the angles. It is useful for pointing at a particular spot. It can have two answers (elbow up or down) or none (the target is out of reach). For a two-segment arm it needs only the law of cosines, but for a mascot that uses a handful of gestures, hand-set angles are simpler and easier to art-direct.

### Bone-Based Deformation

**Bone-based deformation** ties the outline of a shape to hidden segments called bones, so that one continuous shape bends smoothly where two rigid parts would show a crease. Each outline point follows one or more bones by assigned weights. It suits soft characters and needs a tool or a fair amount of code. Slate's tube arms can simply be redrawn as a curve whose control points move, which gets the bend without the machinery.

## Changing Shape

### Matching Path Points

Rotating a mouth does not turn a smile into an "oh." The outline itself must change. The browser or a library does that by moving each point of one path toward the corresponding point of another. **Matching path points** means drawing the two paths so that they correspond: the same number of commands, of the same types, in the same order, winding the same direction and starting at the same place.

Here are two matched mouths. Each has a move, two cubic curves, and a close:

```text
closed  M 76 140 C 90 141 110 141 124 140 C 110 143  90 143 76 140 Z
open    M 76 140 C 90 132 110 132 124 140 C 110 168  90 168 76 140 Z
```

Both start at the left corner, run along the top to the right corner, and return along the bottom. To draw the half-open mouth, average each pair of numbers. The second control point's y is \((141 + 132) / 2 = 136.5\) on top. No cleverness is needed, only agreement.

Worked example of a failure: you traced "open" automatically and it came out with nine commands, starting at the bottom. There is no point 7 in the closed mouth to pair with point 7 of the open one. Redraw it by copying the closed path and dragging its points, never by tracing afresh. Copy-then-drag keeps the structure by construction.

| Must match | What breaks otherwise |
|---|---|
| Number of commands | No morph at all, or a jump |
| Command types | Numbers are paired wrongly |
| Starting point | The outline swirls as it changes |
| Winding direction | The shape folds through itself |

!!! mascot-tip "Copy, Then Drag"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Make every mouth shape by duplicating the previous one and moving points without adding or deleting any. It is the single habit that saves the most takes in this chapter.

**Worked example: test a pair before you morph it.** The quickest check compares the command letters of the two paths:

```javascript
const shapeOf = d => d.match(/[a-z]/gi).join('');

shapeOf(closedD);                      // "MCCZ"
shapeOf(openD);                        // "MCCZ"
shapeOf(closedD) === shapeOf(openD);   // true
```

The function pulls out every letter in the path, leaving the numbers behind. Equal strings prove that the number and types of commands agree. They do not prove that the starting point and direction agree, so compare those separately. The first two numbers give the start, and both mouths begin at (76, 140). For direction, look at where the first curve goes: both travel right along the top lip.

A second habit prevents a subtle mismatch. SVG lets the same shape be written in relative commands (lowercase) or with shorthands such as `H` and `V`. An optimizer may rewrite one mouth as `M c c z` and leave the other alone, or shorten a flat segment in the closed mouth into a different command. Morph from your source paths, and optimize only copies that will never be blended.

| Test | How |
|---|---|
| Same letters, same order | Compare `shapeOf` |
| Same start | Compare the numbers after `M` |
| Same direction | Compare the sign of the area, as in Chapter 6 |
| Sensible halfway shape | Look at the blend at 0.5 |

#### Diagram: Morph or Muddle

<iframe src="../../sims/path-point-matcher/main.html" width="100%" height="773px" scrolling="no" title="Interactive MicroSim: Morph or Muddle"></iframe>

[Run Morph or Muddle Fullscreen](../../sims/path-point-matcher/main.html){ .md-button }

<details markdown="1">
<summary>Morph or Muddle</summary>
Type: microsim
**sim-id:** path-point-matcher<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>

**Learning Objective:** The learner will examine pairs of paths and identify which matching rule a broken morph violates.

**Prerequisites:** path commands, winding direction, matching path points (defined above and in Chapters 4 and 6).

**Evidence of Mastery:** For five pairs the learner predicts, from the two path strings and their numbered points, whether the pair morphs cleanly and, if not, why. Mastery is 4 of 5.

**Misconceptions:** Two shapes that look similar will morph cleanly.

**Instructional Rationale:** Comparing path strings before watching the morph requires analysis of structure rather than appearance.

**Content:**

| Pair | Difference | Answer | Why (feedback) |
|---|---|---|---|
| 1 | The closed and open mouths exactly as printed in this chapter | Morphs cleanly | Same commands, order, direction, and start. |
| 2 | The open mouth has its points listed in reverse order | Winding direction | Each point travels to the far side. |
| 3 | The open mouth starts at the right corner, same direction | Starting point | Every point is paired one place around. |
| 4 | The open mouth has four cubic curves | Number of commands | There is no partner for two curves. |
| 5 | The open mouth uses two quadratic (Q) curves | Command types | The numbers cannot be paired. |

**Provenance:** The two base paths are those in the section "Matching Path Points"; variants are derived from them by the stated change.

**Rules:** Intermediate shapes are the linear blend of paired numbers at t from 0 to 1, step 0.05, default 0. When commands differ in number or type the shape jumps at t = 0.5.

**Learner Activity:** 1. Read two path strings with numbered points. 2. Predict. 3. Scrub t and watch. 4. Read the reason.

**Feedback:** One attempt per pair, then free scrubbing. The Why text follows. Score out of 5.

**Starting State:** Pair 1 at t = 0. The question on screen is "Smile, or pretzel?"

**Chapter Anchors:** The four rules: number, type, start, direction.
</details>

### Shape-Based Deformation

**Shape-based deformation** poses a part by changing its outline rather than moving it rigidly. You store a few drawn shapes, such as closed, half, and open mouth, and blend between them. It is often called using **shape keys** or blend shapes. Start every shape from the rest pose path so they all match.

Worked example: Slate's mouth has a `closed` and an `open` key. A speech timeline asks for 30 percent open. Each number becomes \(closed + 0.3 \times (open - closed)\). For the bottom control point, \(143 + 0.3 \times (168 - 143) = 150.5\). Two drawings give every amount of openness in between.

Rigid rotation or reshaping? Use rotation for parts that keep their shape, like a clapper. Use shapes for parts that genuinely change, like mouths and eyelids.

## Writing the Rig Down

### Pose Deltas

A **pose delta** is the difference between a pose and the rest pose. Store only what changed. If a property is not mentioned, it stays at rest.

```json
{ "arm-right": { "rotate": -110 }, "clapper": { "rotate": -20 }, "mouth": { "shape": "open" } }
```

This pose lifts the right arm, opens the clapper, and opens the mouth. The eyes, legs, and left arm are not listed, so they remain home. Deltas are short, readable, and easy to blend: halfway to this pose is half of each number. Worked example: moving from rest to this pose at 50 percent gives the arm \(-55\), the clapper \(-10\), and a half-open mouth. Deltas also survive redesign, since moving the shoulder in the drawing changes the pivot once and no poses.

### Pose Library

A **pose library** is a named collection of pose deltas. Slate's library holds the seven standard poses, so a script can ask for `"thinking"` without knowing any angles. Each entry is measured from the same rest pose, so any pose can follow any other.

| Pose | Main deltas |
|---|---|
| neutral | none |
| welcome | right arm up and waving, clapper wide |
| thinking | right hand to chin, pupils up |
| tip | right arm raised, finger pointing |
| warning | both hands forward, clapper closed |
| encouraging | both thumbs up |
| celebration | both arms high, clapper very wide, body lifted |

Worked example: you build the welcome pose by opening the guide picture from [pose registration](../05-character-art-with-ai/index.md) under the rig, adjusting angles until the two overlap, and saving the numbers.

### Rig Naming Conventions

**Rig naming conventions** are agreed patterns for `id` values, so that code and people can guess a name correctly. This book uses lowercase words joined by hyphens, in the order *part, then side*, with the side judged by the viewer: `arm-right`, `hand-right`, `eyelid-left`. Mouth shapes add a letter, such as `mouth-a`. Pick a convention once, write it in the rig file, and never mix `rightArm` and `arm_R` into the same project.

Worked example: a player loops over `['left', 'right']` and builds `arm-${side}` and `hand-${side}`. A part named `rightHand` breaks that loop silently. When one SVG file holds two mascots, prefix the names (`slate-arm-right`), because `id` values must be unique in a page.

### Rig Data Format

A **rig data format** is the agreed structure of the file that describes a rig. JSON works well: it is readable, and one player can load many mascots. It records parts, parents, pivots, limits, and poses, while the shapes stay in the SVG.

```json
{
  "name": "slate",
  "version": 1,
  "svg": "slate.svg",
  "parts": {
    "arm-right":  { "parent": "body", "pivot": [158, 122], "range": [-150, 30] },
    "hand-right": { "parent": "arm-right", "pivot": [178, 162], "range": [-60, 60] },
    "clapper":    { "parent": "body", "pivot": [46, 58], "range": [-45, 10] }
  },
  "mouths": { "closed": "M …", "open": "M …" },
  "poses": {
    "neutral": {},
    "welcome": { "arm-right": { "rotate": -110 }, "clapper": { "rotate": -35 } }
  }
}
```

Angles are measured from the rest pose, so the clapper's 0 is its slightly open position as drawn, 10 closes it, and negative numbers open it further. The example SVG already holds that opening as `rotate(-10 46 58)`, so a player adds the rig's angle to it.

The `version` number lets a future player recognize an old rig. `range` holds the joint limits, and `parent` repeats the SVG nesting so that a script can check the two agree. Worked example: at load time, test that every part name in the JSON finds an element with that `id`, and report all the missing ones at once. That single check catches most "why won't it move" evenings.

!!! mascot-encourage "Data Files Feel Fussy at First"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Writing pivots into JSON can feel like paperwork when you only want to see a wave. Start with one part and one pose, make it move, then add the next. You already read and write JSON, so the hard part is just the patience.

### Reusable Mascot Rig

A **reusable mascot rig** packages the drawing and its data so that the same player code works for any character that follows the convention. The test of reuse is concrete: swap in a second mascot's `slate.svg` and JSON, change no JavaScript, and see it wave. It needs a full vector drawing, a sound rest pose, overlap at every joint, a chosen draw order, and complete data.

Worked example: a beaver mascot has a tail and no clapper. The player should ignore poses for parts a rig lacks rather than crash, and the beaver's file may add `tail`. Shared names for shared parts, and tolerance for extras, is the whole contract.

### Hybrid Picture Plate

A **hybrid picture plate** is the Level 2 alternative: keep the original raster picture as a background "plate," cover the painted mouth and eyes, and draw vector ones on top in matching coordinates. An `<svg>` holds an `<image>` with the same `viewBox`, so overlays line up at any size. Inpaint or patch the painted features first, or the old mouth will peek out from behind the new one. It suits fur and shading that would trace badly, and it cannot wave an arm that is painted into the plate.

#### Diagram: Rig File Inspector

<iframe src="../../sims/rig-file-inspector/main.html" width="100%" height="798px" scrolling="no" title="Interactive MicroSim: Rig File Inspector"></iframe>

[Run Rig File Inspector Fullscreen](../../sims/rig-file-inspector/main.html){ .md-button }

<details markdown="1">
<summary>Rig File Inspector</summary>
Type: microsim
**sim-id:** rig-file-inspector<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>

**Learning Objective:** The learner will differentiate the causes of four broken rigs by reading their rig data and watching the symptom.

**Prerequisites:** rig data format, pivot, parent, naming conventions, joint range, pose deltas (defined above).

**Evidence of Mastery:** For each rig the learner selects the faulty line. Mastery is 3 of 4 on the first attempt.

**Misconceptions:** Every movement fault is a drawing fault.

**Instructional Rationale:** Tracing a symptom back to one line of data practices the diagnosis a developer does with a real rig.

**Content:** A short rig listing (arm-right, hand-right, clapper, one welcome pose) based on the JSON in this chapter, with one fault each:

| Rig | Faulty line | Symptom | Why (feedback) |
|---|---|---|---|
| 1 | arm-right pivot is [100, 110] | The arm swings away from the shoulder | The pivot is not on the joint. |
| 2 | hand-right parent is "body" | The arm rises and the hand stays behind | The hand is not a child of the arm. |
| 3 | welcome pose names "armRight" | The stick opens, but the arm stays down | The name breaks the convention. |
| 4 | clapper range is [0, 45] | The stick never opens | The pose angle of -35 is clamped to 0. |

**Provenance:** Base data from the section "Rig Data Format"; faults introduced for this sim.

**Rules:** Angles outside a range are clamped. Unknown part names in a pose are ignored.

**Learner Activity:** 1. Press the welcome pose and watch the symptom. 2. Select the faulty line. 3. See the repaired rig perform.

**Feedback:** Two attempts per rig, then the line is revealed with the Why text. Score out of 4.

**Starting State:** Rig 1 at rest, listing visible. The question on screen is "Which line is ruining the take?"

**Chapter Anchors:** Pivot (158, 122); clapper range -45 to 10; names like arm-right.
</details>

## Before You Go

### Take Two: Try It Yourself

1. Wrap your character's parts in nested groups and tilt the parent. Note anything left behind.
2. Set one pivot, rotate the part 90 degrees, and fix the joint until no gap shows.
3. Write a rig file with two poses, and draw a matching pair of mouth paths by copy-then-drag.

## Summary

- A rig is separate parts, a hierarchy, pivots, and pose rules, all measured from one rest pose.
- Children ride with parents, and angles along a chain add.
- Round, hidden overlap keeps joints closed, and draw order can change with a pose.
- Morphing needs paths that match in number, type, start, and direction.
- Poses are deltas stored in JSON, so one player can run many mascots.

!!! mascot-celebration "Look, No Strings"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You built a puppet: named parts, honest pivots, matched mouths, and poses written as data. All it lacks is somebody to pull the numbers over time, and that is the next chapter.

[See Annotated References](./references.md)
