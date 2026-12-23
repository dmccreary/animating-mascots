---
title: "Tracing Pictures into Vector Paths"
description: "Covers the tools that trace raster art into SVG, the camera lucida method for redrawing each part accurately, and how to simplify and clean up the result."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 12:00:42"
version: 1.11
---

# Tracing Pictures into Vector Paths

## Summary

This chapter covers the tools that trace raster art into SVG, the camera lucida method for redrawing each part accurately, and how to simplify and clean up the result. It explains why small drawings should be enlarged first, compares automatic, hand-guided, agent-drawn, and commercial tracing methods, and shows how to fix seams, speckles, and extra points. After this chapter, students will be able to turn a mascot pose into a small, clean SVG file that is ready to rig.

## Concepts Covered

This chapter covers the following 25 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Catmull-Rom Splines | 1 |
| Path Winding Direction | 150 |
| Path Point Count | 485 |
| SVG Optimization | 3 |
| Inkscape Editor | 349 |
| Image Upscaling | 4 |
| Image Tracing | 700 |
| Color Quantization | 343 |
| Edge Detection | 335 |
| Curve Fitting | 334 |
| Corner Detection | 1 |
| Stacked and Cutout Layers | 338 |
| Tracing Seams | 331 |
| Speckle Removal | 4 |
| Path Simplification | 331 |
| VTracer Tool | 3 |
| Potrace Tool | 1 |
| Trazor Tool | 3 |
| Guided Hand Tracing | 18 |
| Camera Lucida Tracing | 15 |
| Agent-Drawn Vector Shapes | 3 |
| AI-Generated SVG | 3 |
| Commercial Vectorizers | 3 |
| Tracing Method Comparison | 2 |
| Traced SVG Cleanup | 330 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 4: SVG Graphics for Characters](../04-svg-graphics-for-characters/index.md)
- [Chapter 5: Creating Character Art with AI](../05-character-art-with-ai/index.md)

---

!!! mascot-welcome "From Paint to Parts"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Your mascot is still a flat picture, and a flat picture cannot lift a finger. By the end of this chapter you will have it as a small, tidy SVG file with parts you can name and move. Sound and picture, together!

[Chapter 5](../05-character-art-with-ai/index.md) gave you a raster drawing: a grid of colored pixels. [Chapter 4](../04-svg-graphics-for-characters/index.md) showed why animation wants shapes. This chapter crosses that gap. You will let a program guess the shapes, find out where it guesses badly, and then redraw the drawing properly.

## How a Tracer Sees

### Image Tracing

**Image tracing**, also called *vectorizing*, turns a raster image into vector shapes. The tracer looks at pixels and writes SVG paths that would paint roughly the same picture. It does not know what it is looking at. It sees a patch of orange, not a shoe, so the result has no layers called `shoe` and no idea that two patches belong to one arm.

Most color tracers work through the same four jobs in order:

1. **Simplify the colors,** so that each patch is one flat color.
2. **Find the boundaries** between patches.
3. **Fit lines and curves** along those boundaries.
4. **Stack the shapes** into an SVG file.

Each job has its own way of going wrong, which is useful, because it tells you which setting to change. The next sections take them one at a time.

Worked example: you trace a 400 by 400 pixel drawing of Slate that uses five colors. The first result has 212 paths. Five colors should not need 212 shapes. The extras are slivers along the outlines, where the drawing's smooth edges contain in-between shades. The fix is not to delete 200 paths by hand. It is to go back to job 1 and tell the tracer that there are only five colors.

!!! mascot-thinking "A Tracer Copies, It Does Not Understand"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A traced picture can look perfect and still be useless for animation. I once came out of a tracer as one enormous shape that was part face, part elbow. It looked great right up until somebody asked me to wave.

It helps to know what the tracer hands back. Each patch of color becomes one `<path>` element with a fill and a long `d` string. The file has no groups, no meaningful names, and no record of which patch was drawn first by the artist.

```xml
<svg viewBox="0 0 400 400">
  <path d="M 84 120 C 85 112 92 106 101 106 ..." fill="#3F51B5"/>
  <path d="M 104 144 C 104 138 109 133 116 133 ..." fill="#FFF3DC"/>
  <!-- and many more, in the tracer's order -->
</svg>
```

| Stage | Takes in | Hands on | Typical setting |
|---|---|---|---|
| Simplify colors | Pixels | A few flat colors | Palette or color limit |
| Find boundaries | Flat colors | Staircase outlines | Source size |
| Fit curves | Staircases | Lines and curves | Tolerance, corner threshold |
| Stack shapes | Curves | An SVG file | Stacked or cutout |

**Worked example: diagnosing a first trace.** Read the output file before you judge the picture. Count the `<path>` elements, then count the distinct `fill` values. These two lines do it in the browser console with the SVG open:

```javascript
const paths = [...document.querySelectorAll('path')];
console.log(paths.length, new Set(paths.map(p => p.getAttribute('fill'))).size);
```

The first number is how many shapes you have, and the second is how many colors. Suppose the result is 212 paths in 61 colors, for a drawing you know has 5. The colors are the clue: the tracer kept the edge blends, so quantization needs attention. Suppose instead it is 212 paths in exactly 5 colors. Now the colors are right and the extra shapes are specks or broken outlines, so look at speckle removal and the source picture. One measurement sends you to the correct setting instead of turning every knob at once.

### Color Quantization

**Color quantization** reduces an image to a small set of colors. A drawing that looks like five colors usually holds hundreds, because edge pixels are blends of their neighbors. That smoothing is called **anti-aliasing**. A tracer that keeps every blend makes a separate thin shape for each one.

You control quantization in one of three ways. You can set the **maximum number of colors**, supply an exact **palette** (the list of allowed colors), or set the **color precision**, which is how finely the tracer tells colors apart. When you know your colors, as you do from a character reference sheet, a palette is the most predictable choice.

