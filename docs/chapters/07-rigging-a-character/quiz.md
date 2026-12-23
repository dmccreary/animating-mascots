# Quiz: Rigging a Two-Dimensional Character

Test your understanding of rigs, pivots, part hierarchies, matched paths, and poses with these review questions.

---

#### 1. Which four ingredients make up a character rig?

<div class="upper-alpha" markdown>
1. A raster picture, a voice file, a caption track, and a player
2. Seven traced poses, a color palette, a timer, and a canvas
3. Outlines, flat fills, a transparent background, and a margin
4. Separate parts, a structure, pivots, and rules for poses
</div>

??? question "Show Answer"
    The correct answer is **D**. A rig is a drawing organized so parts move independently and predictably: separate parts, a structure saying what attaches to what, a pivot for each moving part, and pose rules. A voice and player (A) belong to a talking clip. Seven traces (B) give unrelated shapes, and clean art features (C) prepare a drawing but move nothing.

    **Concept Tested:** Character Rig

    **See:** [Character Rig](index.md#character-rig)

---

#### 2. A closed mouth is `M C C Z`. A newly auto-traced open mouth has nine commands and starts at the bottom. What is the best fix for a clean morph?

<div class="upper-alpha" markdown>
1. Play the morph faster so that the mismatched frames are too brief to see
2. Copy the closed path and drag its points without adding or deleting any
3. Run the optimizer on both paths so that their commands become shorthand
4. Reverse the new path so that it winds the same way as the closed mouth
</div>

??? question "Show Answer"
    The correct answer is **B**. Morphing pairs points one for one, so both paths need the same number and types of commands, direction, and start. Copy-then-drag keeps all of that by construction. Reversing (D) fixes direction only, leaving nine commands against four. Optimizing (C) can rewrite one path differently, and speed (A) just delivers the pretzel sooner.

    **Concept Tested:** Matching Path Points

    **See:** [Matching Path Points](index.md#matching-path-points)

---

#### 3. Why should a mascot's calm neutral drawing, rather than its celebration pose, be the rest pose?

<div class="upper-alpha" markdown>
1. A browser can only apply rotations to a drawing whose arms point down
2. A celebration pose has too many colors to be stored in an SVG file
3. Every other pose is measured from it, so home should be calm and clear
4. The rest pose is never shown to readers, so a cheerful one is wasted
</div>

??? question "Show Answer"
    The correct answer is **C**. The rest pose is the home position, with every part untransformed, and all other poses are measured from it. Starting mid-cheer means turning arms down and shutting the clapper just to look calm. Browsers rotate any drawing (A), and color count is irrelevant (B). Readers do see it (D), before they press Play.

    **Concept Tested:** Rest Pose

    **See:** [Rest Pose](index.md#rest-pose)

---

#### 4. Your mascot's legs are one group and its shoes another. A new script needs the right foot to tap while the left stays planted. What should you do?

<div class="upper-alpha" markdown>
1. Split the right leg and shoe out so they can move on their own
2. Cut every leg and shoe into many small pieces to be fully prepared
3. Rotate the whole shoes group and let both feet tap together
4. Redraw the entire character once for each position of the foot
</div>

??? question "Show Answer"
    The correct answer is **A**. Separate only what will move differently, and the right foot now does. Splitting is cheap when parts are already named shapes. Many tiny pieces (B) mean names, pivots, and tests you do not need. Rotating the whole group (C) lifts the planted foot too, and redrawing frames (D) throws away the point of a rig.

    **Concept Tested:** Body Part Separation

    **See:** [Body Part Separation](index.md#body-part-separation)

---

#### 5. A mascot leans, but its eyes stay where they were and hover in space. What explains this?

<div class="upper-alpha" markdown>
1. The eyes have a pivot, and parts with pivots cannot be carried
2. The eyes sit outside the group that is being tilted
3. The eyes are painted last, so no rotation can reach them
4. The eyes are a child of the board, so they refuse to tilt
</div>

??? question "Show Answer"
    The correct answer is **B**. A part hierarchy says who carries whom: moving a group moves everything inside it. Eyes left at the top level are not carried, so place them in the tilting group and rotate once. Having a pivot (A) or being painted last (C) does not block a parent's transform, and a child (D) always rides with its parent.

    **Concept Tested:** Part Hierarchy

    **See:** [Part Hierarchy](index.md#part-hierarchy)

---

#### 6. How does shape-based deformation give a mouth that is 30 percent open?

<div class="upper-alpha" markdown>
1. It rotates the closed mouth 30 percent of the way about its left corner
2. It fades the open mouth in over the closed mouth at 30 percent opacity
3. It loads a third drawing that was traced for exactly that amount
4. It moves each point 30 percent of the way from closed to open
</div>

??? question "Show Answer"
    The correct answer is **D**. Shape-based deformation blends stored shape keys: each number becomes closed plus 0.3 times the difference between open and closed. Rigid rotation (A) suits parts that keep their shape, such as a clapper. Fading (B) shows two ghostly mouths, and a drawing per amount (C) is exactly the work blending saves.

    **Concept Tested:** Shape-Based Deformation

    **See:** [Shape-Based Deformation](index.md#shape-based-deformation)

---

#### 7. The body tilts 5 degrees, the arm turns \(-90\) degrees relative to the body, and the hand turns 30 degrees relative to the arm. What is the hand's angle on screen?

<div class="upper-alpha" markdown>
1. \(-55\) degrees
2. \(-60\) degrees
3. \(30\) degrees
4. \(-125\) degrees
</div>

??? question "Show Answer"
    The correct answer is **A**. Rotations along a chain add: \(5 - 90 + 30 = -55\) degrees. The value \(-60\) (B) forgets the body tilt. Taking only the hand's own 30 degrees (C) ignores both parents, which would be a very independent hand. The value \(-125\) (D) subtracts the hand's turn instead of adding it.

    **Concept Tested:** Parent-Child Transforms

    **See:** [Parent-Child Transforms](index.md#parent-child-transforms)

---

#### 8. An arm looks perfect at 0 degrees, but at 90 degrees it floats away from the shoulder. What is the most likely cause?

<div class="upper-alpha" markdown>
1. The arm is painted behind the board when it should be in front
2. The joint range is clamping the arm to a smaller angle than asked
3. The pivot is not on the shoulder, so the arm turns about a wrong point
4. The pose stores only the changes and omits the arm's starting place
</div>

??? question "Show Answer"
    The correct answer is **C**. A wrong pivot is invisible at 0 degrees, because nothing has turned yet, and confesses at large angles. Move it to where the joint really is. Draw order (A) changes what covers what, not where the arm goes. Clamping (B) limits the angle, and omitted properties (D) simply stay at rest, as designed.

    **Concept Tested:** Pivot Points

    **See:** [Pivot Points](index.md#pivot-points)

---

#### 9. A pose delta is `{"arm-right": {"rotate": -100}}`. What does applying it at 50 percent do to the character?

<div class="upper-alpha" markdown>
1. Turns every part halfway toward \(-100\) degrees from where it rests
2. Turns the right arm \(-50\) degrees and leaves other parts at rest
3. Turns the right arm \(-100\) degrees and draws it at half opacity
4. Turns the right arm \(-50\) degrees and moves the rest to zero size
</div>

??? question "Show Answer"
    The correct answer is **B**. A delta lists only what differs from the rest pose, so half of it is half of each listed number: \(-50\) degrees for the right arm. Parts not mentioned stay home, so they neither turn (A) nor shrink (D). The percentage blends the pose amount, not the opacity (C), and see-through arms were not requested.

    **Concept Tested:** Pose Deltas

    **See:** [Pose Deltas](index.md#pose-deltas)

---

#### 10. What is a pose library?

<div class="upper-alpha" markdown>
1. A folder holding seven separate traced pictures of the character
2. A list of the pivots and joint limits for every moving part
3. A set of code functions that draw each shape from scratch
4. A named collection of pose deltas measured from one rest pose
</div>

??? question "Show Answer"
    The correct answer is **D**. The library lets a script ask for `"thinking"` without knowing any angles. Because every entry is measured from the same rest pose, any pose can follow any other. Separate traces (A) would give unrelated shapes. Pivots and limits (B) are other parts of the rig data, and the shapes stay in the SVG, not in code (C).

    **Concept Tested:** Pose Library

    **See:** [Pose Library](index.md#pose-library)

---
