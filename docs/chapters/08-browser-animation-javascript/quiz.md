# Quiz: Browser Animation with JavaScript

Test your understanding of animation loops, timing, interpolation, easing, blending, and licenses with these review questions.

---

#### 1. What are the three jobs of an animation loop on each pass?

<div class="upper-alpha" markdown>
1. Read the time, calculate the pose, and apply the pose
2. Load the picture, trace its parts, and save the file
3. Record the voice, split the words, and shape the mouth
4. Start a timer, count the frames, and stop the timer
</div>

??? question "Show Answer"
    The correct answer is **A**. Each pass reads the time, works out what the mascot should look like now, and draws it. Keeping the jobs separate means a new technique usually changes only the middle one. Tracing (B) prepares artwork, and voice work (C) prepares a clip. Counting frames (D) ties the motion to the speed of the screen.

    **Concept Tested:** Animation Loop

    **See:** [Animation Loop](index.md#animation-loop)

---

#### 2. Why does the chapter's `start` function check whether a frame request `id` already exists before calling `requestAnimationFrame`?

<div class="upper-alpha" markdown>
1. So the browser can raise the screen's refresh rate for the clip
2. So the loop keeps running at full speed in a hidden browser tab
3. So a second press of Play cannot start a second loop on top
4. So the first frame receives a timestamp measured from zero
</div>

??? question "Show Answer"
    The correct answer is **C**. Each call to `start` without the check would begin another chain of callbacks, leaving two loops both moving the same arm. The check does not change the refresh rate (A) or defeat the usual pausing in background tabs (B). It does not reset timestamps either (D). One Slate, one heartbeat.

    **Concept Tested:** RequestAnimationFrame

    **See:** [RequestAnimationFrame](index.md#requestanimationframe)

---

#### 3. An arm moves from 0 to \(-120\) degrees, starting at 2.0 seconds and lasting 0.8 seconds. With plain linear interpolation, what is its angle at 2.2 seconds?

<div class="upper-alpha" markdown>
1. \(-24\) degrees
2. \(-30\) degrees
3. \(-60\) degrees
4. \(-90\) degrees
</div>

??? question "Show Answer"
    The correct answer is **B**. Progress is \((2.2 - 2.0) / 0.8 = 0.25\), so the angle is \(0 + (-120 - 0)(0.25) = -30\) degrees. The value \(-24\) (A) comes from using 0.2 seconds as the progress itself. Half of the travel, \(-60\) (C), arrives at 2.4 seconds, and \(-90\) (D) at 2.6 seconds.

    **Concept Tested:** Linear Interpolation

    **See:** [Linear Interpolation](index.md#linear-interpolation)

---

#### 4. Which easing does the chapter suggest trying first for an arm arriving at a point?

<div class="upper-alpha" markdown>
1. Linear, which holds one constant speed all the way
2. Ease in, which creeps at first and then rushes to stop
3. Ease in-out, which starts gently and ends gently too
4. Ease out, which responds quickly and stops gently
</div>

??? question "Show Answer"
    The correct answer is **D**. Ease out answers the cue at once and lands softly. Linear motion (A) looks mechanical. Ease in (B) starts so slowly that the mascot seems to be deciding whether to wave at all, and then stops hard. Ease in-out (C) suits a calm head tilt and back, where no quick response is needed.

    **Concept Tested:** Easing Functions

    **See:** [Easing Functions](index.md#easing-functions)

---

#### 5. In the chapter's approach, why should movement be calculated from elapsed time?

<div class="upper-alpha" markdown>
1. It makes the browser repaint more often on a slower computer
2. It removes the need to remember when the reader pressed Play
3. It keeps every frame the mascot draws at an identical angle
4. It lets the pose for any moment be found from the clock alone
</div>

??? question "Show Answer"
    The correct answer is **D**. When the pose depends only on the time since the start, you can draw 2.5 seconds without playing the first 2.5, and small errors cannot pile up. It does not speed up repainting (A), and you still need the start time (B) to compute elapsed time. Identical angles (C) would be a statue.

    **Concept Tested:** Elapsed Time

    **See:** [Elapsed Time](index.md#elapsed-time)

---

#### 6. A script raises an arm with `angle += 3` on every frame. It looks right on your 60 Hz screen, but a classmate's 120 Hz laptop finishes the gesture long before the voice says "look here." Why?

<div class="upper-alpha" markdown>
1. The faster screen passes larger timestamps into each callback
2. The step is per frame, so twice the frames means twice the speed
3. The faster screen starts a second loop to fill the extra frames
4. The voice file plays at half speed on a screen that refreshes faster
</div>

??? question "Show Answer"
    The correct answer is **B**. Adding a fixed amount per frame ties speed to frame rate, so a 90-degree raise takes 0.5 seconds at 60 and 0.25 seconds at 120. Scale by elapsed time instead. The code never reads timestamps (A), screens do not add loops (C), and refresh rate has no effect on audio playback (D).

    **Concept Tested:** Frame Independence

    **See:** [Frame Independence](index.md#frame-independence)

---

#### 7. Readers must be able to drag a scrubber to any moment of a gesture and see the correct pose. Which design does this best?

<div class="upper-alpha" markdown>
1. A loop that nudges each angle a little from its previous value
2. A spring that pulls each part toward a target step by step
3. A function that takes a time and returns the whole pose
4. A CSS class that replays a fixed keyframe rule when added
</div>

??? question "Show Answer"
    The correct answer is **C**. In time-based drawing, `poseAt(t)` remembers nothing between frames, so any time can be requested in any order, during playback, scrubbing, or video rendering. Nudging (A) and springs (B) depend on earlier states, so jumping around breaks them. A replayed CSS rule (D) starts over rather than showing a chosen moment.

    **Concept Tested:** Time-Based Drawing

    **See:** [Time-Based Drawing](index.md#time-based-drawing)

---

#### 8. What does transform animation change over time?

<div class="upper-alpha" markdown>
1. A part's translate, rotate, or scale, with its shape untouched
2. The numbers inside a path so that one outline becomes another
3. The fill colors of a part, blended one channel at a time
4. The order in which parts are painted on top of one another
</div>

??? question "Show Answer"
    The correct answer is **A**. Transform animation moves a part rigidly: an arm rotating about its pivot keeps its shape. It is the cheapest and most common rig animation. Changing path numbers (B) is path morphing, blending color channels (C) is interpolation of color, and reordering paint (D) changes what is in front without moving anything smoothly.

    **Concept Tested:** Transform Animation

    **See:** [Transform Animation](index.md#transform-animation)

---

#### 9. You ship an MIT-licensed animation library inside your textbook page. What is your main obligation?

<div class="upper-alpha" markdown>
1. Publish all of your own page code under the MIT license too
2. Pay the author a fee for every reader who opens the page
3. Keep the library's copyright and license notice with it
4. Offer the full source of your textbook to anyone who asks
</div>

??? question "Show Answer"
    The correct answer is **C**. MIT is a permissive license: keep the copyright and license notice, and your own code stays under your own terms. Sharing your whole work under the same license with source (A, D) resembles copyleft obligations such as the GPL's, not MIT's. No per-reader fee (B) applies. Still, read the license you actually ship.

    **Concept Tested:** Open-Source Licenses

    **See:** [Open-Source Licenses](index.md#open-source-licenses)

---

#### 10. How does motion blending move a mascot from waving to thinking without the arm snapping?

<div class="upper-alpha" markdown>
1. It pauses the wave, waits briefly, and then jumps to thinking
2. It runs both motions and shifts gradually from one to the other
3. It lets the wave finish every cycle before thinking can begin
4. It adds the two angles together and holds that total in place
</div>

??? question "Show Answer"
    The correct answer is **B**. A crossfade evaluates both motions at the same time and interpolates between their results, raising progress from 0 to 1 over a short window, often 0.15 to 0.3 seconds. Pausing then jumping (A) still snaps. Waiting for the wave to end (C) is not blending, and adding angles (D) can fling the arm somewhere neither motion intended.

    **Concept Tested:** Motion Blending

    **See:** [Motion Blending](index.md#motion-blending)

---