Worked example: Slate's palette is indigo `#3F51B5`, orange `#FF9800`, cream `#FFF3DC`, navy `#1A237E`, and white. Each pixel is moved to the nearest of those five. A pixel on the edge between navy outline and cream face, a muddy in-between color, becomes one or the other.

| Colors allowed | What happens to Slate |
|---|---|
| 2 | The face and frame merge with their neighbors. The character is unreadable. |
| 5 | One color per real color. Shapes are clean. |
| 32 | Edge blends survive as thin rings around every outline. |

More colors is not more faithful. It is faithful to the blur.

Under the hood, "nearest color" usually means the smallest straight-line distance between two colors treated as points with red, green, and blue coordinates:

\[ d = \sqrt{(r_1 - r_2)^2 + (g_1 - g_2)^2 + (b_1 - b_2)^2} \]

Some tracers measure in a color space closer to human vision, such as Oklab, and may choose differently. The idea is the same.

**Worked example: the pixel that joins the wrong team.** Take an edge pixel between Slate's navy outline and the cream face that is 60 percent cream and 40 percent navy. Its color works out to about (163, 160, 182). Measure the distance to every palette color:

| Palette color | RGB | Distance from (163, 160, 182) |
|---|---|---|
| Indigo `#3F51B5` | (63, 81, 181) | 128 |
| Cream `#FFF3DC` | (255, 243, 220) | 129 |
| White | (255, 255, 255) | 151 |
| Navy `#1A237E` | (26, 35, 126) | 194 |
| Orange `#FF9800` | (255, 152, 0) | 204 |

The winner is indigo, by a nose, although no indigo is anywhere near this edge. A row of such pixels becomes a thin indigo sliver between the outline and the face. This is why a correct palette can still leave stray shapes. The cures are to trace a larger image, so that blended pixels are a smaller share of each edge, to remove specks, and to delete the slivers during cleanup.

**Choosing the number.** Start with the number of colors on your character reference sheet. If a shape disappears, the palette is missing its color. Add that one color rather than raising the limit, because a higher limit lets the blends back in along with it.

### Edge Detection

**Edge detection** finds where one region ends and another begins, by looking for places where neighboring pixels differ sharply. In a flat color drawing the edges are easy: after quantization, an edge is wherever the color number changes. In a photograph or a shaded painting, colors drift gradually and the tracer has to choose where a boundary is. That is why [Chapter 5](../05-character-art-with-ai/index.md) asked for flat colors and clear outlines.

The detected edge is a staircase, because it follows the sides of square pixels. Consider a diagonal edge across a small grid:

| Image size | Steps along one side of the clapper stick | What the tracer sees |
|---|---|---|
| 100 px wide | About 6 large steps | A real zigzag, or perhaps a line |
| 800 px wide | About 48 tiny steps | Clearly a straight line |

Worked example: Slate's clapper stick is tilted 10 degrees. Traced from a tiny image, one straight side came out as three slightly bent pieces. Traced from a large one, it came out as one line. The drawing did not improve. The evidence about where the edge runs did.

On a quantized image you can picture the whole job as a grid of color numbers. Here 1 is navy and 2 is cream, along a slanted outline:

```text
1 1 1 1 1 2 2 2
1 1 1 1 2 2 2 2
1 1 1 2 2 2 2 2
1 1 2 2 2 2 2 2
```

An edge runs wherever a 1 touches a 2. Following those borders gives a staircase that steps one pixel sideways for each pixel down. The tracer records the staircase faithfully and leaves it to curve fitting to decide that it means a straight diagonal.

**Worked example: how much the staircase can mislead.** The true edge can be anywhere within about half a pixel of the recorded steps. On a picture 100 pixels wide, half a pixel is 0.5 percent of the character's width. On one 800 pixels wide it is about 0.06 percent. When both are shown at a width of 800 screen pixels, the first can be off by 4 screen pixels, which you can see, and the second by half a pixel, which you cannot.

| Source width | Possible error when displayed 800 px wide |
|---|---|
| 100 px | 4 px |
| 400 px | 1 px |
| 800 px | 0.5 px |
| 3200 px | about 0.13 px |

Two kinds of edge cause most trouble. A **soft edge**, such as a drop shadow, has no single place where one color stops, so the boundary wanders. A **thin line**, one or two pixels wide, has two edges so close together that they may merge or break into dashes. Both are problems in the source drawing, and both are easier to fix there, with flat fills and a thicker outline, than in the traced file.

### Curve Fitting

**Curve fitting** replaces the staircase with a few straight lines and Bézier curves that stay close to it. It is the step that makes output look drawn and not pixelated. The main setting is a **tolerance**: the furthest the curve may stray from the detected edge, usually measured in pixels.

A small tolerance follows every bump. A large tolerance gives smooth, economical curves that may cut corners, sometimes literally. Picture the top of Slate's board, which has a straight run and a rounded corner:

| Tolerance | Segments for that edge | Result |
|---|---|---|
| Tight | Many | Every pixel step is faithfully reproduced, including the wobble |
| Moderate | 2: one line, one curve | Matches what the artist meant |
| Loose | 1 | The corner sags into one lazy arc |

Worked example: a path around one of Slate's eyes should be an ellipse, which SVG can draw with four Bézier curves. A tracer with tight tolerance may use thirty. If you know a shape is an ellipse, no amount of fitting beats writing `<ellipse>` yourself. Fitting recovers a curve from evidence, and you often have better evidence than pixels.

A fitter works along each boundary in turn. It tries a straight line or a single Bézier curve over a run of pixel steps, measures how far the worst step lies from it, and splits the run in two if that distance exceeds the tolerance. It repeats until every piece passes. That is why lowering the tolerance adds segments: more runs fail the test and get split.

**Worked example: the corner of Slate's board.** The board's corner has a radius of 14 units. One cubic Bézier can draw that quarter circle almost exactly if each control point sits about 0.55 of the radius along the edge from its end, here 7.73 units:

```xml
<path d="M 40 74 C 40 66.27 46.27 60 54 60" fill="none" stroke="#1A237E" stroke-width="3"/>
```

