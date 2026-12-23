# Quiz: Principles of Animation

Test your understanding of frames, timing, easing, and the classic principles of animation with these review questions.

---

#### 1. What is a frame in an animation?

<div class="upper-alpha" markdown>
1. A drawing that an artist had to make by hand
2. A position that records an important moment
3. The number of pictures shown in each second
4. One still picture shown for a short slice of time
</div>

??? question "Show Answer"
    The correct answer is **D**. A frame is the complete picture the viewer sees for one short slice of time. A drawing is something somebody made, and one drawing can fill several frames, as when animating on twos. A recorded important position is a keyframe, and pictures per second is the frame rate. Held still, one drawing can cover dozens of frames without breaking a sweat.

    **Concept Tested:** Frames

    **See:** [Frames](index.md#frames)

---

#### 2. Slate's 40-pixel hand jumps 100 pixels between pictures. Why does a viewer tend to see several hands instead of one moving hand?

<div class="upper-alpha" markdown>
1. The pictures linger in the eye and stack on top of one another
2. Each change is too large for the brain to join into one motion
3. The frame rate is too high for the screen to show every picture
4. The hand is drawn too large to be read as a single moving object
</div>

??? question "Show Answer"
    The correct answer is **B**. Apparent motion needs pictures that arrive quickly and changes that are small. With 100-pixel jumps and a 40-pixel hand, there are 60 empty pixels between positions, so the eye sees a series of hands. Lingering images do not explain seeing movement, and the problem here is neither too high a rate nor too big a hand.

    **Concept Tested:** Persistence of Motion

    **See:** [Persistence of Motion](index.md#persistence-of-motion)

---

#### 3. What two facts does each keyframe pair together?

<div class="upper-alpha" markdown>
1. A time and the values of the character at that time
2. A frame rate and the number of frames in the whole clip
3. A starting easing curve and an ending easing curve
4. A drawing and the file size needed to download it
</div>

??? question "Show Answer"
    The correct answer is **A**. A keyframe records an important position, so it pairs a time with values such as an arm angle or how far a clapper is open. Frame rate and frame count describe the whole clip, easing describes how to travel between keys, and file size is a delivery matter. Keys mark where the movement changes its mind.

    **Concept Tested:** Keyframes

    **See:** [Keyframes](index.md#keyframes)

---

#### 4. Which kind of easing starts quickly and slows down, suiting a hand that arrives at its target?

<div class="upper-alpha" markdown>
1. Ease-in
2. Linear
3. Ease-out
4. Ease-in-out
</div>

??? question "Show Answer"
    The correct answer is **C**. Ease-out starts fast and settles gently, which suits something arriving, such as a hand reaching a point. Ease-in does the reverse and suits something leaving. Linear keeps one constant speed, rather like a parking barrier, and ease-in-out is slow at both ends, which suits gestures that start and end at rest.

    **Concept Tested:** Easing

    **See:** [Easing](index.md#easing)

---

#### 5. Two nods use exactly the same two keyframes, but one lasts 0.4 seconds and the other 2.5 seconds. What changes?

<div class="upper-alpha" markdown>
1. The angles that the head passes through along the way
2. The number of different keyframes needed to describe it
3. The drawings, because a slow nod needs its own artwork
4. The feeling, from a brisk yes to someone dozing off
</div>

??? question "Show Answer"
    The correct answer is **D**. Timing is how long an action takes, and changing it changes what the character seems to feel. A 0.4 second nod reads as a brisk yes, while 2.5 seconds looks like someone falling asleep at a meeting. The poses, angles, and keys are identical, which is why timing is the cheapest and most powerful tool.

    **Concept Tested:** Timing

    **See:** [Timing](index.md#timing)

---

#### 6. An arm moves linearly from 0 degrees at 0.0 seconds to 125 degrees at 0.4 seconds. What is its angle at 0.1 seconds?

<div class="upper-alpha" markdown>
1. 12.5 degrees
2. 25 degrees
3. 31.25 degrees
4. 62.5 degrees
</div>

??? question "Show Answer"
    The correct answer is **C**. Progress is the fraction of the gap that has passed, 0.1 / 0.4 = 0.25, so the angle is 0 + (125 - 0) times 0.25, or 31.25 degrees. The value 62.5 is the halfway angle, reached at 0.2 seconds. The values 12.5 and 25 come from using the clock time as if it were the progress.

    **Concept Tested:** In-Betweens

    **See:** [In-Betweens](index.md#in-betweens)

---

#### 7. A wave that lasts half a second feels sluggish. What happens if you raise the frame rate from 12 fps to 60 fps?

<div class="upper-alpha" markdown>
1. The wave still lasts half a second, shown in finer steps
2. The wave finishes five times sooner and feels much snappier
3. The wave takes five times longer because there are more frames
4. The wave skips its keyframes and travels in a straight line
</div>

??? question "Show Answer"
    The correct answer is **A**. Frame rate sets how finely time is sliced, not how fast anything moves. A half-second wave stays half a second at 12 or 60 fps; the higher rate only shows more steps. To speed up a sluggish move, shorten its duration. Keyframes are unaffected, and the arm is in no more of a hurry than before.

    **Concept Tested:** Frame Rate

    **See:** [Frame Rate](index.md#frame-rate)

---

#### 8. Why does limited animation suit a textbook mascot?

<div class="upper-alpha" markdown>
1. It redraws the whole character in every frame for smoothness
2. It gets much from a few reusable parts, with little distraction
3. It runs every idle loop continuously so the whole page feels alive
4. It removes the need to plan the timing of each movement
</div>

??? question "Show Answer"
    The correct answer is **B**. Limited animation holds poses, reuses parts, and moves only what matters, giving small files, less distraction, less labor, and easier repairs. Redrawing every frame is the opposite, continuous idle loops compete with reading, and timing still needs planning, since a mascot that moves little has to move at the right moment.

    **Concept Tested:** Limited Animation

    **See:** [Limited Animation](index.md#limited-animation)

---

#### 9. An arm's angle goes up by 31, 31, 31, and 31 degrees across four steps, and the gesture feels mechanical. What does the data show?

<div class="upper-alpha" markdown>
1. The timing is too long, so the arm needs fewer frames overall
2. The arm speeds up and then slows, which produces a robotic feel
3. The frame rate is too low for the viewer to see any motion
4. The spacing is even, so the arm moves at one constant speed
</div>

??? question "Show Answer"
    The correct answer is **D**. Equal differences between neighboring values mean equal spacing, which is constant speed, like a barrier arm at a parking lot. A limb with weight has steps that grow and then shrink, such as 16, 47, 46, 16. Shortening the move or changing the frame rate would leave every step still equal to the others.

    **Concept Tested:** Spacing

    **See:** [Spacing](index.md#spacing)

---

#### 10. What does pose swap animation do at chosen times?

<div class="upper-alpha" markdown>
1. Moves each body part along its own curved path
2. Replaces one whole picture with another one
3. Draws a moving mouth over the original picture
4. Computes in-between shapes from two drawings
</div>

??? question "Show Answer"
    The correct answer is **B**. Pose swap animation replaces one whole picture with another at chosen times, using poses such as the seven standard ones. It has no in-betweens, because the pictures are unrelated drawings. Moving separate parts belongs to a full vector rig, and drawing a mouth over the original is the hybrid level.

    **Concept Tested:** Pose Swap Animation

    **See:** [Pose Swap Animation](index.md#pose-swap-animation)

---
