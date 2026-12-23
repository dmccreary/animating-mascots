# Quiz: SVG Graphics for Characters

Test your understanding of SVG shapes, paths, layers, and transforms with these review questions.

---

#### 1. How does a raster image store a picture?

<div class="upper-alpha" markdown>
1. As a list of shapes with their positions and colors
2. As a set of named groups that code can move separately
3. As a grid of colored dots, each of which is called a pixel
4. As plain text instructions that are drawn fresh at any size
</div>

??? question "Show Answer"
    The correct answer is **C**. A raster image such as a PNG, JPEG, or WebP stores a grid of pixels, each with a color and often an alpha value. Shape lists, named groups, and redrawable text describe vector art instead. A raster file has no idea which dots form an eye; it just has white and navy pixels in a suggestive arrangement.

    **Concept Tested:** Raster Images

    **See:** [Raster Images](index.md#raster-images)

---

#### 2. Why does a vector drawing of Slate stay sharp when it is shown ten times larger?

<div class="upper-alpha" markdown>
1. Its shapes are drawn again from their description at the new size
2. Its file stores ten copies of the picture at increasing sizes
3. Its pixels are smoothed by the browser as they are stretched
4. Its colors are flat, which hides the soft edges from viewers
</div>

??? question "Show Answer"
    The correct answer is **A**. A vector image describes shapes, so the computer computes fresh pixels at whatever size is requested. It does not carry stored copies. Smoothing stretched pixels is what browsers do to raster pictures, and it gives soft edges. Flat color suits vector art, but it is not the reason the edges stay crisp.

    **Concept Tested:** Vector Images

    **See:** [Vector Images](index.md#vector-images)

---

#### 3. Why must a talking mascot's SVG usually be placed inline in the page?

<div class="upper-alpha" markdown>
1. Inline SVG is the only method that keeps edges sharp
2. Inline SVG downloads before the rest of the page loads
3. Inline SVG runs its mouth animation without any code
4. Inline SVG lets the page's JavaScript reach each part
</div>

??? question "Show Answer"
    The correct answer is **D**. An inline SVG's elements join the page's DOM, so script can find the mouth or an arm and change it. An SVG shown through an img tag is just a picture to the page. Sharpness comes from the vector format however it is embedded, inline does not mean early loading, and no mouth moves until something tells it to.

    **Concept Tested:** SVG Format

    **See:** [SVG Format](index.md#svg-format)

---

#### 4. A rectangle has x="40", y="40", width="120", and height="18". Where is its center?

<div class="upper-alpha" markdown>
1. (60, 9)
2. (100, 49)
3. (100, 31)
4. (160, 58)
</div>

??? question "Show Answer"
    The correct answer is **B**. The x and y values give the top-left corner, so the center is half the width to the right and half the height down: (40 + 60, 40 + 9) = (100, 49). The point (100, 31) goes upward, forgetting that y grows downward. The point (160, 58) is the bottom-right corner, and (60, 9) ignores where the rectangle starts.

    **Concept Tested:** SVG Coordinate System

    **See:** [SVG Coordinate System](index.md#svg-coordinate-system)

---

#### 5. Which SVG element draws a closed shape with straight sides from a list of points?

<div class="upper-alpha" markdown>
1. polygon
2. polyline
3. ellipse
4. line
</div>

??? question "Show Answer"
    The correct answer is **A**. A polygon is a closed shape with straight sides, defined by its points. A polyline is an open run of straight segments, so it does not close itself. An ellipse is a rounded form set by a center and two radii, and a line joins just two endpoints, which makes a rather thin enclosure.

    **Concept Tested:** SVG Basic Shapes

    **See:** [SVG Basic Shapes](index.md#svg-basic-shapes)

---

#### 6. Slate's smile is the path M 76 136 Q 100 164 124 136 Z. Which edit opens the mouth wider while both corners stay put?

<div class="upper-alpha" markdown>
1. Change the starting point from 76 136 to 76 164
2. Change the end point from 124 136 to 164 136
3. Change the control point y value from 164 to 188
4. Change the control point y value from 164 to 140
</div>

??? question "Show Answer"
    The correct answer is **C**. The corners are the start point and end point, so only the control point should change. Increasing its y from 164 to 188 pulls the curve farther down and opens the mouth wide. Lowering it to 140 nearly closes the mouth. Editing the start or end point moves a corner, giving Slate a lopsided remark.

    **Concept Tested:** SVG Paths

    **See:** [SVG Paths](index.md#svg-paths)

---

#### 7. Where is the pen after following the path data M 20 30 h 15 v 10?

<div class="upper-alpha" markdown>
1. At (15, 10)
2. At (35, 40)
3. At (30, 45)
4. At (20, 40)
</div>

??? question "Show Answer"
    The correct answer is **B**. M moves to (20, 30). The lowercase h moves 15 to the right, relative to the pen, reaching (35, 30), and lowercase v moves 10 down, reaching (35, 40). The point (15, 10) treats the relative numbers as absolute, (30, 45) swaps the horizontal and vertical steps, and (20, 40) skips the h command.

    **Concept Tested:** Path Commands

    **See:** [Path Commands](index.md#path-commands)

---

#### 8. In a drawing, the forearm group sits inside the upper arm group. What happens when the shoulder rotates the upper arm group?

<div class="upper-alpha" markdown>
1. Only the upper arm turns, and the forearm stays where it was
2. The forearm turns the opposite way to keep the hand level
3. The forearm is painted behind the board until the turn ends
4. The forearm and hand are carried along with the upper arm
</div>

??? question "Show Answer"
    The correct answer is **D**. Transforms on a group apply to everything inside it, so a nested forearm and its hand travel with the upper arm. Leaving the forearm behind would require it to sit outside the group. SVG does not counter-rotate children or change paint order during a turn. An elbow rotation, by contrast, moves only the forearm and hand.

    **Concept Tested:** SVG Groups

    **See:** [SVG Groups](index.md#svg-groups)

---

#### 9. After an edit, Slate's pupils have vanished, although their coordinates did not change. What is the most likely cause?

<div class="upper-alpha" markdown>
1. The pupils are now written before the eye whites in the file
2. The pupils are now written after the eye whites in the file
3. The pupils were given a z-index lower than the eye whites
4. The pupils were placed in a symbol and then used twice
</div>

??? question "Show Answer"
    The correct answer is **A**. SVG paints elements in the order written, so later means on top. A pupil moved above its eye white in the file gets painted over, which hides it without changing any number. Writing pupils after the whites is the correct order. SVG shapes do not use z-index in ordinary use, and reusing a symbol would not cover anything.

    **Concept Tested:** Layer Order

    **See:** [Layer Order](index.md#layer-order)

---

#### 10. What is a named SVG layer?

<div class="upper-alpha" markdown>
1. A list of colors that a drawing is allowed to use
2. A rectangle of user units that the drawing shows
3. A group with a meaningful id for one character part
4. A shape used to trim whatever is drawn inside it
</div>

??? question "Show Answer"
    The correct answer is **C**. A named layer is a group whose id, such as mouth or arm-left, identifies one part, forming the contract between art and code. The rectangle of user units is the viewBox, and the trimming shape is a clip path. A color list has no role here. If the artist saves path4821, the script looking for mouth waits forever.

    **Concept Tested:** Named SVG Layers

    **See:** [Named SVG Layers](index.md#named-svg-layers)

---