The curve starts at (40, 74), heads straight up toward its first control point, and arrives at (54, 60) travelling to the right. It joins the left and top edges with no visible kink. A tracer looking at pixels might produce four or five segments for the same corner, each slightly different in the other three corners. Writing it once and mirroring it gives four identical corners, which no amount of tolerance tuning will.

| You see | Likely setting | Change |
|---|---|---|
| Wobbly lines that should be straight | Tolerance too small | Raise it |
| Round shapes with flat sides | Tolerance too large | Lower it |
| Sharp tips rounded off | Corner threshold | Keep more corners |
| Smooth curves with random kinks | Corner threshold | Keep fewer corners |

### Corner Detection

**Corner detection** decides which bends are sharp on purpose. Without it, curve fitting rounds everything. A tracer measures how sharply the edge turns and keeps a hard point where the turn passes a threshold angle. Set the threshold so that the clapper stick keeps its corners while the eyes stay round. If the corners of a traced stick look melted, this is the setting to check.

### Catmull-Rom Splines

A **Catmull-Rom spline** is a smooth curve that passes *through* every point you give it. A Bézier curve is different: its control points pull the curve without lying on it. That makes Catmull-Rom handy when you have a list of points on an outline, for instance ones you clicked, and want a curve through them. SVG has no Catmull-Rom command, so code converts each span to an ordinary cubic Bézier. Coding agents and drawing tools sometimes do this behind the scenes.

#### Diagram: Slate's Tracing Pipeline Poster

<iframe src="../../sims/tracing-pipeline-poster/main.html" width="100%" height="665px" scrolling="no" title="Interactive MicroSim: Slate's Tracing Pipeline Poster"></iframe>

