# Quiz: Tracing Pictures into Vector Paths

Test your understanding of tracers, layers, seams, path points, and cleanup with these review questions.

---

#### 1. What does an image tracer know about the picture it converts?

<div class="upper-alpha" markdown>
1. Which patches belong together as one arm, hand, or shoe
2. Only the colored patches and boundaries that its pixels show
3. The order in which the artist originally painted each part
4. The names that the finished rig will need for every layer
</div>

??? question "Show Answer"
    The correct answer is **B**. A tracer looks at pixels and writes paths that paint roughly the same picture. It sees a patch of orange, not a shoe. So it cannot group parts (A), recover the artist's painting order (C), or invent your layer names (D). A trace can look perfect and still be one lump that is part face, part elbow.

    **Concept Tested:** Image Tracing

    **See:** [Image Tracing](index.md#image-tracing)

---

#### 2. You trace a drawing that has five real colors and get 212 paths in 61 colors. What should you do first?

<div class="upper-alpha" markdown>
1. Delete the extra paths one at a time until only a few remain
2. Raise the color limit so the tracer can be even more faithful
3. Loosen the curve tolerance so the paths become much smoother
4. Trace again with a palette that lists only the five real colors
</div>

??? question "Show Answer"
    The correct answer is **D**. The 61 colors show that edge blends survived, so quantization is the stage to fix, and a known palette is the most predictable setting. Deleting paths by hand (A) treats the symptom for an afternoon. A higher limit (B) invites more blends. Tolerance (C) changes how curves fit, not how many colors there are.

    **Concept Tested:** Color Quantization

    **See:** [Color Quantization](index.md#color-quantization)

---

#### 3. Why does enlarging a small picture before tracing help edge detection?

<div class="upper-alpha" markdown>
1. Smaller pixel steps give better evidence of where each edge runs
2. A larger picture contains new detail that the artist left out
3. A larger picture reaches the tracer with its parts already named
4. Smaller pixel steps cause the tracer to skip curve fitting
</div>

??? question "Show Answer"
    The correct answer is **A**. A detected edge is a staircase along pixel sides. With more pixels, the steps shrink relative to the drawing, so a tilted straight side reads as one line instead of three bent pieces. Enlarging cannot recover detail that was never there (B), names nothing (C), and the staircase still needs curve fitting (D).

    **Concept Tested:** Edge Detection

    **See:** [Edge Detection](index.md#edge-detection)

---

#### 4. A traced eye that should be round comes out with flat sides. Which change should you try?

<div class="upper-alpha" markdown>
1. Raise the tolerance so the curve may stray farther from the edge
2. Raise the speckle limit so that small patches are thrown away
3. Lower the tolerance so the curve stays closer to the edge
4. Lower the color limit so that fewer fill colors are kept
</div>

??? question "Show Answer"
    The correct answer is **C**. Tolerance is how far a fitted curve may stray from the detected edge. Flat sides on a round shape mean it is too loose, so lower it. Raising it (A) cuts even more corners. Speckle removal (B) and color limits (D) do not control curve shape. Better still, if you know it is an ellipse, write an `<ellipse>`.

    **Concept Tested:** Curve Fitting

    **See:** [Curve Fitting](index.md#curve-fitting)

---

#### 5. A mascot's face was traced with cutout layers. What will you see when a pupil glances to the left?

<div class="upper-alpha" markdown>
1. A complete white eye underneath, showing where the pupil was
2. A second copy of the pupil left behind in its old position
3. A gap where the pupil used to be, with the page showing through
4. A thicker outline around the eye that hides the pupil's path
</div>

??? question "Show Answer"
    The correct answer is **C**. Cutout shapes sit side by side like jigsaw pieces, so the white of the eye has a pupil-shaped hole in it. Move the pupil and the page peeks through. A complete white underneath (A) is what stacked layers give you, and that is why animation usually wants them. Nothing copies pupils (B) or thickens outlines (D).

    **Concept Tested:** Stacked and Cutout Layers

    **See:** [Stacked and Cutout Layers](index.md#stacked-and-cutout-layers)

---

#### 6. On a black page, a gap between two shapes grows wider in proportion as you zoom in. What is the most likely cause?

<div class="upper-alpha" markdown>
1. The two sides of the border were fitted as separate curves
2. The browser's edge smoothing covers each border pixel by half
3. The tracer kept a faint background blend as an extra color
4. The speckle limit removed a small glint from inside one shape
</div>

??? question "Show Answer"
    The correct answer is **A**. A gap that scales with zoom is real geometry: two curves that should share an edge are not identical. Stack the layers or retrace with shared edges. Edge smoothing (B) leaves a hairline about one screen pixel wide at every zoom. A traced blend (C) makes a pale fringe, and a lost glint (D) is a missing detail, not a seam.

    **Concept Tested:** Tracing Seams

    **See:** [Tracing Seams](index.md#tracing-seams)

---

#### 7. Which Inkscape tool lets you edit the individual points of a path?

<div class="upper-alpha" markdown>
1. The Layers and Objects panel
2. The Object Properties panel
3. The shape tool for ellipses
4. The Node tool, opened with N
</div>

??? question "Show Answer"
    The correct answer is **D**. Press N for the Node tool, then drag points and handles directly. The Layers and Objects panel (A) creates and names layers. Object Properties (B) sets an element's `id`, which matters because a layer's visible name is not automatically its `id`. The ellipse tool (C) draws new round shapes rather than editing existing points.

    **Concept Tested:** Inkscape Editor

    **See:** [Inkscape Editor](index.md#inkscape-editor)

---

#### 8. Why does path point count matter most for shapes that move or morph?

<div class="upper-alpha" markdown>
1. A browser refuses to animate a path with more than a few points
2. Their points are recalculated over and over while they change
3. A path with more points is always painted behind a simpler one
4. Their fill color drifts a little for every extra point they hold
</div>

??? question "Show Answer"
    The correct answer is **B**. During a morph, every number in the path is recalculated on each frame, and you must also move those points by hand to draw new shapes. A browser does not refuse long paths (A), since it just works harder. Paint order (C) comes from document order, and point count has no effect on fill color (D).

    **Concept Tested:** Path Point Count

    **See:** [Path Point Count](index.md#path-point-count)

---

#### 9. You simplify a traced mouth three times. It goes from 57 segments to 21, then 11, then 5, where the smile turns into a potato. The second result still looks like your smile. What should you keep?

<div class="upper-alpha" markdown>
1. The 5-segment version, because the fewest points always wins
2. The 57-segment version, because any removal damages a shape
3. A 2-segment version, after simplifying twice more to be sure
4. The 11-segment version, one step before the shape changed
</div>

??? question "Show Answer"
    The correct answer is **D**. Simplify in small steps, compare each time, and stop one step before the shape changes character, so undo the third pass. Fewer points is not automatically better (A, C), as any potato will confirm. Keeping all 57 (B) preserves the tracer's wobble and makes the mouth harder to edit and morph.

    **Concept Tested:** Path Simplification

    **See:** [Path Simplification](index.md#path-simplification)

---

#### 10. In the chapter's cleanup order for a raw trace, what comes first?

<div class="upper-alpha" markdown>
1. Delete the background shapes and specks
2. Simplify every remaining path in the file
3. Optimize the file and check it on a dark page
4. Snap the near-identical colors to the palette
</div>

??? question "Show Answer"
    The correct answer is **A**. Delete junk first, then group and name the parts, replace ovals and boxes, extend hidden areas, simplify, snap colors, and finally check and optimize. Simplifying early (B) polishes shapes you may throw away. Optimizing before naming (C) can merge parts you need apart. Color snapping (D) comes near the end.

    **Concept Tested:** Traced SVG Cleanup

    **See:** [Traced SVG Cleanup](index.md#traced-svg-cleanup)

---
