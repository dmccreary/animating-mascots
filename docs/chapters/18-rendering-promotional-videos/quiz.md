# Quiz: Rendering Promotional Videos

Test your understanding of planning, drawing, scoring, and encoding a short mascot-narrated video with these review questions.

---

#### 1. What is the main job of a promotional video for a textbook?

<div class="upper-alpha" markdown>
1. To teach one chapter so well that the viewer need not read it
2. To list every feature so the viewer knows what the book holds
3. To earn a visit by making the viewer want to look at the book
4. To show off the mascot's rig with as much movement as possible
</div>

??? question "Show Answer"
    The correct answer is **C**. A promo is not a lesson; its one job is to earn a visit. Teaching everything (A) leaves no reason to come. A feature list (B) tells the viewer about many things and shows none. A mascot that performs in front of the book (D) may be remembered fondly while the title is forgotten, and you have advertised a clapperboard.

    **Concept Tested:** Promotional Videos

    **See:** [Promotional Videos](index.md#promotional-videos)

---

#### 2. What is a headless browser?

<div class="upper-alpha" markdown>
1. A real browser with no window, controlled by a program
2. A simple HTML reader that skips all CSS and JavaScript
3. A screen recorder that films a visible browser window
4. A video player that shows frames without any controls
</div>

??? question "Show Answer"
    The correct answer is **A**. A headless browser loads your page, runs its CSS and JavaScript, and can save what it would have shown as an image. Playwright is a library that drives one. It does not skip styles or scripts (B), since those draw the scene. It films no window (C), which is why hiccups stay out of the movie. It is not a player (D).

    **Concept Tested:** Headless Browser

    **See:** [Headless Browser](index.md#headless-browser)

---

#### 3. You render a promo twice. Frame 372 differs between the two runs. Which drawing rule is the likely cause?

<div class="upper-alpha" markdown>
1. The hand angle is `20 * Math.sin(ms / 200)`
2. The blink times are made once from a fixed seed
3. The slider position is `60 * ms / 1000`
4. The eyelid height is set by `Math.random()`
</div>

??? question "Show Answer"
    The correct answer is **D**. `Math.random()` rolls new dice on every draw, so the same moment can give two different eyelids. The sine rule (A) and the slider rule (C) depend only on `ms`, so they repeat exactly. A seeded list of blink times (B) is the repair for this problem, since the same seed produces the same blinks on any computer, on any Tuesday.

    **Concept Tested:** Deterministic Rendering

    **See:** [Deterministic Rendering](index.md#deterministic-rendering)

---

#### 4. You capture a video frame by frame at 30 frames per second. What time should you pass to `__seek` for frame 240?

<div class="upper-alpha" markdown>
1. 7,200 ms
2. 8,000 ms
3. 7,920 ms
4. 2,400 ms
</div>

??? question "Show Answer"
    The correct answer is **B**. Frame *n* belongs at \(n \times 1000 / 30\) ms, so frame 240 is at 8,000 ms. The value 7,200 (A) is 240 times 30, which mixes up the frame rate with a frame's length. Adding 33 ms per frame gives 7,920 (C), a drift of 80 ms already. The value 2,400 (D) would suit 100 frames per second.

    **Concept Tested:** Frame-by-Frame Capture

    **See:** [Frame-by-Frame Capture](index.md#frame-by-frame-capture)

---

#### 5. Why does a flat-colored mascot on a still background compress so much better than falling confetti?

<div class="upper-alpha" markdown>
1. Codecs store changes, and little of the mascot's picture changes
2. Codecs skip flat colors, so only the mascot's outline is stored
3. Containers remove any background that stays the same for a second
4. Confetti needs more audio, which enlarges every frame of the file
</div>

??? question "Show Answer"
    The correct answer is **A**. A keyframe holds a complete picture, and the frames after it mostly hold what moved. A still background with a small moving mascot gives little to record, while confetti changes everything everywhere. Flat areas are still part of the picture (B). Containers hold streams together and remove no scenery (C). Confetti makes no sound of its own (D), however festive it looks.

    **Concept Tested:** Video Codecs

    **See:** [Video Codecs](index.md#video-codecs)

---

#### 6. You are storyboarding a promo for a physics book with a pendulum simulation. Which opening scene is the best plan?

<div class="upper-alpha" markdown>
1. Slate says, "Hi, and welcome to our channel," over a title card
2. Slate reads the chapter list while the book's pages scroll past
3. A pendulum swings wildly as Slate asks, "Can you calm it down?"
4. An explosion fills the screen, followed by the book's plain cover
</div>

??? question "Show Answer"
    The correct answer is **C**. A hook starts with something happening, is true to the book, and works as a muted picture with words on it. A greeting (A) is what the chapter calls a thumb exercise. A chapter list (B) delays anything worth seeing. An explosion unrelated to the book (D) may earn a view, but it loses the reader who expected fireworks.

    **Concept Tested:** Promo Storyboards

    **See:** [Promo Storyboards](index.md#promo-storyboards)

---

#### 7. Two files are both named `promo.mp4`. One plays everywhere, and the other shows a black picture with sound on a school computer. What explains this?

<div class="upper-alpha" markdown>
1. The `.mp4` name fixes the codec, so the second file must be damaged
2. The containers match, but the second may use a different video codec
3. The second file has fast start, which hides pictures on old machines
4. The second file is louder than the target, so the picture is dropped
</div>

??? question "Show Answer"
    The correct answer is **B**. A container is the envelope, and the codec is the language inside it. One file may hold H.264 and the other H.265, which has patchier support. The file name does not fix the codec (A). Fast start (C) only moves the index to the front so playback can begin sooner. Loudness (D) never affects pictures. `ffprobe` shows what is inside.

    **Concept Tested:** Video Containers

    **See:** [Video Containers](index.md#video-containers)

---

#### 8. At the chapter's speaking rate of 150 words a minute, how many words fill 20 seconds of nonstop speech?

<div class="upper-alpha" markdown>
1. 75 words
2. 30 words
3. 60 words
4. 50 words
</div>

??? question "Show Answer"
    The correct answer is **D**. The rate is 2.5 words a second, and \(150 \times 20 / 60 = 50\). The figure of 75 (A) is what a full thirty seconds holds. A count of 30 (B) assumes only 1.5 words a second, and 60 (C) assumes 3. In a real promo you would plan fewer than the maximum, so the pictures get a moment to speak.

    **Concept Tested:** Thirty-Second Script

    **See:** [Thirty-Second Script](index.md#thirty-second-script)

---

#### 9. Your landscape scene has Slate on the left and a simulation on the right. How should you make the portrait version?

<div class="upper-alpha" markdown>
1. Crop a 9:16 strip from the center of the finished landscape video
2. Rearrange the page so the simulation sits above and Slate below
3. Stretch the landscape frame until it fills the taller phone screen
4. Rotate the finished landscape video a quarter turn for phone users
</div>

??? question "Show Answer"
    The correct answer is **B**. Portrait and landscape need two arrangements of one scene, and CSS can do it with the same script, voice, and times. A full-height crop (A) keeps only about 32% of the width, giving half a slate and half a slider. Stretching (C) makes Slate alarmingly tall. Rotating (D) asks viewers to tip their heads sideways.

    **Concept Tested:** Portrait and Landscape Formats

    **See:** [Portrait and Landscape Formats](index.md#portrait-and-landscape-formats)

---

#### 10. You need music under a spoken promo. Which choice is best?

<div class="upper-alpha" markdown>
1. A catchy pop song you bought, with its chorus under the narration
2. A sung track with a free license, turned up to add some excitement
3. An instrumental track whose license allows your use, with credit noted
4. An unlabeled instrumental clip from a video site, trimmed to fit
</div>

??? question "Show Answer"
    The correct answer is **C**. Instrumental music does not compete with the voice, and a license that allows your use keeps the upload safe. Record the title, author, license, and address when you download it. Buying a song (A) lets you listen, not publish. Sung words (B) fight the narration. A clip with no label (D) gives no permission, however politely you trim it.

    **Concept Tested:** Background Music

    **See:** [Background Music](index.md#background-music)

---
