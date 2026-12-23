---
title: "SVG Graphics for Characters"
description: "Explains how SVG describes a character with coordinates, shapes, curves, groups, and transforms, and how named layers prepare a drawing for animation."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 11:38:42"
version: 1.11
---

# SVG Graphics for Characters

## Summary

This chapter explains how SVG describes a character with coordinates, shapes, curves, groups, and transforms, and how named layers prepare a drawing for animation. It compares pictures made of pixels with pictures made of shapes, then explains path commands and Bezier curves and shows how groups, layer order, and transform origins control a drawing. After this chapter, students will be able to read and edit an SVG character and choose between hybrid and full vector animation.

## Concepts Covered

This chapter covers the following 24 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Raster Images | 6842 |
| Vector Images | 4289 |
| SVG Format | 3582 |
| SVG Coordinate System | 3580 |
| ViewBox | 3 |
| SVG Basic Shapes | 3405 |
| SVG Paths | 2067 |
| Path Commands | 973 |
| Bezier Curves | 337 |
| Control Points | 2 |
| Fills and Strokes | 2 |
| Gradients | 1 |
| SVG Groups | 1335 |
| Layer Order | 352 |
| Named SVG Layers | 708 |
| SVG Symbols and Reuse | 1 |
| SVG Transforms | 171 |
| Transform Origin | 69 |
| Clip Paths | 21 |
| SVG Masks | 1 |
| HTML Canvas | 2 |
| SVG and Canvas Comparison | 1 |
| Hybrid Animation | 3 |
| Full Vector Animation | 6 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 3: Principles of Animation](../03-principles-of-animation/index.md)

---

!!! mascot-welcome "Time to Draw Me in Words"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    By the end of this chapter you will read a character as code, change it by hand, and split it into parts that can move. I promised to slim down, and this is where the diet starts. Sound and picture, together!

[Chapter 3](../03-principles-of-animation/index.md) planned movements such as "raise the arm to 125 degrees." A flat picture cannot do that, because it has no arm. It has colored dots that happen to look like one. This chapter is about a kind of picture that knows what its parts are.

## Two Kinds of Pictures

### Raster Images

A **raster image** is a picture stored as a grid of colored dots called **pixels**. PNG, JPEG, and WebP files are raster images. Each pixel holds a color, and often an **alpha** value that says how see-through it is. PNG keeps every pixel exactly. JPEG throws away detail that is hard to notice, which suits photographs and leaves smudges around crisp cartoon outlines.

The size of the grid matters in two ways. Slate's neutral pose is 1149 pixels wide and 1185 tall. The file is about 785 KB to download. Once the browser unpacks it to draw it, each pixel needs about 4 bytes:

\[ 1149 \times 1185 \times 4 \approx 5{,}400{,}000 \text{ bytes} \]

That is roughly 5.4 MB of memory for one still picture, on a device that may be an old classroom laptop. The second consequence is **scaling**. Show a raster image larger than its grid and the browser must invent pixels, so edges turn soft or blocky. And the grid knows nothing about content. There is no "eye" in the file, only pixels that are white and navy in a suggestive arrangement.

Raster images are the right choice for photographs, painted textures, and screenshots. AI image generators also produce them, which is why [Chapter 6](../06-tracing-pictures-to-paths/index.md) exists.

### Vector Images

A **vector image** is a picture stored as a description of shapes: a circle here with this radius, a curve from this point to that one, filled with this color. The computer draws the pixels fresh at whatever size is asked for, so edges stay sharp on a phone or a projector.

| Question | Raster | Vector |
|---|---|---|
| What is stored? | A color for every pixel | Instructions for drawing shapes |
| Enlarging it | Gets soft or blocky | Stays sharp |
| What makes the file big? | More pixels | More shapes and points |
| Can code move one part? | Only if it was saved separately | Yes, if the part is its own shape |
| Good at | Photos and texture | Flat cartoons, icons, diagrams |

Worked example: you need Slate at 90 pixels in a margin and at 900 pixels on a title slide. With raster art you ship a large file and shrink it for the margin, wasting bytes, or ship two files. With vector art you ship one small description and draw it at both sizes.

Vector is not automatically small. A traced photograph can contain tens of thousands of tiny shapes and end up far bigger than the original picture. The savings come from simple art drawn with few points.

Before reading on, try enlarging the same picture stored both ways.

#### Diagram: Pixels or Shapes Zoom Lens

<iframe src="../../sims/raster-vector-zoom/main.html" width="100%" height="657px" scrolling="no" title="Interactive MicroSim: Pixels or Shapes Zoom Lens"></iframe>

[Run Pixels or Shapes Zoom Lens Fullscreen](../../sims/raster-vector-zoom/main.html){ .md-button }

<details markdown="1">
<summary>Pixels or Shapes Zoom Lens</summary>
Type: microsim
**sim-id:** raster-vector-zoom<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/infographics/tree/main/docs/sims/canvas-vs-svg<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** predict<br/>
**Learning Objective:** The learner will predict how a raster and a vector picture of the same eye look when enlarged.

**Prerequisites:** raster image, pixel, vector image (defined in the sections above).

**Evidence of Mastery:** For three enlargements the learner chooses, before seeing it, which picture stays sharp, and finally answers how many pixels the raster copy stores. Mastery is 3 of 4 correct on the first attempt.

**Misconceptions:** (1) Enlarging any picture adds detail. (2) Vector pictures are stored as very large grids of pixels.

**Instructional Rationale:** Predicting before each enlargement makes the learner use the difference in what is stored.

**Content:**

