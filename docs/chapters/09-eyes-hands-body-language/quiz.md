# Quiz: Eyes, Hands, and Body Language

Test your understanding of layered movement, eyes, hands, and well-timed gestures with these review questions.

---

#### 1. Why does the chapter switch between a few stored hand drawings instead of morphing one hand into another?

<div class="upper-alpha" markdown>
1. Swapping drawings lets the hand travel along an arc without any rotation
2. Morphing works only on the face, so browsers cannot apply it to hands
3. Fingers are hard to morph convincingly and easy to swap as whole groups
4. Swapping lets each hand shape drop a finger to make the file smaller
</div>

??? question "Show Answer"
    The correct answer is **C**. Each shape lives in its own group under the wrist, and code shows one at a time, ideally while the arm is moving. Arcs come from rotating the shoulder, not from swapping (A). Nothing restricts morphing to faces (B). Every shape should keep the thumb and three fingers, so D would leave Slate counting on a shrinking hand.

    **Concept Tested:** Hand Shapes

    **See:** [Hand Shapes](index.md#hand-shapes)

---

#### 2. Your mascot's arm will point by rotating from 0 to -100 degrees. Which set of shoulder keyframes follows the chapter's recipe for a natural point?

<div class="upper-alpha" markdown>
1. 0, then 8, then -100, hold at -100, and return to 0 more slowly
2. 0, then -100 at once, then straight back to 0 even faster
3. 0, then -50, then -100 at a steady speed, and stop there for good
4. 0, then -100, then 8, hold at 8, and jump back to 0 instantly
</div>

??? question "Show Answer"
    The correct answer is **A**. A small move the other way (8 degrees) is anticipation, the arm arrives eased, holds long enough to be read, and returns more slowly. A quick snap back (B) looks retracted. A steady sweep with no return (C) skips anticipation and leaves the arm parked. D holds the anticipation pose, so Slate points at nothing with great conviction.

    **Concept Tested:** Arm Movement

    **See:** [Arm Movement](index.md#arm-movement)

---

#### 3. A pointing gesture reaches its stroke 0.45 seconds after it starts. Slate says "here" at 3.20 seconds. When should the gesture start?

<div class="upper-alpha" markdown>
1. At 3.20 seconds, together with the word
2. At 3.65 seconds, just after the word
3. At 2.20 seconds, one full second early
4. At 2.75 seconds, ahead of the word
</div>

??? question "Show Answer"
    The correct answer is **D**. The stroke is the meaningful moment, so it should land on the word: 3.20 minus 0.45 is 2.75 seconds. Starting on the word (A) makes the point arrive late, and adding the 0.45 (B) makes it later still. Starting at 2.20 (C) lands the stroke at 2.65, so Slate points at "here" before there is one.

    **Concept Tested:** Gestures

    **See:** [Gestures](index.md#gestures)

---

#### 4. Why does the chapter use a seeded random number generator for blink times instead of Math.random()?

<div class="upper-alpha" markdown>
1. It makes the gaps between blinks perfectly even, like a steady clock
2. The same seed repeats the same gaps, so scrubbing and rendering match
3. It produces numbers much faster, so the frame rate stays high
4. It picks a new pattern on every run, so no two readers see the same one
</div>

??? question "Show Answer"
    The correct answer is **B**. A seeded sequence looks irregular but is fully determined by its starting number. A bug can be reproduced, and a rendered video matches the page. Even spacing (A) is exactly what blinking should avoid. Speed (C) is not the point. A new pattern every run (D) describes Math.random(), where a bug may blink once and vanish forever.

    **Concept Tested:** Seeded Random Numbers

    **See:** [Seeded Random Numbers](index.md#seeded-random-numbers)

---

#### 5. In the eye rig, what is the job of the clip path shaped like the white of the eye?

<div class="upper-alpha" markdown>
1. It draws the navy outline on top of the eyelid
2. It decides how often the two eyelids should blink
3. It moves both pupils by the same small offset
4. It keeps the pupil and lid from spilling outside the eye
</div>

??? question "Show Answer"
    The correct answer is **D**. The clip path has the shape of the white, so the pupil and lid can move freely and only the part inside the eye shows. The outline (A) is drawn last as its own shape. Blink times (B) come from the seeded generator, and pupil offsets (C) are gaze direction. A clip path only limits where things appear.

    **Concept Tested:** Eye Rig

    **See:** [Eye Rig](index.md#eye-rig)

---

#### 6. A frame of Slate's reference clip shows both arms open wide. How should you turn it into a pose on your rig?

<div class="upper-alpha" markdown>
1. Trace the whole frame as a new drawing and swap it in for the rig
2. Lay it under the rig at half opacity, match it, and save the angles
3. Paste the video frame into the page and fade it over the character
4. Estimate the angles from memory, then save them as the pose
</div>

??? question "Show Answer"
    The correct answer is **B**. Gesture frame tracing matches the rig to the stroke frame, adjusting angles and hand shapes, then records those numbers. The rig supplies the clean art. A fresh drawing (A) throws away the rig and is needed only where a shape truly differs, such as a new hand. Pasting video (C) adds weight, and memory (D) is a poor tracing table.

    **Concept Tested:** Gesture Frame Tracing

    **See:** [Gesture Frame Tracing](index.md#gesture-frame-tracing)

---

#### 7. According to the chapter, how does a gesture in a gesture library differ from a pose in a pose library?

<div class="upper-alpha" markdown>
1. A gesture is a short performance through poses; a pose is one position
2. A gesture is one frozen position, while a pose is a timed set of moves
3. A gesture changes only the eyes; a pose changes only the two arms
4. A gesture is a video clip; a pose is the drawing traced from it
</div>

??? question "Show Answer"
    The correct answer is **A**. A gesture library stores named gestures, each with keyframes, a stroke time, and a hand shape. It builds on the pose library, where each entry is simply a position. B swaps the two definitions. Neither is limited to eyes or arms (C), and a gesture is stored as numbers for the rig, not as video (D).

    **Concept Tested:** Gesture Library

    **See:** [Gesture Library](index.md#gesture-library)

---

#### 8. At 2.0 seconds the idle layer makes the body taller, the speech layer opens the mouth, and the gesture layer raises the right arm. What should the player do?

<div class="upper-alpha" markdown>
1. Keep only the gesture, because it was the last layer to start
2. Keep only the speech, because sound outranks every other movement
3. Apply all three, because no two layers are asking for the same part
4. Average the three requests into one value and apply it to all parts
</div>

??? question "Show Answer"
    The correct answer is **C**. A layer proposes values only for the parts it cares about. Here the requests are for the body, mouth, and right arm, so nothing collides and priority never needs to step in. Start order (A) does not pick winners, speech outranks others only over the mouth (B), and averaging a mouth with an arm (D) would yield something nobody ordered.

    **Concept Tested:** Animation Layers

    **See:** [Animation Layers](index.md#animation-layers)

---

#### 9. A mascot's head twitches whenever a "thinking" gesture plays during idle motion. What is the most likely cause and fix?

<div class="upper-alpha" markdown>
1. The head is too large, so scale it down until the twitch is hidden
2. Two layers write the head; rank them and crossfade to the winner
3. The blink layer is running, so turn blinking off during gestures
4. The gesture is too slow, so snap the head to 6 degrees instantly
</div>

??? question "Show Answer"
    The correct answer is **B**. Twitching usually means two layers are writing the same part and whichever runs last wins by accident. Give gesture a higher rank than idle and fade over about 0.2 seconds. Head size (A) does not settle ownership. Blinks move eyelids, not the head (C). Snapping (D) is the jolt that a crossfade is meant to remove.

    **Concept Tested:** Animation Priority

    **See:** [Animation Priority](index.md#animation-priority)

---

#### 10. Your mascot delivers a warning. Why is raising the inner ends of the brows a better choice than lowering them?

<div class="upper-alpha" markdown>
1. Raised inner ends read as surprise, which makes warnings more exciting
2. Lowered inner ends move the pupils outside the white of the eye
3. Raised inner ends need no rotation, so they are simpler to animate
4. Raised inner ends read as concern, so the mascot does not seem cross
</div>

??? question "Show Answer"
    The correct answer is **D**. Inner ends raised read as concern, while inner ends lowered read as determination or annoyance, and the mascot should never seem cross with the reader. Surprise (A) is both brows raised. Brows do not move pupils (B). Each brow may take both an offset and a rotation, so C does not explain the choice.

    **Concept Tested:** Eyebrow Expression

    **See:** [Eyebrow Expression](index.md#eyebrow-expression)

---