[Run Slate's Tracing Pipeline Poster Fullscreen](../../sims/tracing-pipeline-poster/main.html){ .md-button }

<details markdown="1">
<summary>Slate's Tracing Pipeline Poster</summary>
Type: infographic
**sim-id:** tracing-pipeline-poster<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>

**Learning Objective:** The learner will explain which tracing stage causes each of five visible faults in a traced mascot.

**Prerequisites:** image tracing, color quantization, edge detection, curve fitting, corner detection (defined in the sections above).

**Evidence of Mastery:** In a quiz the learner assigns each of five faults to one of the stages. A choice is correct when it matches the table in Content. Mastery is 4 of 5 on the first attempt.

**Misconceptions:** (1) Every fault is fixed by allowing more colors. (2) The tracer knows which shapes form an arm.

**Instructional Rationale:** Matching a symptom to the stage that causes it requires the learner to explain the pipeline, not only list it.

**Content:**

A picture of four stages in order, each revealing its description: (1) Simplify colors: "Each pixel moves to the nearest allowed color." (2) Find edges: "Boundaries are marked where the color changes, as a staircase of pixel sides." (3) Fit curves: "Lines and Bézier curves replace the staircase, keeping sharp corners." (4) Stack shapes: "The shapes are written to an SVG file in paint order."

| # | Fault | Stage | Why (shown as feedback) |
|---|---|---|---|
| 1 | Thin muddy rings around every outline | Simplify colors | Edge blends were kept as colors of their own. |
| 2 | A straight stick drawn as three bent pieces from a tiny image | Find edges | Large pixel steps gave poor evidence about the boundary. |
| 3 | An eye outlined with thirty wobbly curves | Fit curves | The tolerance was too tight. |
| 4 | The stick's corners look melted | Fit curves | The corner threshold let sharp turns be smoothed. |
| 5 | An arm hides behind the board when it should be in front | Stack shapes | Paint order decides what covers what. |

**Provenance:** From the sections "How a Tracer Sees" in this chapter.

**Rules:** Faults are shown in shuffled order. One stage can answer more than one fault.

**Learner Activity:**

1. The learner reveals the description of each stage.
2. The learner starts the quiz and assigns each fault to a stage.
3. The learner reads the feedback and retries missed faults.

**Feedback:** Unlimited attempts, scored on the first. Correct or incorrect, the Why text is shown after each choice. A count "n of 5 on the first try" is shown at the end.

**Starting State:** The four stages with descriptions hidden. The question on screen is "Something went wrong. Which stage did it?"

**Chapter Anchors:** Four jobs: simplify colors, find boundaries, fit curves, stack shapes.
</details>

## Layers, Seams, and Specks

### Stacked and Cutout Layers

A color tracer can assemble its shapes in two ways. With **stacked layers**, shapes are painted on top of one another: a full indigo square, then a cream panel on top of it, then eyes on top of that. With **cutout layers**, shapes sit side by side like jigsaw pieces: the indigo frame has a hole exactly where the cream panel goes.

| | Stacked | Cutout |
|---|---|---|
| Lower shape | Complete, extends underneath | Has a hole or notch |
| Move the top shape | Color remains beneath | A gap appears |
| Risk | Extra hidden area | Hairline seams |
| Editing one edge | Move one path | Two paths must stay matched |

For animation, stacked layers are usually what you want. When an eyelid or a hand moves, something should be underneath. Cutout is useful for flat artwork that will not move, or for a cutting machine.

Worked example: you trace Slate's face with cutout layers, then make the pupils glance left. Behind each pupil is a pupil-shaped hole, and the page background peers through. With stacked layers, the pupil slides across a complete white eye.

The difference is easiest to see in code. Both versions below draw an indigo square with a cream square in the middle.

```xml
<!-- stacked: two complete squares, the second painted on top -->
<rect width="100" height="100" fill="#3F51B5"/>
<rect x="20" y="20" width="60" height="60" fill="#FFF3DC"/>

<!-- cutout: a frame with a real hole, and a piece that fills it -->
<path fill-rule="evenodd" d="M 0 0 H 100 V 100 H 0 Z M 20 20 H 80 V 80 H 20 Z" fill="#3F51B5"/>
<rect x="20" y="20" width="60" height="60" fill="#FFF3DC"/>
```

They look the same until something moves.

**Worked example: slide the middle square 10 units to the right.** In the stacked version you see indigo where the cream used to be, because the lower square is complete. In the cutout version a strip 10 units wide and 60 tall shows the page behind, which is 600 square units of nothing. On Slate, the moving square is a pupil, an eyelid, or a hand, and the strip is a hole in their face.

A useful habit is to decide layer by layer. Anything that will move, or that something moves in front of, should be complete underneath. Flat decorations that never move, such as a stripe inside the clapper, can be either. After tracing in cutout mode you can convert a part by hand: delete the inner subpath from the lower shape, and it becomes solid again.

Stacking has one cost to watch: the lower shape carries area that nobody sees until something moves, so inspect it. An automatic trace often leaves the covered part ragged, because it was never a real outline in the picture. Hide the top layer in your editor, look at what is underneath, and tidy it into a simple rounded shape. It does not need to be beautiful, only complete and the right color.

### Path Winding Direction

A path is drawn in a definite order, and that gives it a direction. **Path winding direction** is whether the points travel clockwise or counterclockwise. It matters in two places: deciding what counts as *inside* a path that contains holes, and morphing one shape into another.

SVG has two rules for filling, set with the `fill-rule` attribute. The default, `nonzero`, looks at direction: an inner loop makes a hole only if it runs the *opposite* way from the outer loop. The `evenodd` rule ignores direction and alternates filled and empty at each boundary crossed. The following two paths draw a square frame. In the first, the inner square runs the same way as the outer one. In the second it runs the opposite way.

```xml
<!-- same direction: nonzero fills the middle too -->
<path d="M 0 0 H 100 V 100 H 0 Z  M 25 25 H 75 V 75 H 25 Z"/>

<!-- opposite direction: the middle is a hole -->
<path d="M 0 0 H 100 V 100 H 0 Z  M 25 25 V 75 H 75 V 25 Z"/>
```

In screen coordinates, where \(y\) grows downward, the outer square above goes right, down, left: clockwise. The second inner square goes down first: counterclockwise.

The second place is morphing. Suppose the closed mouth is drawn clockwise and the open mouth counterclockwise. A program that blends point 1 to point 1, and point 2 to point 2, drags each point across to the other side. Halfway through, the mouth turns inside out into a bow tie. [Chapter 7](../07-rigging-a-character/index.md) returns to this.

!!! mascot-warning "The Bow Tie Mouth"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    If a morph twists through itself, the two paths probably wind in opposite directions or start at different places. Reverse one path (Inkscape has **Path, Reverse**) and give both the same starting point. I am a clapperboard, and even I would not wear that bow tie.

You can find a polygon's direction without staring at arrows. The **shoelace formula** adds one term for each edge and gives the area with a sign:

\[ A = \frac{1}{2}\sum_{i} \left( x_i\,y_{i+1} - x_{i+1}\,y_i \right) \]

Here \((x_i, y_i)\) is one corner and \((x_{i+1}, y_{i+1})\) the next, wrapping around at the end. In SVG's coordinates a positive result means clockwise on screen.

```javascript
const signedArea = pts => pts.reduce((sum, [x, y], i) => {
  const [x2, y2] = pts[(i + 1) % pts.length];
  return sum + x * y2 - x2 * y;
}, 0) / 2;

signedArea([[0, 0], [100, 0], [100, 100], [0, 100]]);   // 10000, clockwise
```

For the square in the code, the four terms are 0, 10000, 10000, and 0, so the area is 10000. List the corners in reverse and you get −10000. For a curved path, sampling a few dozen points along it with `getPointAtLength` is enough to get the sign.

#### Diagram: Hole or No Hole

<iframe src="../../sims/winding-direction-lab/main.html" width="100%" height="626px" scrolling="no" title="Interactive MicroSim: Hole or No Hole"></iframe>

[Run Hole or No Hole Fullscreen](../../sims/winding-direction-lab/main.html){ .md-button }

<details markdown="1">
<summary>Hole or No Hole</summary>
Type: microsim
**sim-id:** winding-direction-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** infer<br/>

**Learning Objective:** The learner will infer whether the inner shape of a two-loop path is a hole, given both directions and the fill rule.

**Prerequisites:** path, winding direction, clockwise, counterclockwise, the nonzero and evenodd fill rules (defined above).

**Evidence of Mastery:** For six cases the learner predicts "hole" or "filled" before the fill is shown. Mastery is 5 of 6 correct.

**Misconceptions:** (1) An inner shape is always a hole. (2) Direction matters under evenodd.

**Instructional Rationale:** Predicting before the fill appears forces the learner to apply the rule to evidence, and the eight combinations are few enough to explore fully.

**Content:**

| Case | Outer | Inner | Rule | Answer | Why |
|---|---|---|---|---|---|
| 1 | clockwise | clockwise | nonzero | filled | Same direction adds up, so the middle counts as inside. |
| 2 | clockwise | counterclockwise | nonzero | hole | Opposite directions cancel. |
| 3 | clockwise | clockwise | evenodd | hole | Two boundaries crossed is an even number. |
| 4 | counterclockwise | counterclockwise | nonzero | filled | Same direction, whichever way it goes. |
| 5 | counterclockwise | clockwise | nonzero | hole | Opposite directions cancel. |
| 6 | counterclockwise | clockwise | evenodd | hole | Evenodd ignores direction. |

The two SVG path strings for the current case are shown as text.

**Provenance:** Fill rules as defined in the SVG specification and in the section "Path Winding Direction".

**Rules:** nonzero: a point is inside when the signed count of loop windings around it is not 0. evenodd: inside when the number of boundaries crossed is odd.

**Learner Activity:**

1. The learner sees two loops with arrows showing direction, and the fill rule.
2. The learner predicts, then the fill is shown.
3. After six cases, the learner can reverse either loop and switch the rule freely.

**Feedback:** Six cases in fixed order, one attempt each. The Why text follows every answer. A score out of 6 is shown.

**Starting State:** Case 1, unfilled. The question on screen is "Will the middle be a hole?"

**Chapter Anchors:** nonzero is the default and depends on direction; evenodd does not.
</details>

### Tracing Seams

A **tracing seam** is a hairline gap, or sliver of background, between two shapes that should touch. It happens in cutout layering when each side of a shared border is fitted separately. The two curves are both close to the edge, but not identical. On a white page the gap may be invisible. On a dark page it glows.

Worked example: Slate's cream panel and indigo frame share a border. One curve wanders a third of a pixel inward and the other a third outward. At normal size it is nothing. Scaled to fill a phone screen, it is a bright thread around Slate's face. There are four cures, in rough order of preference:

1. **Stack the layers,** so the frame continues under the panel.
2. **Use a seam-free cutout mode,** where the tracer fits each shared edge once and both shapes reuse it.
3. **Add a thin stroke** in the shape's own fill color to cover the gap.
4. **Redraw the outline** as one navy stroke that sits over the border.

Always check for seams on a dark background and at large size. That is the cheapest quality test in this chapter.

Even two shapes that share an edge *exactly* can show a faint line. The browser smooths each shape separately. Where a border crosses the middle of a screen pixel, the first shape covers half of it and lets half the background through. The second covers half of what is left, not the other half. The result is still one quarter background.

| Step, for one border pixel | Background still showing |
|---|---|
| Nothing drawn | 100 percent |
| First shape covers half | 50 percent |
| Second shape covers half | 25 percent |

**Worked example: find which kind you have.** Open the SVG on a black page and zoom in. A gap that grows in proportion as you zoom is real geometry: the two curves differ, so refit the shared edge or stack the layers. A line that stays about one screen pixel wide at every zoom is this smoothing effect, and it can appear even after a seam-free cutout. The cure for both, when in doubt, is stacking, because then the thing showing through is the lower shape's color, which nobody can see.

| What you see on a black page | Likely cause | First thing to try |
|---|---|---|
| Gap widens as you zoom | Curves fitted separately | Stack, or retrace with shared edges |
| Hairline of constant width | Edge smoothing | Stack the lower shape underneath |
| Gap only when a part moves | Missing hidden overlap | Extend the shape under its neighbor |
| Pale fringe around the whole figure | Background blend traced as a color | Fix the source edges, then retrace |

The last row is a relative of the halo problem from [Chapter 5](../05-character-art-with-ai/index.md): the tracer faithfully copied a fringe that should have been cleaned away first.

### Speckle Removal

**Speckle removal** discards tiny patches, usually the leftovers of noise or compression in the picture. The setting is a size limit: patches smaller than it are dropped. Set it too high and it also removes the white glint in Slate's eye, which is small on purpose. After changing it, look at the eyes, the hinge bolt, and the fingertips before anything else.

## Fewer Points, Cleaner Files

### Path Point Count

**Path point count** is the number of points, or segments, that define a path. It affects file size, how hard the shape is to edit, and how much work the browser does each frame. It matters most for shapes that move or morph, because their points are recalculated over and over.

Count points to notice trouble. A mouth shape needs perhaps 4 to 8. A hand may need 20 to 40. If a plain oval has 90, the tracer has recorded the wobble of its edge. You can count segments in code by counting command letters in `d`:

```javascript
// Counts drawing commands in a path: a rough measure of complexity.
const segments = path => (path.getAttribute('d').match(/[LHVCSQTA]/gi) || []).length;
```

The function reads the path's `d` text and counts the letters that draw something. It is rough, because one letter can be followed by several sets of numbers, but it quickly ranks which paths deserve attention.

Worked example: an illustrative first trace of Slate and a redrawn version might compare like this.

| Part | Traced segments | Redrawn segments |
|---|---|---|
| One eye white | 34 | 4 (or one `<ellipse>`) |
| Mouth | 57 | 6 |
| Board frame | 88 | 8 (or one `<rect>`) |

The redrawn shapes look *better*, not only smaller, because a smooth oval has no bumps. And when the mouth later changes shape 10 times a second, 6 segments are easy to plan and 57 are a mystery.

!!! mascot-tip "Ask Why Each Point Is There"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Click a path in your editor and look at its points. A good point sits where the outline changes character: a corner, a tip, the top of a curve. A point in the middle of a smooth stretch is an extra with no lines.

Point count has a cost you can estimate. A cubic segment holds six numbers. A mouth with 57 segments stores about 342 numbers, and one with 6 stores 36. During a morph, every one of them is recalculated on each frame.

| Mouth path | Numbers per frame | Numbers per second at 60 frames |
|---|---|---|
| Traced, 57 segments | 342 | 20,520 |
| Redrawn, 6 segments | 36 | 2,160 |

A computer can manage either for one mouth. The difference shows when you have to *edit*. To make an "oh" shape you move points by hand, and moving 6 is a minute's work.

**Worked example: rank the worst offenders.** Run the counting function over every path and sort:

```javascript
[...document.querySelectorAll('path')]
  .map(p => [p.id || p.getAttribute('fill'), segments(p)])
  .sort((a, b) => b[1] - a[1])
  .slice(0, 5);
```

This lists the five busiest paths by `id`, or by fill color when a path has no name yet. Fix from the top. It is common for a handful of outlines to hold most of the points, so five repairs can matter more than fifty.

### Path Simplification

**Path simplification** removes points while keeping the shape within a tolerance of the original. It is curve fitting applied a second time, to a path that already exists. Inkscape does it with **Path, Simplify**, and some tracers and optimizers offer it as a setting.

The tradeoff is the same as before: a bigger tolerance means fewer points and more drift. Simplify in small steps and compare each time. Do not simplify shapes that must later match each other point for point, such as two mouth shapes, because the algorithm will remove different points from each.

Worked example: you select the 57-segment traced mouth and simplify once. It drops to 21 and looks the same. A second pass gives 11, and the corners of the smile are a little soft. A third gives 5, and the smile is now a potato. Undo once. The right amount of simplification is one step before the shape changes character.

A widely used method is called Ramer–Douglas–Peucker, after its authors. Draw a straight line from the first point to the last. Find the point farthest from that line. If its distance is within the tolerance, drop everything between the ends. If not, keep that point and repeat on each half.

**Worked example: five points, tolerance 1.** The points are A (0, 0), B (3, 0.4), C (6, −0.3), D (9, 0), and E (10, 6).

| Step | Line tested | Distances of the points between | Decision |
|---|---|---|---|
| 1 | A to E | B 1.2, C 3.3, D 4.6 | D is farthest and over 1, so keep D |
| 2 | A to D | B 0.4, C 0.3 | Both within 1, so drop B and C |
| 3 | D to E | none | Nothing to do |

The result is A, D, E: a flat run followed by a sharp turn. The two tiny wobbles are gone and the corner survived, because corners are exactly the points that lie far from a chord. Raise the tolerance to 5 and D goes too, which turns the corner into a single slope. Curve-based simplifiers such as Inkscape's work differently in detail, with the same tradeoff.

**Choose the tolerance in drawing units, then judge at display size.** Slate's drawing is 200 units wide. Shown 400 pixels wide, one unit is 2 screen pixels, so a tolerance of 1 unit allows the outline to move 2 pixels. Shown as a 90 pixel avatar, the same tolerance is less than half a pixel. Simplify for the largest size your mascot will appear, such as a full phone screen or a video frame, not for the thumbnail where every outline looks fine.

| Outline type | Simplify? |
|---|---|
| Traced blobs with no partner | Yes, step by step |
| Simple ovals and boxes | Replace with `<ellipse>` or `<rect>` instead |
| Paths that will morph | Only before copying them into shapes |

#### Diagram: Points Versus Potato

<iframe src="../../sims/path-simplification-lab/main.html" width="100%" height="672px" scrolling="no" title="Interactive MicroSim: Points Versus Potato"></iframe>

[Run Points Versus Potato Fullscreen](../../sims/path-simplification-lab/main.html){ .md-button }

<details markdown="1">
<summary>Points Versus Potato</summary>
Type: microsim
**sim-id:** path-simplification-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>

**Learning Objective:** The learner will judge the largest simplification tolerance that keeps each of three mascot outlines within 2 units of the original.

**Prerequisites:** path point count, tolerance, path simplification, corner (defined above).

**Evidence of Mastery:** For each outline the learner sets a tolerance and commits it. It passes when the maximum drift is <= 2 units and the next larger step would exceed 2 units or remove a marked corner. Mastery is 3 of 3.

**Misconceptions:** (1) Fewer points is always better. (2) One tolerance suits every shape.

**Instructional Rationale:** Judging against a stated criterion, with drift measured only after the commitment, trains the eye that the learner will use in an editor.

**Content:** Three closed outlines made of straight segments, each with its original point count shown: (A) a smile shape, 60 points, two marked corners at the mouth ends; (B) an oval eye, 48 points, no marked corners; (C) a clapper stick rectangle tilted 10 degrees, 64 points, four marked corners. The current point count is shown as the tolerance changes. The maximum drift is shown only after committing.

**Provenance:** Synthetic. Points are sampled from each ideal shape with random offsets of at most 0.8 units, seed 6, in a drawing 200 units wide. The sim labels the outlines "synthetic".

**Rules:** Simplification uses the Ramer-Douglas-Peucker algorithm. Tolerance: min 0, max 12, step 0.5, default 0, unit drawing units. Drift is the largest distance from any original point to the simplified outline. A marked corner is kept when a remaining point lies within 2 units of it.

**Learner Activity:**

1. The learner changes the tolerance and watches the point count and outline.
2. The learner commits a value.
3. The drift and the lost corners are shown, over the original outline.
4. The learner moves to the next shape.

**Feedback:** Two attempts per shape. Pass: "Lean and still Slate." Too large: "Drift is more than 2 units, or a corner was lost. Back off a step." Too small: "A larger tolerance would still pass, so these points earn nothing."

**Starting State:** Shape A at tolerance 0. The question on screen is "How many points can Slate lose before anyone notices?"

**Chapter Anchors:** Simplify until one step before the shape changes character.
</details>

### SVG Optimization

**SVG optimization** shrinks a finished file without changing how it looks. It trims decimal places, removes editor notes, and shortens commands. [SVGO](https://github.com/svg/svgo) is a common open-source tool for this. Its defaults can remove or rename `id` attributes and merge groups, which destroys the names your rig depends on, so configure it to keep IDs and groups, and compare the file before and after.

## Tracing Tools

### VTracer Tool

[VTracer](https://github.com/visioncortex/vtracer) is an open-source (MIT) tracer for full-color pictures, available as an app, a command-line program, and libraries. The command below traces a PNG using stacked layers, drops patches smaller than 4 pixels, and limits the result to five colors. Check `vtracer --help`, since option names changed in version 1.0.

```bash
vtracer slate.png slate.svg --hierarchical stacked --filter-speckle 4 --max-colors 5
```

### Potrace Tool

[Potrace](https://potrace.sourceforge.net/) (GPL) traces black-and-white images only, with very smooth curves. Use it for line art: threshold the drawing to black and white, then run `potrace -s mouth.pbm -o mouth.svg`, where `-s` asks for SVG output and the input is a bitmap.

### Trazor Tool

[Trazor](https://github.com/PhenX/Trazor) traces color pictures in the browser or on your own computer, and its cutout mode fits each shared edge once, so neighbors meet without gaps. Its source is public under the FSL-1.1-ALv2 license, which is *source available*, not open source. It allows internal use and non-commercial teaching but not competing commercial products, and each version becomes Apache 2.0 after two years.

### Image Upscaling

**Image upscaling** enlarges a raster image before tracing, giving edges more pixels to work with. A smooth method, such as bicubic or Lanczos resampling, or an AI upscaler, produces a better edge than plain pixel repetition. Upscaling cannot recover detail that was never there, and an AI upscaler may invent some, so compare the result with the original. The course's main example, Bounce, started at only 416 by 336 pixels and was enlarged eight times, to 3,328 by 2,688.

### Commercial Vectorizers

**Commercial vectorizers** are paid services and features, such as [Vectorizer.AI](https://www.vectorizer.ai/), [Recraft](https://www.recraft.ai/), and Adobe Illustrator's Image Trace. They often give smoother curves and fewer stray shapes than basic tracing. The parts still arrive unnamed and unrigged, so they shorten the cleanup and do not remove it. Check the current price and terms, including who may use the output.

### AI-Generated SVG

**AI-generated SVG** means asking a language model to write SVG code from a description or a picture. It gives named groups and tidy code, and simple shapes can come out well. Complex likeness usually does not: the model writes coordinates without seeing them until something renders the file. Treat the output as a draft, open it in a browser, and compare.

## Redrawing by Hand and by Agent

### Inkscape Editor

[Inkscape](https://inkscape.org/) is a free, open-source (GPL) visual editor for SVG. You can see points and drag them, which is often faster than editing numbers. These are the features this chapter needs:

| Task | Where in Inkscape |
|---|---|
| Edit individual points | Node tool (press N) |
| Make and name layers | Layers and Objects panel |
| Set an element's `id` | Object Properties |
| Simplify a path | Path, Simplify |
| Flip a path's direction | Path, Reverse |
| Save without editor extras | Save As, Plain SVG |

Worked example: to redraw Slate's shoe, place the original picture on its own locked layer, add a layer named `shoe-left`, set the picture to partial transparency, and draw the shoe with as few points as will follow it. Then give the shape's group the same `id`. A layer name shown in the editor is not automatically the `id` that JavaScript looks for, so set the `id` itself.

!!! mascot-encourage "Your First Bézier Will Misbehave"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Dragging curve handles feels strange the first time, because the handles do not sit on the line. You already met control points in Chapter 4, so trace one shoe, throw it away, and trace it again. Take two! That's how it gets good.

Three habits make the editor pay off. **Lock the reference.** A locked layer cannot be dragged by accident. **Work at one scale.** Set the document size and `viewBox` once, so that the numbers in every drawing of your mascot agree. **Look at the file.** After saving, open the SVG in a text editor and read it, because what the panel shows and what your script will see can differ.

```xml
<g inkscape:groupmode="layer" id="layer3" inkscape:label="arm-right">
```

In this typical line, the visible layer name is `arm-right` but the `id` is `layer3`. A script looking for `#arm-right` finds nothing. Set the `id` in Object Properties, and check that it survived the save to Plain SVG.

**Worked example: a two-minute part check.** Select the part and press N to show its nodes. If they are crowded on a smooth stretch, delete the extras one at a time and watch the outline. Then select the whole group and rotate it by about 90 degrees around the joint, look for anything that stays behind or any gap that opens, and press Undo. It is much cheaper to find a stray shoe buckle here than in the middle of rigging.

You do not need to learn the whole program. Drawing a mascot uses a small set of tools: the node tool, the pen for new paths, the shape tools for ellipses and rounded rectangles, fill and stroke settings, and the layers panel. When an operation produces something surprising, check whether you selected the shape or its group, which is the most common cause. Save often under a new name while you are learning, so that a bad simplify is never the only copy.

### Guided Hand Tracing

**Guided hand tracing** means drawing each part yourself on top of the picture, using an automatic trace as a rough guide. You keep the tracer's measurements and replace its structure. Draw back to front, one part per named layer, and continue each shape a little past where another covers it. That overlap is what stops a gap from opening when the part moves.

Worked example, Slate's right arm, in the viewer's sense:

1. Lock the reference picture and the rough trace on lower layers.
2. Create `arm-right`. Draw the arm as one stroked path with three points: shoulder, elbow area, wrist.
3. Start the path slightly *inside* the frame, so the shoulder stays covered when the arm turns.
4. Add the hand as a second shape in the same group.
5. Hide the guides and look on a dark background.

The traced arm had dozens of points and an outline baked into its shape. The redrawn arm has three points and a stroke width you can change in one place.

### Camera Lucida Tracing

A *camera lucida* is an old optical aid that lets an artist see the subject and the paper at once. **Camera lucida tracing** borrows the idea: never draw without the original in view, and compare in several ways before declaring a match. It uses four views:

| View | Good at finding |
|---|---|
| Side by side | Missing parts and wrong colors |
| Half-and-half blend | Position and size errors, which show as double edges |
| Split view, one half of each | Whether lines continue across the divide |
| New drawing alone on a dark page | Seams, stray shapes, and gaps |

The new drawing must never hide the original. A blend is one line of CSS: stack the two images and set the top one's `opacity` to `0.5`.

Worked example: in the blend view, Slate's clapper shows two edges that fan apart toward the right. A single offset would give parallel edges, so this is a rotation error. The drawn stick is tilted less than the original. Change the angle, not the position, and check again.

!!! mascot-thinking "Every Drawing Uses the Same Names"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Compare to find mismatches, but build to share names. If the arm is `arm-right` in every drawing, the player can move from one to the next. If it is `path4821` in one and `Layer 2 copy` in another, I have no idea which arm is mine.

### Agent-Drawn Vector Shapes

**Agent-drawn vector shapes** are written point by point by an AI coding agent that you direct. You give it the picture, the list of part names, and the four comparison views, and it writes each shape, renders the result, looks, and corrects. It is patient about coordinates. It needs you to judge whether the result still looks like your character. State the loop in your request: "Draw `shoe-left` as one path with at most 8 points. Render it over the original at 50 percent opacity, report the largest mismatch, and fix it."

### Traced SVG Cleanup

**Traced SVG cleanup** turns a raw trace into a file that can be rigged. Do it in this order, so that later steps are not wasted:

1. Delete background shapes and specks.
2. Group shapes by body part and give each group its agreed `id`.
3. Replace ovals, circles, and rectangles with real SVG elements.
4. Extend hidden areas under the parts that cover them.
5. Simplify the remaining paths.
6. Snap near-identical colors to the exact palette.
7. Check on a dark page at large size, then optimize while keeping IDs.

Worked example: a raw trace of 212 paths becomes about 9 groups: `legs`, `shoes`, `arm-left`, `arm-right`, `board`, `eyes`, `mouth`, `clapper`, and `hinge`. The small file in [Chapter 4](../04-svg-graphics-for-characters/index.md) has exactly this structure. That is the target: a file a person can read.

The order matters because each step changes what the next one sees. Simplifying before grouping means simplifying shapes you were about to delete. Optimizing before naming can merge two shapes you needed to keep apart.

| After this step | You should be able to say |
|---|---|
| Delete and group | "Every shape belongs to a named part." |
| Real ovals and rectangles | "Round things are truly round." |
| Extend hidden areas | "Nothing opens up when a part moves." |
| Simplify and snap colors | "Only palette colors, and no spare points." |
| Check and optimize | "It looks the same, and the names survived." |

**Worked example: check that the names arrived.** After cleanup, run a test instead of trusting your eyes:

```javascript
const wanted = ['legs', 'shoes', 'arm-left', 'arm-right', 'board',
                'eyes', 'mouth', 'clapper', 'hinge'];
console.log(wanted.filter(id => !document.getElementById(id)));
```

The line prints every expected part that is missing. An empty list, `[]`, means the file is ready for [Chapter 7](../07-rigging-a-character/index.md). Run it again after optimizing, since that is the step most likely to rename things. Keep the raw trace too, because a cleanup you regret is much easier to restart than to reverse.

**Worked example: snap the colors.** A trace often holds several nearly identical indigos, such as `#3F51B4` and `#3E50B5`. Each looks right alone, but code that recolors the mascot, or a check against the palette, will miss them. List what is in the file, then replace every stray with its palette value:

```javascript
const fills = [...document.querySelectorAll('[fill]')].map(el => el.getAttribute('fill').toUpperCase());
console.log([...new Set(fills)]);
```

For Slate the list should contain the five palette colors and `none`. Anything else is a stray to snap or a shade you meant to keep, and if you meant to keep it, write it on the reference sheet.

### Tracing Method Comparison

No method wins everywhere. The ratings below are judgments for a flat color mascot, not measurements.

| Method | Likeness | File size | Ease of rigging | Your effort |
|---|---|---|---|---|
| Automatic tracing (VTracer, Trazor, commercial) | High | Larger | Low: no named parts | Low, then high |
| AI-generated SVG | Low to medium | Small | Medium: named but rough | Low |
| Guided hand tracing | High | Small | High | High |
| Agent-drawn shapes | Medium to high | Small | High | Medium |

The course's main method combines them: enlarge if small, trace automatically for a guide, redraw each part by hand or by agent, and compare.

#### Diagram: Which Tracing Method

<iframe src="../../sims/tracing-method-picker/main.html" width="100%" height="566px" scrolling="no" title="Interactive MicroSim: Which Tracing Method"></iframe>

[Run Which Tracing Method Fullscreen](../../sims/tracing-method-picker/main.html){ .md-button }

<details markdown="1">
<summary>Which Tracing Method</summary>
Type: microsim
**sim-id:** tracing-method-picker<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** recommend<br/>

**Learning Objective:** The learner will recommend a tracing method or tool for each of six mascot situations.

**Prerequisites:** automatic tracing, VTracer, Potrace, guided hand tracing, agent-drawn shapes, image upscaling, cutout layers (defined above).

**Evidence of Mastery:** The learner picks one of five options for each situation. Mastery is 5 of 6 on the first attempt.

**Misconceptions:** (1) The automatic trace is the finished file. (2) One tool suits every drawing.

**Instructional Rationale:** Recommending under stated constraints makes the learner weigh likeness, rigging, and color against each other.

**Content:** Options: VTracer as is; Potrace; Upscale first; Guided hand tracing; Agent-drawn shapes.

| # | Situation | Answer | Why (feedback) |
|---|---|---|---|
| 1 | A still sticker that will never move, full color, needed today | VTracer as is | No rig is needed, so unnamed shapes are fine. |
| 2 | Black ink line art of a mouth chart | Potrace | It traces two-color line art with smooth curves. |
| 3 | The only picture is 120 pixels wide | Upscale first | Edges need more pixels before any tracer can follow them. |
| 4 | A mascot for every chapter, and you enjoy drawing in an editor | Guided hand tracing | Full control of names and points. |
| 5 | A mascot for every chapter, you cannot draw, and you can review renders | Agent-drawn shapes | The agent writes coordinates and you judge likeness. |
| 6 | A logo-like badge in three flat colors that will never move, black and white version wanted | Potrace | The wanted output is two colors. |

**Provenance:** Situations written for this sim from the section "Tracing Method Comparison".

**Rules:** Situations appear in shuffled order.

**Learner Activity:** 1. Read a situation. 2. Pick an option. 3. Read the reason. 4. After six, review misses.

**Feedback:** One scored attempt each, then free retries. The Why text follows each choice. A score out of 6 is shown.

**Starting State:** The first situation and five options. The question on screen is "What would you reach for?"

**Chapter Anchors:** The main method is enlarge, trace for a guide, redraw, compare.
</details>

## Before You Go

### Take Two: Try It Yourself

1. Trace one of your poses twice, once with 5 colors and once with 32. Count the paths in each.
2. Redraw one part with no more than 8 points, then check it in all four comparison views.
3. Open the result on a dark page at three times its size and hunt for seams.

## Summary

- A tracer simplifies colors, finds edges, fits curves, and stacks shapes. Each stage has its own faults and settings.
- Stacked layers suit animation; cutout layers risk gaps and seams unless edges are shared.
- Winding direction decides holes under the `nonzero` rule and can twist a morph.
- Automatic traces guide you. Redrawing, naming, and simplifying make the file riggable.
- Compare four ways, never hide the original, and keep the same part names everywhere.

!!! mascot-celebration "That's a Wrap on Pixels"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now turn a picture into named, lean SVG parts and prove the match in four views. Next comes the fun part: we put pins in the joints.

[See Annotated References](./references.md)