One eye: a white circle with a navy outline and a navy pupil. The raster copy is a 32 by 32 pixel grid. The vector copy is two circles. Enlargements: 2, 8, and 16 times. Each prediction has the choices "raster", "vector", "both", "neither", and the correct answer is "vector" with the reason "Its shapes are drawn again at the new size; the raster copy only has its 32 by 32 pixels." Final question: "How many pixels does the raster copy store?" Answer: 1,024, because 32 × 32 = 1,024, and enlarging it adds none.

**Provenance:** The eye is an illustrative drawing made for this sim.

**Rules:** The raster copy is enlarged without smoothing so that pixel blocks are visible. The sim states that browsers usually smooth enlarged pictures, which blurs instead of showing blocks.

**Learner Activity:**

1. The learner predicts for 2 times, then sees both copies enlarged.
2. The learner repeats for 8 and 16 times.
3. The learner answers the pixel question.

**Feedback:** One attempt each. Correct: "Sharp thinking." plus the reason. Incorrect: "Ask what is stored." plus the reason. A count "Correct: n of 4" is shown.

**Starting State:** Both eyes are shown at their original size. The question on screen is "Zoom in. Which one survives?"

**Chapter Anchors:** none
</details>

## SVG: A Picture You Can Read

### SVG Format

**SVG**, for *Scalable Vector Graphics*, is the web's standard vector format. An SVG file is plain text made of nested elements, much like the HTML you know. You can open it in a code editor, store it in Git and see what changed, place it straight into a web page, and style and script its parts.

