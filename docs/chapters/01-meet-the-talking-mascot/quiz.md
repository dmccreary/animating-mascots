# Quiz: Meet the Talking Mascot

Test your understanding of textbook mascots, lightweight animation, and the web skills behind them with these review questions.

---

#### 1. What separates a textbook mascot from a piece of decoration?

<div class="upper-alpha" markdown>
1. It is drawn with brighter colors than the rest of the page
2. It recurs and has a teaching job each time it appears
3. It moves or speaks whenever the reader scrolls past it
4. It appears once, beside the title of the book's first chapter
</div>

??? question "Show Answer"
    The correct answer is **B**. A mascot recurs, fits the subject, stays out of the way, and does a job every time, so deleting it would lose something. Bright colors (A) and a single cheerful appearance beside a title (D) are decoration. Moving on scroll (C) breaks the book's first rule, and turns a helpful guide into a jack-in-the-box.

    **Concept Tested:** Textbook Mascots

    **See:** [Textbook Mascots](index.md#textbook-mascots)

---

#### 2. Which of the seven standard poses is the master drawing that an animated version is built from?

<div class="upper-alpha" markdown>
1. Welcome
2. Thinking
3. Celebration
4. Neutral
</div>

??? question "Show Answer"
    The correct answer is **D**. The neutral pose is the character at rest. It serves general notes and is the master drawing for animation. Welcome opens a chapter, Thinking marks an idea worth a pause, and Celebration marks a real achievement. Building a rig from the confetti pose would leave Slate permanently thrilled, even while explaining file sizes.

    **Concept Tested:** Seven Standard Poses

    **See:** [Seven Poses, Seven Jobs](index.md#seven-poses-seven-jobs)

---

#### 3. Slate's character sheet lists some features as fixed and others as flexible. Which change keeps Slate recognizably Slate?

<div class="upper-alpha" markdown>
1. The clapper stick swings wide open to show excitement
2. The hinge moves to the viewer's right to face the other way
3. The indigo frame turns green to match a nature lesson
4. The square board stretches tall to show Slate standing proudly
</div>

??? question "Show Answer"
    The correct answer is **A**. The angle of the stick is flexible, and a wide opening means excited. The left-side hinge, the indigo frame, and the square body are fixed features, so moving, recoloring, or stretching them breaks identity. A character needs some parts that act and some that never budge, or readers meet seven cousins instead of one Slate.

    **Concept Tested:** Character Identity

    **See:** [Character Identity: How Slate Stays Slate](index.md#character-identity-how-slate-stays-slate)

---

#### 4. Why is Slate's wave control written as a real button element instead of a clickable div?

<div class="upper-alpha" markdown>
1. A button element downloads much faster than a div element
2. Only a button element can have a click listener attached to it
3. A button already works with a mouse, touch, keyboard, and screen reader
4. A button lets CSS rotate the picture without any JavaScript
</div>

??? question "Show Answer"
    The correct answer is **C**. A real button brings mouse, finger, keyboard, and screen reader support at no extra charge. A div can receive a click listener too, so B is false, but keyboards are not fooled by its false mustache. Neither element is meaningfully lighter to download, and the lean comes from a class plus a CSS rule, whichever element you click.

    **Concept Tested:** HTML Page Structure

    **See:** [HTML Page Structure: The Stage](index.md#html-page-structure-the-stage)

---

#### 5. What does network bandwidth measure, and in what unit is it usually given?

<div class="upper-alpha" markdown>
1. The size of a stored file, usually given in megabytes
2. The data a connection carries each second, usually in Mbps
3. The delay before a server answers, usually in milliseconds
4. The pictures shown each second, usually given in fps
</div>

??? question "Show Answer"
    The correct answer is **B**. Network bandwidth is the amount of data a connection can carry each second, usually in megabits per second (Mbps). File size in megabytes is a different quantity, and one byte is eight bits. Delay is not what the chapter calls bandwidth, and fps is the frame rate of an animation, which no router has ever cared about.

    **Concept Tested:** Network Bandwidth

    **See:** [Network Bandwidth: One Pipe, Thirty Readers](index.md#network-bandwidth-one-pipe-thirty-readers)

---

#### 6. Slate's wave uses 6 frames. You want the whole wave to last half a second. Which frame rate do you choose?

<div class="upper-alpha" markdown>
1. 12 fps
2. 3 fps
3. 6 fps
4. 24 fps
</div>

??? question "Show Answer"
    The correct answer is **A**. Seconds equal frames divided by frames per second, so 6 frames at 12 fps take 0.5 seconds. At 3 fps the wave takes 2 seconds, and at 6 fps it takes 1 second. At 24 fps it finishes in a quarter of a second, and Slate appears to be hailing a taxi. The drawings stay identical; only the timing changes.

    **Concept Tested:** Animation

    **See:** [Animation: A Very Polite Lie](index.md#animation-a-very-polite-lie)

---

#### 7. A book offers search, quizzes, and simulations the reader can change, but it never adjusts what comes next. Which level of intelligent textbook is it?

<div class="upper-alpha" markdown>
1. Level 1, static
2. Level 4, chatbot
3. Level 3, adaptive
4. Level 2, interactive
</div>

??? question "Show Answer"
    The correct answer is **D**. Links, search, quizzes, and adjustable simulations describe Level 2, interactive. A Level 1 book is just text and pictures on a screen. Level 3 adapts the path to how the reader is doing, which this book does not. Level 4 answers questions in ordinary language. A higher level is not automatically better; a clear Level 2 book beats a confused chatbot.

    **Concept Tested:** Intelligent Textbooks

    **See:** [A Book That Answers Back](index.md#a-book-that-answers-back)

---

#### 8. How do DOM events help a book keep the rule that sound never starts unless the reader asks?

<div class="upper-alpha" markdown>
1. An event plays the sound as soon as the page has finished loading
2. An event delays the sound until the whole audio file is downloaded
3. A click listener does nothing until the reader's click actually arrives
4. An event removes the audio element whenever the mouse moves away
</div>

??? question "Show Answer"
    The correct answer is **C**. A listener is a function that waits in the wings until its event arrives. If the only code that starts a voice sits inside a click listener, no click means no voice. Playing on page load is exactly what the rule forbids, since thirty quiet students would get thirty greetings. Download timing and mouse movement have nothing to do with asking permission.

    **Concept Tested:** DOM Events

    **See:** [DOM Events: Waiting for the Cue](index.md#dom-events-waiting-for-the-cue)

---

#### 9. A book will give one character 100 short spoken lines. Why does the lightweight approach grow so much more slowly than making 100 video clips?

<div class="upper-alpha" markdown>
1. Each new line adds only a recording and a list of times, reusing the drawing and player
2. Each new line is generated by the reader's browser, so nothing new is ever downloaded
3. Each new line is compressed with gzip, which shrinks video files to almost nothing
4. Each new line reuses the very first recording and changes only the caption underneath it
</div>

??? question "Show Answer"
    The correct answer is **A**. The drawing and player are downloaded once and reused, so another line costs only its recording and timing list, about 95 KB for 30 seconds. A video repeats the whole picture in every clip. The voice is made at build time and must still be downloaded. Video is already compressed, and reusing one recording would have Slate saying the same thing forever.

    **Concept Tested:** Lightweight Animation

    **See:** [Lightweight Animation: Mail the Recipe](index.md#lightweight-animation-mail-the-recipe)

---

#### 10. Which job belongs to build time, the rehearsal?

<div class="upper-alpha" markdown>
1. Starting the sound after the reader has clicked Play
2. Generating the mascot's voice from a written script
3. Choosing the mouth shape for the current instant
4. Pausing the clip when the reader leaves the tab
</div>

??? question "Show Answer"
    The correct answer is **B**. Voice generation is slow work done once on the author's computer before publishing, so it is build time. Starting the sound, choosing the current mouth shape, and pausing when the tab changes all depend on what the reader is doing right now, so they happen at run time. If thirty students would wait for a job, move it to rehearsal.

    **Concept Tested:** Build Time and Run Time

    **See:** [Build Time and Run Time: Rehearsal and Performance](index.md#build-time-and-run-time-rehearsal-and-performance)

---