Here is the smallest useful example, one circle for an eye:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="40" fill="#FFFFFF" stroke="#1A237E" stroke-width="4"/>
</svg>
```

The `xmlns` attribute says that this is SVG, and a standalone file needs it. The `circle` has its center at (`cx`, `cy`), a radius `r`, a fill color, and an outline color and width. The `viewBox` is explained in a moment.

There are three common ways to put SVG on a page, and the difference matters for animation:

| Method | Code | Can your page's JavaScript reach the parts? |
|---|---|---|
| As a picture | `<img src="slate.svg">` | No |
| Inline | `<svg>…</svg>` written into the HTML | Yes |
| As an object | `<object data="slate.svg">` | Only if it comes from the same origin |

A talking mascot needs its parts, so it goes **inline**. Here is Slate, rebuilt from plain shapes in about 2 KB, or under 1 KB after compression. It is a simplified study drawing, not the finished character, but every technique in this chapter is inside it.

![Slate drawn from simple SVG shapes, with a square indigo board, cream face, striped clapper stick, two arms, and orange shoes](../../img/slate-example.svg)

[Open the SVG file](../../img/slate-example.svg) and view its source to see the whole thing.

!!! mascot-thinking "I Am Now a Text File"
    ![Slate looking up with one hand under their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Think about what that means. You can search me, compare two versions of me line by line, and change my frame color with find and replace. The picture and the code are no longer two things.

### SVG Coordinate System

The **SVG coordinate system** says where things go. The point (0, 0) is at the **top left**. The x value grows to the right, and the y value grows **downward**, the opposite of the graphs you drew in math class. Rotation angles that are positive turn **clockwise**.

Numbers in an SVG file are in **user units**, the drawing's own units, which are not necessarily screen pixels.

Worked example: our Slate's face panel is `<rect x="52" y="72" width="96" height="96">`. The x and y give its top-left corner. So the panel runs from 52 to 148 across and from 72 to 168 down, and its center is at (100, 120). To move the eyes *up*, you make their `cy` value *smaller*. Nearly everyone gets that backward once.

!!! mascot-warning "Up Is Down, Briefly"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    If a part moves the opposite way from what you expected, check the sign on y first. Increasing y moves down. Write "down is plus" on a sticky note and keep it until you stop needing it.

### ViewBox

The **viewBox** is the rectangle of user units that the drawing shows, written as `min-x min-y width height`. Our Slate uses `viewBox="0 0 200 220"`. The browser stretches that rectangle to fit the space the element gets on screen.

Display it 400 pixels wide and 440 tall and every unit becomes 2 pixels, so the face center at (100, 120) appears at (200, 240). If the shapes of the box and the space differ, the default is to keep proportions, fit the whole drawing, and center it. Change the four numbers and you can crop or zoom without touching a single shape.

#### Diagram: Coordinate and ViewBox Explorer

<iframe src="../../sims/svg-viewbox-explorer/main.html" width="100%" height="718px" scrolling="no" title="Interactive MicroSim: Coordinate and ViewBox Explorer"></iframe>

[Run Coordinate and ViewBox Explorer Fullscreen](../../sims/svg-viewbox-explorer/main.html){ .md-button }

<details markdown="1">
<summary>Coordinate and ViewBox Explorer</summary>
Type: microsim
**sim-id:** svg-viewbox-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/infographics/tree/main/docs/sims/coordinate-explorer<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>

**Learning Objective:** The learner will calculate where a point in SVG user units appears on screen for a given viewBox and display size, to within 1 pixel.

**Prerequisites:** SVG coordinate system, user units, viewBox (defined in the sections above).

**Evidence of Mastery:** For four cases the learner types the screen x and y before the point is marked. A case is correct when both are within 1 pixel. Mastery is 3 of 4 correct within two attempts.

**Misconceptions:** (1) y grows upward. (2) User units are always pixels. (3) Changing the viewBox moves the shapes in the file.

**Instructional Rationale:** Calculating with a committed answer exposes a wrong axis direction or a missed scale factor at once.

**Content:**

The drawing is Slate from docs/img/slate-example.svg. The point is the center of the face, (100, 120) in user units.

| # | viewBox | Display size | Screen point | Feedback when wrong |
|---|---|---|---|---|
| 1 | 0 0 200 220 | 200 × 220 | (100, 120) | One unit is one pixel here. |
| 2 | 0 0 200 220 | 400 × 440 | (200, 240) | The scale is 2 in both directions. |
| 3 | 0 0 100 110 | 400 × 440 | (400, 480), outside the display | The scale is 4. The viewBox shows only the top-left quarter. |
| 4 | 50 60 100 110 | 400 × 440 | (200, 240) | Subtract the viewBox origin first: (100 − 50) × 4 and (120 − 60) × 4. |

After the challenges the learner can change: viewBox min-x min 0, max 100, step 10, default 0; min-y the same; width min 50, max 400, step 10, default 200. The height is 1.1 times the width.

**Provenance:** Coordinates come from the SVG file named above. Results are computed from the Rules.

**Rules:** Scale = minimum of display width ÷ viewBox width and display height ÷ viewBox height. Screen = (user − viewBox origin) × scale, plus centering offsets, which are zero in all four cases. Parts outside the display are clipped, and the sim says so.

**Learner Activity:**

1. The learner reads the viewBox and display size and types the screen position.
2. The sim draws the result and marks the point.
3. After four cases, the learner adjusts the viewBox and watches what is shown.
4. The learner should notice that the file's shapes never change.

**Feedback:** Four cases in order, two attempts each. Correct: "Found it." First incorrect: "What is the scale, and where does the viewBox start?" Second incorrect: the "Feedback when wrong" text. A count "Correct: n of 4" is shown.

**Starting State:** Case 1 is shown with no point marked. The question on screen is "Where on the screen is the middle of Slate's face?"

**Chapter Anchors:** The face center is (100, 120). The viewBox 0 0 200 220 shown at 400 × 440 puts it at (200, 240).
</details>

## Shapes, Paths, and Curves

### SVG Basic Shapes

The **SVG basic shapes** are six elements for common forms. Use them wherever they fit, because they are short and readable.

| Element | Key attributes | In our Slate |
|---|---|---|
| `<rect>` | x, y, width, height, rx | Board, face panel, clapper stick |
| `<circle>` | cx, cy, r | Pupils, hands, hinge |
| `<ellipse>` | cx, cy, rx, ry | Eyes, shoes |
| `<line>` | x1, y1, x2, y2 | Legs |
| `<polyline>` | points | An open run of straight segments |
| `<polygon>` | points | A closed shape with straight sides |

The `rx` attribute rounds the corners of a rectangle. Here is the worked example, one eye built from two shapes. The order matters: the pupil is written second, so it is drawn on top of the white.

```xml
<ellipse cx="80" cy="105" rx="12" ry="15" fill="#FFFFFF" stroke="#1A237E" stroke-width="3"/>
<circle cx="82" cy="108" r="5" fill="#1A237E"/>
```

To make Slate glance to the viewer's left, change the pupil's `cx` from 82 to 77. One number, one expression.

### SVG Paths

An **SVG path** is the general-purpose shape. The `<path>` element draws any outline, straight or curved, by following instructions in its `d` attribute, which stands for *data*. Think of directing a pen: move here, draw a line to there, curve to that spot, close the loop.

```xml
<path d="M 76 136 Q 100 164 124 136 Z" fill="#1A237E"/>
```

That is Slate's whole smile. It moves the pen to (76, 136), curves down and back up to (124, 136), and closes with a straight line across the top. To open the mouth wider, increase the 164. To frown, make it smaller than 136. A mouth that is a path can change shape, which is why most of [Chapter 15](../15-lip-syncing/index.md) is about paths.

Worked example, opening the mouth in three steps. Only the control point changes, and the two corners stay put:

| Path data | Control point y | Looks like |
|---|---|---|
| `M 76 136 Q 100 140 124 136 Z` | 140 | Nearly closed |
| `M 76 136 Q 100 164 124 136 Z` | 164 | The resting smile |
| `M 76 136 Q 100 188 124 136 Z` | 188 | Wide open, mid-shout |

A quadratic curve reaches only halfway to its control point, so these mouths are 2, 14, and 26 units deep. Code that changes one number can therefore animate a mouth, provided every version keeps the same commands in the same order.

### Path Commands

**Path commands** are the letters inside `d`. Each letter is followed by the numbers it needs.

| Command | Meaning | Numbers |
|---|---|---|
| `M` | Move without drawing | x y |
| `L` | Straight line | x y |
| `H`, `V` | Horizontal or vertical line | x, or y |
| `Q` | Quadratic curve | one control point, then the end |
| `C` | Cubic curve | two control points, then the end |
| `S`, `T` | Smooth continuation of a curve | fewer numbers |
| `A` | Arc of an ellipse | radii, rotation, two flags, end |
| `Z` | Close the shape | none |

A **capital** letter uses absolute positions. A **lowercase** letter measures from where the pen is now. These two paths draw the same square:

```xml
<path d="M 10 10 L 30 10 L 30 30 L 10 30 Z"/>
<path d="M 10 10 h 20 v 20 h -20 Z"/>
```

The second is shorter, and it can be moved by changing only its first two numbers. Tracing tools and optimizers use lowercase commands for that economy.

Worked example: read `M 58 40 h 16 l -12 18 h -16 Z`, one cream stripe on the clapper. Start at (58, 40). Go right 16 to (74, 40). Go down and left to (62, 58). Go left 16 to (46, 58). Close back to the start. It is a slanted parallelogram.

Two more commands reward a closer look. The **arc** command, `A rx ry rotation large-arc sweep x y`, draws part of an ellipse from the pen to (x, y). There are usually four arcs that fit two points and two radii, and the two **flags**, each 0 or 1, pick one: `large-arc` chooses the long way or the short way, and `sweep` chooses clockwise or not. For example, `M 76 136 A 24 24 0 0 0 124 136 Z` is a half-circle mouth: it starts at the left corner and, with `sweep` at 0, curves downward to the right corner. If your arc bulges the wrong way, flip `sweep`.

The **smooth** commands `S` and `T` continue a curve by mirroring the previous control point, so the join has no kink and you type two fewer numbers. A wavy eyebrow is `M 66 84 Q 74 76 82 84 T 98 84`.

### Bezier Curves

A **Bezier curve** is a smooth curve defined by a start point, an end point, and one or two points that pull it. SVG's `Q` draws a **quadratic** curve with one pulling point, and `C` draws a **cubic** curve with two. These are the curves behind fonts, design tools, and the easing curves of [Chapter 3](../03-principles-of-animation/index.md).

The curve starts at the first point, *heads toward* the pulling point, and arrives at the end coming *from* the last pulling point. It usually never touches the pulling points. For a cubic with points \( P_0, P_1, P_2, P_3 \), the position at a fraction \( t \) from 0 to 1 is:

\[ B(t) = (1-t)^3 P_0 + 3(1-t)^2 t\, P_1 + 3(1-t) t^2 P_2 + t^3 P_3 \]

You will almost never compute this by hand. Do it once to see that nothing magic is going on. Take `M 0 0 C 0 100, 100 100, 100 0` at \( t = 0.5 \). The four weights are 0.125, 0.375, 0.375, and 0.125. Then x is \( 0.375 \times 100 + 0.125 \times 100 = 50 \), and y is \( 0.375 \times 100 + 0.375 \times 100 = 75 \). The curve's lowest point on screen is at 75, well short of the control points at 100.

### Control Points

The pulling points are called **control points**, and the line from an end of the curve to its control point is a **handle**. The handle's direction sets the direction the curve leaves in, and its length sets how strongly it goes that way. Where two curves meet, the join looks smooth when the two handles lie on one straight line. Put them at an angle and you get a corner, which is what you want at the corner of a mouth.

!!! mascot-encourage "Curves Bend Everybody at First"
    ![Slate giving a thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Nobody types good curves from imagination. Drag a handle, watch, and drag again until your eye is happy. You have been judging curves since you first saw a smile, so you are better qualified than you feel.

#### Diagram: Mouth Curve Workshop

<iframe src="../../sims/mouth-curve-workshop/main.html" width="100%" height="690px" scrolling="no" title="Interactive MicroSim: Mouth Curve Workshop"></iframe>

[Run Mouth Curve Workshop Fullscreen](../../sims/mouth-curve-workshop/main.html){ .md-button }

<details markdown="1">
<summary>Mouth Curve Workshop</summary>
Type: microsim
**sim-id:** mouth-curve-workshop<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** construct<br/>

**Learning Objective:** The learner will construct three mouth shapes by placing the control points of two cubic curves to match a target outline.

**Prerequisites:** SVG path, path commands M, C, and Z, Bezier curve, control point, handle (defined in the sections above).

**Evidence of Mastery:** For each of three targets the learner adjusts the control points and submits. A match passes when every control point is within 8 user units of its target. Mastery is all three targets passed.

**Misconceptions:** (1) A curve passes through its control points. (2) Moving an end point and moving a control point do the same thing.

**Instructional Rationale:** Constructing a target shape forces the learner to predict how each handle pulls the curve.

**Content:**

The mouth is the path M 76 136 C x1 y1, x2 y2, 124 136 C x3 y3, x4 y4, 76 136 Z. The end points are fixed. The path text updates as points move.

| Target | (x1, y1) | (x2, y2) | (x3, y3) | (x4, y4) | Why (shown as feedback) |
|---|---|---|---|---|---|
| Smile | (84, 140) | (116, 140) | (112, 164) | (88, 164) | A flat top and a deep bottom curve read as a smile. |
| Surprised "oh" | (76, 112) | (124, 112) | (124, 164) | (76, 164) | Handles straight up and down make a round opening. |
| Closed lips | (92, 136) | (108, 136) | (108, 138) | (92, 138) | Top and bottom nearly meet, as for M. |

Starting control points: (92, 136), (108, 136), (108, 150), (92, 150).

**Provenance:** The targets are illustrative shapes written for this sim.

**Rules:** x from 60 to 140 and y from 100 to 180, step 2, user units. Each point can be moved with a pointer or the keyboard. A control point passes when its straight-line distance to the target is <= 8.

**Learner Activity:**

1. The learner sees a faint target outline and the current mouth.
2. The learner moves control points and watches the curve and the path text.
3. The learner submits. Points outside tolerance are marked.
4. The learner should notice that the curve does not touch the control points.

**Feedback:** Unlimited attempts per target. Pass: "Matched!" plus the Why text. Fail: "n of 4 points are close. Move the marked handles." A count of targets passed is shown.

**Starting State:** The first target is shown over the starting mouth. The question on screen is "Can you make Slate's mouth match the outline?"

**Chapter Anchors:** The mouth's end points are (76, 136) and (124, 136).
</details>

## Color

### Fills and Strokes

A **fill** is the paint inside a shape. A **stroke** is the paint along its outline. Set them with attributes such as `fill`, `stroke`, and `stroke-width`, or with CSS. CSS wins over the attributes, which lets one drawing take a new color scheme without editing shapes.

```css
#board rect:first-of-type { fill: #3F51B5; }
```

The stroke is centered on the edge, so a 4-unit stroke adds 2 units outward. Remember that when a part seems a hair too big. For round ends on arms and legs, use `stroke-linecap="round"`. A path that crosses itself or has a hole needs a rule for what counts as inside, set with `fill-rule`, where `nonzero` (the default) looks at the drawing direction and `evenodd` simply alternates.

### Gradients

A **gradient** is a smooth blend between colors, used as a fill. You define it once inside `<defs>`, a section for things that are stored but not drawn directly, and refer to it by id.

```xml
<defs>
  <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFF3DC"/>
    <stop offset="1" stop-color="#FFE0A3"/>
  </linearGradient>
</defs>
<rect width="96" height="96" fill="url(#glow)"/>
```

Slate's style uses flat color only, so Slate declines. Gradients suit shaded art, and they add complexity that a tracing tool may turn into dozens of bands.

## Building a Body That Can Move

### SVG Groups

An **SVG group**, the `<g>` element, bundles shapes so that they behave as one. Attributes and transforms on the group apply to everything inside it. Groups can nest, which gives a character its skeleton: the hand inside the forearm, inside the arm.

```xml
<g id="arm-right">
  <path d="M 158 122 Q 182 130 178 158" fill="none" stroke="#3F51B5" stroke-width="9"/>
  <circle cx="178" cy="162" r="9" fill="#FFF3DC"/>
</g>
```

Rotate `arm-right` and the hand comes along, because it lives inside. That is the same parent and child idea as the DOM tree in Chapter 1.

Worked example: a two-part arm that bends at the elbow. The forearm group sits inside the upper arm group, so turning the shoulder carries both, while turning the elbow carries only the forearm and hand:

```xml
<g id="arm-right">
  <line x1="158" y1="122" x2="176" y2="142" stroke="#3F51B5" stroke-width="9"/>
  <g id="forearm-right">
    <line x1="176" y1="142" x2="178" y2="162" stroke="#3F51B5" stroke-width="9"/>
    <circle cx="178" cy="162" r="9" fill="#FFF3DC"/>
  </g>
</g>
```

Here the shoulder is at (158, 122) and the elbow at (176, 142). Rotate `forearm-right` about the elbow to wave, and rotate `arm-right` about the shoulder to raise the whole limb.

### Layer Order

**Layer order** is the order in which shapes are painted. SVG paints in the order the elements are written: **later means on top**. It works like stacking paper cutouts. There is no `z-index` for SVG shapes in ordinary use, so to bring something forward you move it later in the file.

Our Slate is written from back to front: legs, shoes, arms, board, eyes, mouth, clapper, hinge. The arms come before the board, so their shoulders tuck neatly behind the frame. A wave that should cross *in front of* the face needs the arm written after the face, or moved there by script.

!!! mascot-tip "Name It From the Back"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Write your layers in the order you would cut and glue them: background parts first, face details last. When something is invisible, it is usually hiding behind a later neighbor, so check the order before you suspect the coordinates.

Worked example: in our file the pupils are written after the eye whites. Move one `<circle>` pupil above its `<ellipse>` and the pupil vanishes, because the white is now painted over it. Nothing about its coordinates changed. When you must move a part to the front from code, `element.parentNode.appendChild(element)` makes it the last child, and so the top layer among its siblings.

### Named SVG Layers

A **named SVG layer** is a group with a meaningful `id` for one part of the character. The names are the contract between your art and your code. If the script asks for `mouth` and the artist saved `path4821`, nothing moves.

| Layer id | Contains | Will later be asked to |
|---|---|---|
| `board` | Frame and face panel | Tilt and bob |
| `clapper` | Stick and stripes | Open and snap |
| `eyes` | Whites and pupils | Look and blink |
| `mouth` | Mouth shape | Speak |
| `arm-left`, `arm-right` | Arm and hand | Point and wave |

Use lowercase words joined by hyphens, name sides from the viewer's point of view, and never reuse an id on a page. Script then finds a part with `document.querySelector("#mouth")`.

Worked example: a small check that the art keeps its side of the contract. It lists any required layer that is missing, which is worth running every time artwork is exported again:

```js
const required = ["board", "clapper", "eyes", "mouth", "arm-left", "arm-right"];
const missing = required.filter(id => !document.getElementById(id));
console.log(missing);   // an empty list means every layer is present
```

Optimizers are a common cause of a failed check, because some remove or shorten ids to save bytes. Tell the tool to keep them.

#### Diagram: Layer Stack Puzzle

<iframe src="../../sims/svg-layer-stack/main.html" width="100%" height="742px" scrolling="no" title="Interactive MicroSim: Layer Stack Puzzle"></iframe>

[Run Layer Stack Puzzle Fullscreen](../../sims/svg-layer-stack/main.html){ .md-button }

<details markdown="1">
<summary>Layer Stack Puzzle</summary>
Type: microsim
**sim-id:** svg-layer-stack<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** organize<br/>

**Learning Objective:** The learner will organize seven named layers of Slate into a painting order that shows every part correctly.

**Prerequisites:** SVG group, layer order, named layer (defined in the sections above).

**Evidence of Mastery:** The learner arranges the layers and submits. The order is correct when every constraint in Rules holds. Mastery is a correct order within two submissions.

**Misconceptions:** (1) Elements written first appear on top. (2) Position on screen decides what covers what.

**Instructional Rationale:** Seeing parts vanish under a wrong order, then fixing it, ties file order to what is visible.

**Content:**

Layers, shown to the learner in this shuffled order: eyes, clapper, legs, mouth, board, hinge, arms. Each is drawn from the matching group of docs/img/slate-example.svg, with shoes included in legs.

**Provenance:** Shapes come from the SVG file named above.

**Rules:** A list from back to front is correct when: legs is before board; arms is before board; board is before eyes and before mouth; clapper is before hinge. Any order meeting all of these is accepted.

**Learner Activity:**

1. The learner moves layers up and down the list, and the picture redraws.
2. The learner submits.
3. The sim names each broken constraint.

**Feedback:** Two submissions, then one correct order is shown. Correct: "Everyone is visible. Nicely stacked." Incorrect, one line per broken constraint: "<front part> is hidden or overlapped wrongly by <back part>. Later paints on top." 

**Starting State:** The shuffled order is applied, so the eyes and mouth are hidden behind the board. The question on screen is "Where did Slate's face go?"

**Chapter Anchors:** Later elements are painted on top. There are seven layers.
</details>

### SVG Symbols and Reuse

**SVG symbols and reuse** means defining a drawing once and placing copies of it with `<use>`. A `<symbol>` holds the definition, with its own viewBox, and is not drawn until used.

```xml
<symbol id="stripe" viewBox="0 0 28 18">
  <path d="M 12 0 h 16 l -12 18 h -16 Z" fill="#FFF3DC"/>
</symbol>
<use href="#stripe" x="46" y="40" width="28" height="18"/>
<use href="#stripe" x="80" y="40" width="28" height="18"/>
```

Change the symbol and every copy changes. It is handy for stripes, teeth, and confetti. Two identical eyes can share a symbol, though parts that must move independently are easier as separate groups.

## Moving the Parts

### SVG Transforms

An **SVG transform** moves, turns, or resizes an element without rewriting its points. It goes in the `transform` attribute, or in CSS.

| Transform | Effect |
|---|---|
| `translate(x, y)` | Slides it |
| `rotate(a)` or `rotate(a, cx, cy)` | Turns it `a` degrees, optionally about a point |
| `scale(sx, sy)` | Resizes from the origin |

In a list such as `transform="translate(20, 0) rotate(30)"`, the simplest way to read it is from **right to left**: the shape is rotated in its own space, and then the result is slid. Swapping the two gives a different picture. Transforms also add up down the tree, so a rotated arm carries its rotated hand.

Worked example, the wave from Chapter 3:

```js
const arm = document.querySelector("#arm-right");

function setArm(degrees) {
  arm.setAttribute("transform", `rotate(${-degrees}, 158, 122)`);
}
```

The point (158, 122) is Slate's shoulder. The angle is negated because positive angles turn clockwise, and raising the arm on the viewer's right is counterclockwise. `setArm(125)` lifts the arm, and `setArm(0)` rests it.

Order is easiest to believe with numbers. Take a point at (10, 0). With `translate(20, 0) rotate(90)`, rotate first: (10, 0) turns to (0, 10), then slides to (20, 10). With `rotate(90) translate(20, 0)`, slide first to (30, 0), then turn to (0, 30). The same two instructions put the point in two different places.

### Transform Origin

The **transform origin** is the fixed point that a rotation or scale happens around. It is the **pivot**. In the `rotate(a, cx, cy)` form, the last two numbers set it. In CSS you use `transform-origin`, and here SVG surprises HTML developers. An HTML element turns around its own center by default. An SVG element turns around the drawing's (0, 0) by default, so a rotated arm can fly off like a boomerang.

```css
#arm-right   { transform-origin: 158px 122px; }
#clapper     { transform-origin: 46px 58px; }
.spin-center { transform-box: fill-box; transform-origin: center; }
```

The first two lines give pivots in the drawing's units, at the shoulder and the hinge. The third uses `transform-box: fill-box`, which makes the origin relative to the element's own bounding box.

!!! mascot-warning "The Helicopter Incident"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Pivot in the middle of the arm and I stop waving and start being a helicopter. If a part orbits or slides when it should swing, the origin is wrong. Draw a small dot at the pivot while you debug, and move it to the joint.

#### Diagram: Find the Pivot

<iframe src="../../sims/svg-pivot-finder/main.html" width="100%" height="687px" scrolling="no" title="Interactive MicroSim: Find the Pivot"></iframe>

[Run Find the Pivot Fullscreen](../../sims/svg-pivot-finder/main.html){ .md-button }

<details markdown="1">
<summary>Find the Pivot</summary>
Type: microsim
**sim-id:** svg-pivot-finder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/geometry-course/tree/main/docs/sims/rotation-explorer<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** diagnose<br/>

**Learning Objective:** The learner will diagnose a wrongly placed transform origin from the way a part moves and correct it.

**Prerequisites:** transform, rotate, transform origin, pivot (defined in the sections above).

**Evidence of Mastery:** For three faulty rotations the learner first chooses which joint the pivot should be at, then places it. A case is correct when the choice matches and the placed pivot is within 5 user units of the target. Mastery is 3 of 3 within two attempts each.

**Misconceptions:** (1) Parts rotate around their centers by default in SVG. (2) The rotation angle is wrong when the part moves oddly.

**Instructional Rationale:** Diagnosing from motion is the skill needed when a rig misbehaves.

**Content:**

| # | Part | Faulty pivot | Correct pivot | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | arm-right | (0, 0) | (158, 122), the shoulder | It was turning about the drawing's corner. |
| 2 | clapper | (100, 49), its middle | (46, 58), the hinge | A clapper opens at its hinge, not its middle. |
| 3 | arm-left | (22, 162), the hand | (42, 122), the shoulder | The hand stayed put while the shoulder swung. |

The rotation is 60 degrees in the natural direction for each part: arm-right −60, clapper −10 beyond its resting tilt, arm-left +60.

**Provenance:** Coordinates come from docs/img/slate-example.svg.

**Rules:** Rotation is shown once on request and returns to rest. The pivot can be moved in steps of 1 user unit with a pointer or keyboard.

**Learner Activity:**

1. The learner plays the faulty rotation.
2. The learner chooses the joint that should stay still.
3. The learner places the pivot and replays.

**Feedback:** Three cases, two attempts each. Correct: "Pinned." plus the Why text. Incorrect: "Which point should not move?" After the second miss, the correct pivot is shown with the Why text. A count "Correct: n of 3" is shown.

**Starting State:** Slate is at rest and case 1 is ready. The question on screen is "Why is the arm flying away?"

**Chapter Anchors:** The shoulder is at (158, 122) and the hinge at (46, 58).
</details>

### Clip Paths

A **clip path** is a shape used as a cookie cutter. Whatever is clipped shows only inside it. Our clapper stripes are longer than convenient, and a `<clipPath>` shaped like the stick trims them:

```xml
<clipPath id="stick-shape">
  <rect x="40" y="40" width="120" height="18" rx="3"/>
</clipPath>
<g clip-path="url(#stick-shape)"><!-- stripes here --></g>
```

The most useful case for a mascot is an eye. Clip the pupil to the shape of the eye white, and it can roll toward the edge without ever leaving the eye. Without the clip, a sideways glance produces a pupil parked on Slate's cheek. The same trick keeps teeth and tongue inside a mouth.

The clip shape uses the same coordinates as the drawing it trims, and it is never painted itself. If everything disappears after you add `clip-path`, the usual causes are a misspelled id in `url(#…)` or a clip shape placed somewhere else on the drawing. Temporarily draw the same shape as a red outline to see where your cookie cutter really is.

### SVG Masks

An **SVG mask** also hides parts of a drawing, but by brightness instead of a hard edge. Where the mask is white the content shows, where it is black the content is hidden, and gray shows it partly. Masks make soft fades that a clip path cannot. They cost more to draw, and flat cartoons rarely need them, so reach for a clip path first.

## Worked Take: Teach Slate to Glance

Now put the parts of this chapter to work on one job: Slate should look toward a diagram on the viewer's left, without the pupils escaping the eyes.

**Step 1: Name what moves.** Only the pupils move. Give them their own group, and leave the whites where they are.

**Step 2: Fence them in.** Make a clip path shaped like the two eye whites, so a pupil can never cross an outline.

**Step 3: Move the group.** One transform carries both pupils together, which keeps Slate from going cross-eyed.

```xml
<clipPath id="eye-shape">
  <ellipse cx="80" cy="105" rx="12" ry="15"/>
  <ellipse cx="120" cy="105" rx="12" ry="15"/>
</clipPath>
<g id="eyes">
  <ellipse cx="80" cy="105" rx="12" ry="15" fill="#FFFFFF" stroke="#1A237E" stroke-width="3"/>
  <ellipse cx="120" cy="105" rx="12" ry="15" fill="#FFFFFF" stroke="#1A237E" stroke-width="3"/>
  <g clip-path="url(#eye-shape)">
    <g id="pupils">
      <circle cx="82" cy="108" r="5" fill="#1A237E"/>
      <circle cx="118" cy="108" r="5" fill="#1A237E"/>
    </g>
  </g>
</g>
```

The order inside `eyes` matters: whites first, pupils second, so the pupils are painted on top. The clip sits on an outer group and the movement on an inner one, so the fence stays put while the pupils travel.

**Step 4: Drive it from code.** This function takes a horizontal and a vertical offset in user units and slides the pupil group. Negative x looks left.

```js
const pupils = document.querySelector("#pupils");

function look(dx, dy) {
  pupils.setAttribute("transform", `translate(${dx}, ${dy})`);
}

look(-5, 0);   // glance left
look(0, 0);    // back to the reader
```

**Step 5: Add the timing from Chapter 3.** A glance is quick, around a tenth of a second, followed by a hold long enough for the reader to follow it. The eyes move first, and any arm follows.

**Step 6: Check the extremes.** Try `look(-20, 0)`. The pupils slide to the edge and are cut off by the clip instead of landing on Slate's frame. That looks odd too, so also limit the values your code will accept.

The whole feature is one clip path, one extra group, and a three-line function. No new artwork was needed, which is the payoff for naming parts.

## SVG or Canvas?

### HTML Canvas

The **HTML canvas** is a rectangle of pixels that your JavaScript paints on. You already met its cousin if you have used p5.js. You issue drawing commands, the pixels change, and the canvas remembers only the pixels.

```js
const ctx = document.querySelector("canvas").getContext("2d");
ctx.fillStyle = "#3F51B5";
ctx.fillRect(40, 60, 120, 120);
```

Those lines paint a square. Afterward there is no square object to click or rotate. To move it, you clear the canvas and paint everything again.

### SVG and Canvas Comparison

The **SVG and canvas comparison** comes down to what the browser remembers.

| Question | SVG | Canvas |
|---|---|---|
| What is kept? | Every shape as a node | Only pixels |
| Change one part | Set an attribute | Redraw the frame |
| Text description and events per part | Built in or easy to add | You build them yourself |
| Many thousands of items | Slows down | Handles them better |
| Recording video frames | Via a page screenshot | Straightforward |

For a mascot with a few dozen shapes, SVG is the natural choice. Canvas earns its keep for particle storms, such as a thousand pieces of celebration confetti, which I would have to sweep up.

## Choosing How Far to Go

### Hybrid Animation

**Hybrid animation** keeps the original raster picture and draws moving vector parts on top of it. This is level 2 of the three levels. To make a mouth talk, cover the painted mouth with a patch of the surrounding color, and draw SVG mouth shapes over the patch.

```xml
<svg viewBox="0 0 1149 1185">
  <image href="neutral.png" width="1149" height="1185"/>
  <ellipse id="mouth-patch" cx="575" cy="640" rx="130" ry="60" fill="#FFF3DC"/>
  <path id="mouth" d="M 500 630 Q 575 690 650 630 Z" fill="#1A237E"/>
</svg>
```

The coordinates here are illustrative; you would measure the real mouth on the picture. Hybrid works well when the skin or fur around the mouth is a flat color. It struggles over gradients and texture, where the patch shows. The download includes the whole picture, so shrink and compress it first.

### Full Vector Animation

**Full vector animation** draws every part as SVG, so any part can move or change shape. It is level 3. The character scales to any size, the file can be very small, and new gestures cost a few numbers. The price is the work of getting clean, separated, named shapes.

Worked example: choosing for three characters.

| Character | Art | Sensible level | Reason |
|---|---|---|---|
| Bailey | Textured fur | Hybrid | Fur is painful to trace; a mouth patch is not |
| Slate | Flat color, simple shapes | Full vector | Easy to draw cleanly and used in every chapter |
| A guest who appears once | Any | Pose swap | Not worth rigging |

One warning about the path to level 3: tracing seven poses one at a time does not produce it. Each trace has different shapes and point counts, so one pose cannot change smoothly into another. A full rig starts from **one** master drawing, and the other poses serve as guides for moving its parts.

!!! mascot-neutral "Diet Report"
    ![Slate standing with a small smile](../../img/mascot/neutral.png){ class="mascot-admonition-img" }
    The simplified me in this chapter weighs about 2 kilobytes, against 785 for my neutral picture. I have lost some detail along with the weight. The real tracing comes in Chapter 6, and I expect to keep my good side.

#### Diagram: Pick the Animation Level

<iframe src="../../sims/animation-level-picker/main.html" width="100%" height="679px" scrolling="no" title="Interactive MicroSim: Pick the Animation Level"></iframe>

[Run Pick the Animation Level Fullscreen](../../sims/animation-level-picker/main.html){ .md-button }

<details markdown="1">
<summary>Pick the Animation Level</summary>
Type: microsim
**sim-id:** animation-level-picker<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** select<br/>
**Learning Objective:** The learner will select pose swap, hybrid, or full vector animation for six characters and give the deciding reason.

**Prerequisites:** pose swap, hybrid animation, full vector animation (defined in Chapter 3 and the sections above).

**Evidence of Mastery:** For each of six briefs the learner chooses a level and one of three reasons. A brief is correct only when both match. Mastery is 5 of 6 on the first attempt.

**Misconceptions:** (1) The highest level is always best. (2) Tracing seven poses separately gives a full rig.

**Instructional Rationale:** Weighing art style against frequency of use is the judgment the objective names.

**Content:**

| # | Brief | Correct level | Correct reason | Other reasons offered |
|---|---|---|---|---|
| 1 | A flat-color mascot that speaks in every chapter | Full vector | Simple art, used often, repays the work | "Vector art cannot be still"; "It has seven poses" |
| 2 | A furry mascot with soft shading that must talk | Hybrid | The fur is hard to trace, and a mouth patch is enough | "Fur cannot be downloaded"; "It appears once" |
| 3 | A one-off promo due tomorrow | Pose swap | Existing pictures give the fastest result | "Promos cannot use SVG"; "Video needs no pictures" |
| 4 | A mascot that needs many new gestures over a year | Full vector | New gestures cost a few numbers once parts exist | "Raster art cannot be shown"; "Gestures need pixels" |
| 5 | A guest character that says one short tip | Pose swap | A single appearance does not repay a rig | "Guests cannot talk"; "Rigs are only for birds" |
| 6 | A painted character on a plain flat face area that needs a mouth | Hybrid | The picture stays and only the mouth is drawn over it | "Painted art is always traced first"; "Mouths must be raster" |

**Provenance:** The levels and reasons follow this chapter and Chapter 3.

**Rules:** Each brief has one correct level and reason. Reasons are shown shuffled.

**Learner Activity:**

1. The learner reads a brief and chooses a level.
2. The learner chooses a reason.
3. The sim reveals the judgment.

**Feedback:** Six briefs, fixed order, one attempt each. Both right: "Cast well." Level right only: "Right level, different reason." with the correct reason. Level wrong: "Look at the art and how often it appears." with the correct level and reason. A count "Correct: n of 6" is shown.

**Starting State:** Brief 1 is shown with three levels. The question on screen is "How far would you go?"

**Chapter Anchors:** There are three levels: pose swap, hybrid, and full vector.
</details>

## Before You Go

- **Raster** images store pixels. **Vector** images store shapes and stay sharp at any size.
- **SVG** is text. Put it **inline** when code must reach the parts.
- (0, 0) is top left and y grows down. The **viewBox** maps drawing units to the screen.
- Use **basic shapes** where you can and **paths** where you must. **Bezier** handles set the curve.
- **Fill** and **stroke** paint; **gradients** blend; **symbols** reuse.
- **Groups** make parts, **layer order** decides what covers what, and **names** connect art to code.
- **Transforms** move parts, and the **transform origin** decides whether they look jointed or airborne.
- **Clip paths** and **masks** hide. **Canvas** paints pixels and forgets the shapes.

### Take Two: Try It Yourself

Save the Slate SVG from this chapter and edit it in a text editor: make Slate look to the viewer's left, turn the smile into an "oh", open the clapper wide, and raise the right arm using `rotate`.

??? question "Check your work"
    Move each pupil's `cx` 4 or 5 units smaller. Replace the mouth with an ellipse or a two-curve path. Change the clapper's `rotate(-10 46 58)` to about `rotate(-20 46 58)`. Much farther, and the tip leaves the viewBox and is cut off. Add `transform="rotate(-125 158 122)"` to the `arm-right` group. If a part jumps somewhere strange, check the last two numbers.

You can now read and edit a character made of shapes. [Chapter 5](../05-character-art-with-ai/index.md) produces the artwork that those shapes will be traced from.

!!! mascot-celebration "You Took Me Apart, Carefully"
    ![Slate jumping with both arms raised among pieces of confetti](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can read a path, place a curve, stack named layers, and pin a pivot at the joint instead of the drawing's corner. I have never felt so well organized.

[See Annotated References](./references.md)
