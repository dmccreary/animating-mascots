---
title: "Rendering Promotional Videos"
description: "Turns the same mascot and scripts into short promotional videos using storyboards, frame-by-frame capture, music, and FFmpeg."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 13:02:22"
version: 1.11
---

# Rendering Promotional Videos

## Summary

This chapter turns the same mascot and scripts into short promotional videos using storyboards, frame-by-frame capture, music, and FFmpeg. It covers a strong opening, portrait and landscape layouts, captions that work without sound, and loudness targets for online video. After this chapter, students will be able to plan and render a thirty-second promotional video narrated by a mascot.

## Concepts Covered

This chapter covers the following 20 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Promotional Videos | 19 |
| Promo Storyboards | 6 |
| Thirty-Second Script | 5 |
| Opening Hook | 4 |
| Portrait and Landscape Formats | 5 |
| Safe Layout Areas | 4 |
| Headless Browser | 16 |
| Deterministic Rendering | 14 |
| Frame-by-Frame Capture | 13 |
| Burned-In Captions | 4 |
| Background Music | 5 |
| Music Ducking | 4 |
| Online Loudness Targets | 4 |
| Video Codecs | 7 |
| Video Containers | 6 |
| FFmpeg Video Encoding | 5 |
| Video Title and Description | 2 |
| Video Publishing | 1 |
| Mascot-Narrated Promo | 3 |
| Contact Sheets | 3 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 3: Principles of Animation](../03-principles-of-animation/index.md)
- [Chapter 8: Browser Animation with JavaScript](../08-browser-animation-javascript/index.md)
- [Chapter 9: Eyes, Hands, and Body Language](../09-eyes-hands-body-language/index.md)
- [Chapter 11: Digital Audio Basics](../11-digital-audio-basics/index.md)
- [Chapter 12: Generating Speech with AI](../12-generating-speech-with-ai/index.md)
- [Chapter 16: Building the Clip Player](../16-building-the-clip-player/index.md)

---

!!! mascot-welcome "Finally, the Big Screen"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Quiet on the page, loud at the premiere! In this chapter you take a rig and a voice you already have and turn them into a thirty-second video. The best part is that nobody films anything: the browser draws every frame, and I never blink at the wrong moment. Sound and picture, together!

A page waits for its reader. A video does not. It starts, it runs for exactly as long as it runs, and the viewer's thumb is already moving toward the next one. That changes how you write, how you draw, and how you use sound.

## Why Make a Video?

### Promotional Videos

A **promotional video**, or **promo**, is a short film that makes people want to look at something: here, your book. It is not a lesson. Its one job is to earn a visit. A promo that explains everything has given the viewer no reason to come.

The mascot, script format, voice, and rig from earlier chapters all carry over. What changes is the setting:

| | Clip in a page | Promo video |
|---|---|---|
| Who starts it | The reader, always | Often the platform, often muted |
| Length | 5 to 30 seconds | 15 to 60 seconds |
| Drawn | Live, on the reader's device | In advance, once |
| File size | About 100 KB | 9 to 20 MB for the Bounce project's 30-second promos |
| Interactive | Yes | No |
| Music | Rarely | Usually |

**Worked example: one job per promo.** A geometry book has 14 chapters, 90 simulations, and a glossary. A first draft lists them all. A better one shows a single simulation: a triangle whose corner is dragged while its angles still add up to 180 degrees. Then the mascot says, "There are 90 more where that came from." The viewer has *seen* one good thing and has been *told* about the rest. Pick the one thing by finishing this sentence: "After thirty seconds, the viewer will want to try ____."

Keep promos on video sites and on your book's front page. A 15 MB video inside a chapter undoes all the care you took over small clips.

### Mascot-Narrated Promo

A **mascot-narrated promo** lets the character present the book. This works well when the mascot already guides readers inside, because the viewer meets a face they will see again. It keeps the same voice, the same colors, and the same personality.

The mascot should present the book and not perform in front of it. Let it point at a simulation, react, and move aside. If viewers remember a charming beaver and cannot say what the book was about, the promo has advertised a beaver.

## Planning Thirty Seconds

### Thirty-Second Script

A **thirty-second script** is a script with a word budget. At the 150 words a minute used in [Chapter 12](../12-generating-speech-with-ai/index.md), thirty seconds holds:

\[ 150 \times \frac{30}{60} = 75 \text{ words} \]

You will not get to use all of them. The pictures need moments of silence, and the last line should finish by about 27 seconds, so that the web address can stay on screen. Plan on 60 to 70 words.

A simple shape works for most books:

| Time | Part | Words, about |
|---|---|---|
| 0–3 s | Hook: a question or a surprise | 8 |
| 3–8 s | Who and what: the mascot names the book | 12 |
| 8–22 s | Proof: show the thing working | 34 |
| 22–27 s | Invitation: what to do next | 12 |
| 27–30 s | Address on screen, music ends | 0 |

**Worked example: cut to fit.** A first draft for the proof reads: "In this intelligent textbook you will find a very wide range of interactive simulations that let you explore the concepts by changing the values yourself" (25 words). At 2.5 words a second, that is 10 seconds. The cut version is "Don't just read about it. Drag it. Break it. Fix it." (11 words, about 4 seconds plus pauses). Shorter, and there are now three things for the picture to do.

### Opening Hook

An **opening hook** is the first two or three seconds, which persuade the viewer to stay. Begin with something happening: a question, a surprising picture, or a small disaster. "Hi, welcome to our channel" is not a hook. It is a thumb exercise.

The hook must also be true. A shocking opening that has nothing to do with the book earns a view and loses a reader. Since many viewers start with the sound off, check that the hook works as a silent picture with words on it.

### Promo Storyboards

A **promo storyboard** plans the video as a table of scenes, each tied to a spoken line. You built a pose swap storyboard in [Chapter 3](../03-principles-of-animation/index.md). For a video, add a column for the text on screen and one for the sound.

**Worked example.** This is a complete plan for a promo about this book, with 53 spoken words:

| Starts | Slate says | Picture | Text on screen |
|---|---|---|---|
| 0.0 | "What if your textbook could wave back?" | A still mascot on a page; its hand twitches | Your textbook. Waving? |
| 3.2 | "I'm Slate, and I'll teach you to animate a mascot." | Slate waves; title appears | Animating Mascots |
| 8.0 | "Draw one. Give it a voice. Match every sound to a mouth." | Three quick panels, one per sentence | Draw. Speak. Sync. |
| 14.5 | "Change the pivot, and see what happens. Oh. Oh no." | A slider moves; an arm swings off | Try it. Break it. |
| 20.0 | "Free, open, and no video camera needed." | Pages scroll past | Free and open |
| 24.0 | "Sound and picture, together. Come and play!" | Clapper snaps; Slate points down | The book's address |

Once the voice is made, replace the planned times with real ones. Let each scene arrive about a quarter of a second *before* the words that need it. A picture that appears after its sentence feels like someone fumbling with a projector.

!!! mascot-tip "Read It With Your Thumb"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Play your first three seconds on a phone, muted, in the middle of other videos. If *you* would scroll past, so will everybody else, and they do not even like you as much as you do.

#### Diagram: Thirty Seconds, No Refunds

<iframe src="../../sims/thirty-second-storyboard/main.html" width="100%" height="1134px" scrolling="no" title="Interactive MicroSim: Thirty Seconds, No Refunds"></iframe>

[Run Thirty Seconds, No Refunds Fullscreen](../../sims/thirty-second-storyboard/main.html){ .md-button }

<details markdown="1">
<summary>Thirty Seconds, No Refunds</summary>
Type: microsim
**sim-id:** thirty-second-storyboard<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Create<br/>
**Bloom Verb:** compose<br/>

**Learning Objective:** The learner will compose a thirty-second promo from scene cards that meets a word budget and five structural rules.

**Prerequisites:** hook, storyboard, word budget, proof, invitation (defined above).

**Evidence of Mastery:** The storyboard is complete when every rule shows as met. Mastery is 5 of 5 rules.

**Misconceptions:** (1) A promo should list every feature. (2) Every second should contain speech.

**Instructional Rationale:** Composing under a limit makes the learner choose what to leave out.

**Content:** Five empty slots in order: Hook, Who and what, Proof, Invitation, Address. Cards:

| Card | Fits | Words | Needs (s) |
|---|---|---|---|
| "What if your textbook could wave back?" | Hook | 7 | 3 |
| "Hello, and welcome to our very first video about our new textbook." | none | 12 | 5 |
| "I'm Slate, and I'll teach you to animate a mascot." | Who and what | 10 | 4.5 |
| "This book was written over many months by a dedicated team using many tools." | none | 14 | 6 |
| "Change the pivot, and see what happens. Oh. Oh no." with a live demonstration | Proof | 10 | 7 |
| "Draw one. Give it a voice. Match every sound to a mouth." with three panels | Proof | 12 | 6.5 |
| "It has twenty chapters, a glossary, quizzes, a graph, references, and simulations on every topic." | none | 15 | 6.5 |
| "Sound and picture, together. Come and play!" | Invitation | 7 | 4 |
| Address on screen, silent | Address | 0 | 3 |

**Provenance:** Written for this sim from this chapter's storyboard; labeled illustrative.

**Rules:** Rule 1: each slot holds only cards that fit it. Rule 2: total time >= 25 s and <= 30 s. Rule 3: total words <= 70. Rule 4: the hook starts at 0 s. Rule 5: the address card is last and lasts 3 s. The Proof slot holds up to two cards. The other slots hold one. Using all six fitting cards gives 28 s and 46 words, which meets every rule.

**Learner Activity:** 1. Read the cards. 2. Place them. 3. Watch the clock and the word count. 4. Fix any rule that is not met. 5. Play the storyboard.

**Feedback:** Unlimited attempts. Each unmet rule explains itself. A card marked none says why: it delays the hook, talks about the makers, or lists features without showing one.

**Starting State:** Empty slots and a clock at 0 of 30 s. The question on screen is "What earns its place?"

**Chapter Anchors:** 30 seconds; 60 to 70 words is the most to plan for; the address stays for 3 seconds.
</details>

## Composing the Picture

### Portrait and Landscape Formats

**Portrait and landscape formats** are the two common shapes for video. **Landscape** is wider than tall, 16:9, usually 1920 × 1080 pixels. It suits computers, televisions, and projectors. **Portrait** is taller than wide, 9:16, usually 1080 × 1920. It fills a phone held upright and is the usual shape for short-video feeds.

You cannot get one by cropping the other. If you cut a portrait frame out of a landscape one, at full height, its width is

\[ 1080 \times \frac{9}{16} = 607.5 \text{ pixels} \]

That keeps only about 32% of the picture.

**Worked example.** In landscape, Slate stands on the left and a simulation fills the right. Cropped to portrait, you get half a slate and half a slider. So arrange the scene twice: in portrait, the simulation goes above and Slate stands below. The page is HTML, so CSS can do it with the same script, voice, and times:

```css
.scene { display: grid; grid-template-columns: 1fr 2fr; }
@media (orientation: portrait) {
  .scene { grid-template-columns: 1fr; grid-template-rows: 1fr 1fr; }
}
```

Start with portrait. It is the tighter space, and a design that works there is easy to spread out.

### Safe Layout Areas

A **safe layout area** is the part of the frame that nothing will cover. Video apps draw buttons, names, and captions on top of your picture, mostly along the bottom and right edges in portrait. Keep words, faces, and the web address inside the safe area. Backgrounds may run to the edge.

Each platform has its own layout and changes it without asking you. So check the current guidance, leave generous margins, and look at a real upload on a phone. As a cautious start for portrait, keep important things out of the top 10%, the bottom 25%, and the right 15%.

### Burned-In Captions

**Burned-in captions**, also called **open captions**, are drawn into the picture itself. Everyone sees them, on every app, even when the sound is off. They cannot be turned off, resized, or read by a screen reader, so upload a separate caption file as well.

Use a few words at a time, large type, and strong contrast. You already have the exact times in the clip file. Caption text comes from the *script*, never from speech recognition, so it will not misspell your own mascot's name.

#### Diagram: What the App Will Cover

<iframe src="../../sims/promo-safe-area-poster/main.html" width="100%" height="849px" scrolling="no" title="Interactive MicroSim: What the App Will Cover"></iframe>

[Run What the App Will Cover Fullscreen](../../sims/promo-safe-area-poster/main.html){ .md-button }

<details markdown="1">
<summary>What the App Will Cover</summary>
Type: infographic
**sim-id:** promo-safe-area-poster<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** apply<br/>

**Learning Objective:** The learner will apply a safe layout area to a portrait frame by moving six elements to positions where none of the important ones can be covered.

**Prerequisites:** portrait format, safe layout area, burned-in captions, web address (defined above).

**Evidence of Mastery:** Correct when all four important elements are entirely inside the safe area. Mastery is 4 of 4.

**Misconceptions:** (1) If it is visible in my editor, viewers will see it. (2) Everything, including the background, must stay in the safe area.

**Instructional Rationale:** Placing elements and then switching on the app's own buttons applies the rule to a real layout.

**Content:** A portrait frame with a switch called "Show the app" that reveals covered zones.

| Element | Must be safe? | Why (feedback) |
|---|---|---|
| Slate's face | yes | Viewers read emotion from the face. |
| Caption line | yes | It carries the whole message when muted. |
| Web address | yes | It is the point of the video. |
| Book title | yes | It must be readable to be remembered. |
| Background color | no | It should run to every edge. |
| Floor shadow | no | Nothing is lost if a button covers it. |

**Provenance:** The zones are this chapter's cautious starting values, not any platform's official ones, and the sim says so.

**Rules:** The safe area excludes the top 10%, the bottom 25%, and the right 15% of the frame. An element is safe when no part of it crosses into an excluded zone.

**Learner Activity:** 1. Look at the frame with the app hidden. 2. Show the app. 3. Move the important elements. 4. Check.

**Feedback:** Unlimited attempts. Each element still covered shows its Why text.

**Starting State:** The web address sits at the very bottom, and the question on screen is "What did the app just hide?"

**Chapter Anchors:** Top 10%, bottom 25%, right 15%.
</details>

## Drawing Every Frame

You could play the page and record the screen. Do not. If the computer hiccups, the hiccup is in the film forever. There is a much better way, and you have been preparing for it since [Chapter 8](../08-browser-animation-javascript/index.md).

### Headless Browser

A **headless browser** is a real web browser with no window, controlled by a program. It loads your page, runs your CSS and JavaScript, and can save what it would have shown as an image. The video's "camera" is a browser that nobody is watching.

**Playwright** is a free library that drives one. In the script below, `viewport` sets the page's size, and `deviceScaleFactor` multiplies the number of pixels. A 720 × 1280 page at a scale of 1.5 gives a 1080 × 1920 picture:

```javascript
import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 720, height: 1280 },
  deviceScaleFactor: 1.5,
});
await page.goto('http://localhost:8000/promo.html');
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'test.png' });
await browser.close();
```

**Worked example.** The line about `document.fonts.ready` waits until the lettering has loaded. Leave it out, and the first frame may be drawn in a fallback font. The video then opens with a flash of the wrong lettering, which you will notice at once, and your viewers will too, right after you publish. Wait for images in the same way. One good test picture proves that the page, the fonts, and the size are right before you render hundreds.

### Deterministic Rendering

**Deterministic rendering** means that the same time always gives exactly the same picture. The frame for 12.4 seconds looks the same on a fast computer, on a slow one, and next Tuesday.

The page therefore must not look at any real clock. It offers one function that draws a moment, and the renderer decides which moment that is:

```javascript
window.__seek = ms => {
  drawScene(ms);
  drawMascot(ms);
  drawCaption(ms);
};
```

**Worked example: hunt the leaks.** Two renders of the same promo differ. The causes are usually on this short list:

| Leak | Repair |
|---|---|
| `Date.now()` or `performance.now()` | Use the `ms` that was passed in |
| `Math.random()` for blinks | Use the seeded random function from [Chapter 9](../09-eyes-hands-body-language/index.md) |
| A CSS animation running by itself | Pause it, and set its time from `ms` |
| "Add a little each frame" | Calculate the position from `ms` |
| An image that loads late | Wait for it before the first frame |

For CSS animations, `document.getAnimations()` returns every one on the page, so `__seek` can include:

```javascript
for (const a of document.getAnimations()) { a.pause(); a.currentTime = ms; }
```

To test it, draw frame 372, then frame 10, then 372 again. If the two versions of 372 differ, something still remembers.

!!! mascot-thinking "Slow Is Not a Problem Anymore"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Live animation has 16 milliseconds to draw a frame. A renderer may take a whole second, because nobody is watching. Time in the movie and time in the room have come apart. That is why a tired old laptop can make a video that is as smooth as anyone's.

### Frame-by-Frame Capture

**Frame-by-frame capture** steps through the movie, saving a picture at each step. At 30 frames per second, thirty seconds is \(30 \times 30 = 900\) frames, and frame *n* belongs at time

\[ t_n = \frac{n}{30} \times 1000 \text{ ms} \]

The loop asks for each time and takes a picture. `padStart` adds zeros, so that the files sort in the right order:

```javascript
const fps = 30, frames = 900;
for (let n = 0; n < frames; n++) {
  await page.evaluate(ms => window.__seek(ms), n * 1000 / fps);
  await page.screenshot({ path: `frames/${String(n).padStart(4, '0')}.png` });
}
```

**Worked example: how long will it take?** Suppose that each frame needs 0.2 seconds. Then 900 frames take 180 seconds, or 3 minutes. While you are still changing things, render a preview at half size and 10 frames per second. That is 300 smaller frames, done in under a minute. Notice that the time comes from `n * 1000 / fps` and not from adding 33 each time. Adding 33 would lose a third of a millisecond per frame, and after 900 frames the lips would be 300 ms away from the voice.

#### Diagram: The Camera That Waits

<iframe src="../../sims/render-clock-stepper/main.html" width="100%" height="622px" scrolling="no" title="Interactive MicroSim: The Camera That Waits"></iframe>

[Run The Camera That Waits Fullscreen](../../sims/render-clock-stepper/main.html){ .md-button }

<details markdown="1">
<summary>The Camera That Waits</summary>
Type: microsim
**sim-id:** render-clock-stepper<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>

**Learning Objective:** The learner will distinguish deterministic from non-deterministic drawing code by predicting whether two renders of the same frame match.

**Prerequisites:** deterministic rendering, seek function, seeded random, frame number, frame rate (defined above).

**Evidence of Mastery:** For each snippet the learner predicts Match or Differ. Correct when it agrees with the result. Mastery is 5 of 6.

**Misconceptions:** (1) A fast computer makes a render repeatable. (2) Random blinks can never be repeated.

**Instructional Rationale:** Rendering one frame twice is the real test, so predicting its result shows understanding of the cause.

**Content:** Frame 372 (12,400 ms) is drawn twice, with frame 10 drawn in between.

| Drawing rule | Result | Why (feedback) |
|---|---|---|
| Hand angle = 20 × sin(ms / 200) | Match | It depends only on ms. |
| Hand angle uses performance.now() | Differ | It reads the real clock. |
| Eyelid height set by Math.random() | Differ | Each draw rolls the dice again. |
| Blink times made once from seed 7 | Match | The same seed gives the same list. |
| x = x + 2 on every draw | Differ | It remembers how many times it was drawn. |
| x = 60 × ms / 1000 | Match | The position comes from the time. |

**Provenance:** Written for this sim. Results follow from the rules.

**Rules:** Match means that both pictures are identical. Free exploration: frame min 0, max 899, step 1, default 372; frame rate fixed at 30 fps; time = frame × 1000 / 30 ms.

**Learner Activity:** 1. Read the rule. 2. Predict. 3. Render frame 372, then 10, then 372. 4. Compare the two pictures. 5. Step through frames freely.

**Feedback:** One attempt per rule. The Why text follows. Score out of 6.

**Starting State:** The first rule and two empty picture frames. The question on screen is "Will these two pictures match?"

**Chapter Anchors:** 900 frames at 30 fps; frame 372 is at 12,400 ms.
</details>

## Adding Music

### Background Music

**Background music** sets the mood and fills the gaps between lines. It should support the voice and never compete with it. Instrumental music is best, because sung words fight with spoken ones for the same part of the listener's attention.

**You need permission.** Buying a song lets you listen to it, not publish it. Use music that you made, or music whose license allows your use, and record the title, author, license, and address on the day you download it. Video sites scan uploads and may mute or block them.

**Worked example: match cuts to the beat.** At 120 beats per minute, a beat lasts \(60/120 = 0.5\) seconds, and a bar of four beats lasts 2. Fifteen bars make exactly 30 seconds, so the music can end on purpose and not be switched off. Now put big moments on the start of a bar: 8.0 seconds, not 7.7. Viewers will not know why it feels better. The clapper snap at 24.0 will feel *much* better.

### Music Ducking

**Music ducking** lowers the music automatically while someone is speaking and raises it again in the gaps. The tool is a compressor controlled by a different sound: the voice pushes the music down. Two settings matter most. **Attack** is how fast the music drops, and **release** is how slowly it returns. Start with a quick attack of about 15 ms and a slow release of about 400 ms. If the release is too short, the music jumps up between words and seems to pant.

### Online Loudness Targets

**Online loudness targets** are the levels to which video sites adjust sound. Chapter 11 introduced LUFS, the unit for how loud something seems. A common target for online video is **−14 LUFS**, with peaks no higher than about −1.5 dBTP. Many services turn down anything louder, so shouting gains nothing. This is louder than the level we chose for clips in a page, because the settings differ: a promo plays among other promos, and a clip plays in a quiet room. Mix first, and set the loudness of the finished mix last.

#### Diagram: Duck!

<iframe src="../../sims/music-ducking-mixer/main.html" width="100%" height="763px" scrolling="no" title="Interactive MicroSim: Duck!"></iframe>

[Run Duck! Fullscreen](../../sims/music-ducking-mixer/main.html){ .md-button }

<details markdown="1">
<summary>Duck!</summary>
Type: microsim
**sim-id:** music-ducking-mixer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>

**Learning Objective:** The learner will judge music mixes by choosing settings that keep the voice clear and the music steady.

**Prerequisites:** background music, ducking, attack, release (defined above).

**Evidence of Mastery:** For each of four mixes the learner names the fault or declares it good. Then the learner sets the mixer to meet both rules. Mastery is 3 of 4 judgments and one passing mix.

**Misconceptions:** (1) Louder music is more exciting. (2) Ducking means silence behind the voice.

**Instructional Rationale:** Naming a fault and then repairing it requires a judgment against stated criteria.

**Content:** Verdicts: Good, Music covers the voice, Music pumps between words, Music returns too late.

| Mix | Music under the voice | Release | Verdict | Why (feedback) |
|---|---|---|---|---|
| 1 | 14 dB below the voice | 400 ms | Good | The voice is clear, and the music breathes slowly. |
| 2 | 3 dB below the voice | 400 ms | Music covers the voice | The two are almost equally loud. |
| 3 | 14 dB below the voice | 40 ms | Music pumps between words | It rises in every tiny gap. |
| 4 | 14 dB below the voice | 2,500 ms | Music returns too late | The gaps between lines feel empty. |

**Provenance:** Synthetic levels; the limits are this chapter's working values and are labeled illustrative. The sim shows levels as curves and needs no sound.

**Rules:** Pass when the music is >= 10 dB and <= 20 dB below the voice while it speaks, and release is >= 200 ms and <= 800 ms. Difference min 0, max 30, step 1, default 3, unit dB. Release min 20, max 3000, step 20, default 40, unit ms. Attack is fixed at 15 ms.

**Learner Activity:** 1. Study the two level curves. 2. Give a verdict. 3. Repeat for all mixes. 4. Set your own mix until it passes.

**Feedback:** One attempt per verdict. The Why text follows. The final mix may be adjusted without limit.

**Starting State:** Mix 1 with no verdict. The question on screen is "Can you hear Slate?"

**Chapter Anchors:** Attack about 15 ms; release about 400 ms.
</details>

## Making the File

### Video Codecs

A **video codec** is the method used to compress and decompress moving pictures. Without one, video is enormous. One 1080 × 1920 frame with three bytes per pixel is about 6.2 MB, and 900 of them come to about 5.6 GB.

Codecs shrink this by storing *changes*. A **keyframe** holds a complete picture. The frames that follow hold mostly what moved. A flat-colored mascot in front of a still background changes very little, so it compresses beautifully. Confetti changes everything, everywhere, and does not.

**Worked example.** A finished promo is 12 MB. Compared with 5,600 MB of raw frames, it is about 470 times smaller. The common choices are:

- **H.264**: plays almost everywhere. Choose it for uploads and downloads.
- **H.265 (HEVC)**: smaller files, with patchier support in browsers.
- **VP9** and **AV1**: smaller files, free to use, and slower to make.

Video sites compress your upload again, so give them a good-quality file. For lettering and flat color, watch for smudges around edges, which is where strong compression shows first.

### Video Containers

A **video container** is the file format that holds the streams together: pictures, sound, and perhaps captions, along with the timing that keeps them aligned. The codec is the language, and the container is the envelope. `.mp4` and `.webm` are containers.

**Worked example.** Two files are both called `promo.mp4`. One holds H.264 pictures with AAC sound, and it plays everywhere. The other holds H.265, and on one school computer it shows a black rectangle with a cheerful voice. The name was the same, and the contents were not. To look inside, use `ffprobe`, which comes with FFmpeg:

```bash
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height -of compact promo.mp4
```

The safe combination is H.264 video and AAC audio in an MP4 file. MP4 has an index that players need first, and it is normally written last. An option called **fast start** moves it to the front, so that playback can begin before the whole file has arrived.

### FFmpeg Video Encoding

**FFmpeg video encoding** turns the numbered pictures into a video and joins the sound to it. You used FFmpeg for audio in [Chapter 11](../11-digital-audio-basics/index.md). Do it in two steps, so that you can change the music without rendering the pictures again.

The first command makes a silent video. `-framerate` says how fast the pictures should play. `-crf` sets the quality, where lower is better and larger, and 18 is very good. `-pix_fmt yuv420p` stores color in the way that ordinary players expect:

```bash
ffmpeg -framerate 30 -i frames/%04d.png -c:v libx264 -crf 18 -pix_fmt yuv420p silent.mp4
```

The second adds the voice and music. Each label in square brackets names a stream, so that the next step can use it:

```bash
ffmpeg -i silent.mp4 -i voice.wav -i music.wav -filter_complex "
[1:a]apad,asplit=2[v1][v2];
[2:a]volume=0.25[m];
[m][v1]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=400[duck];
[v2][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[mix]" \
-map 0:v -map "[mix]" -c:v copy -c:a aac -b:a 192k -ar 48000 -t 30 \
-movflags +faststart promo.mp4
```

**Worked example: read the second command as a sentence.** Take the silent video, the voice, and the music. Add silence to the end of the voice, and make two copies of it. Turn the music down to a quarter. Use one copy of the voice to push the music down further. Mix the other copy with the result, and set the final loudness to −14 LUFS. Copy the pictures without touching them, compress the sound as AAC, stop at 30 seconds, and put the index at the front. It is a long sentence, but every phrase in it is now yours. This one-pass method lands *near* the target, often within a decibel or two, so measure the result as you did in Chapter 11.

### Contact Sheets

A **contact sheet** is one image that shows many frames in a grid. You can check a whole video at a glance, which is faster than watching it for the fortieth time. This makes one picture every 2 seconds, in rows of five:

```bash
ffmpeg -i promo.mp4 -vf "fps=1/2,scale=216:-1,tile=5x3" -frames:v 1 contact.png
```

Look for captions outside the safe area, a mascot that disappears, blank scenes, and spelling mistakes. A contact sheet cannot show you lip sync, so still watch the film once from start to finish with sound, and once without.

!!! mascot-warning "Never Publish the File You Did Not Watch"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    The render finished with no errors, and it is late, and surely it is fine. Watch the actual final file, on a phone, to the last second. I once appeared in a perfect thirty-second video in which a spelling mistake was 200 pixels tall.

## Sending It Into the World

### Video Title and Description

A **video title and description** help people find the video and decide whether to watch. Put the subject in the title, early, because long titles get cut off: "Animate a Talking Mascot with Free Tools" says more than "Our Exciting New Promo!!!" In the description, put the book's address in the first line. Then add one or two sentences on what it teaches and who it is for, and credits for the art, the voice, and the music with their licenses. If the voice was generated by AI, say so. Write this text into a file beside the storyboard, so that it can be reviewed and reused.

### Video Publishing

**Video publishing** is the last step, and it goes better with a checklist:

1. Watch the final file, with sound and without.
2. Confirm the rights to the art, the voice, and the music.
3. Upload as *private* or *unlisted* first, and check it on a phone.
4. Add the title, description, caption file, and a clear thumbnail picture.
5. Answer the site's questions honestly, including whether it is made for children and whether AI was used.
6. Click the address in your own description. Then make it public.

Keep the video itself out of your Git repository. Store the recipe there instead: script, storyboard, page, and commands. If the recipe is complete, anyone can make the video again. [Chapter 20](../20-automation-rights-capstone/index.md) explains how.

!!! mascot-encourage "Your First Render Will Have Something Silly in It"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    A missing font, a floating hand, captions from the wrong scene: that is normal, and it is why previews are small and quick. There is no tired crew to call back. You change one line and press Enter, and the cast never complains.

## Before You Go

### Take Two: Try It Yourself

1. Write a 65-word script for a book that you like. Then cut it to 50 without losing the hook.
2. Render three seconds of a mascot, frame by frame, and prove that it is deterministic by rendering it twice.
3. Make the portrait and landscape versions from one page, and compare their contact sheets.

## Summary

- A promo has one job, and it is to make the viewer want to try one thing.
- Thirty seconds is at most 75 words, and 60 to 70 leaves the pictures room to breathe.
- Design for a muted phone: a visual hook, large captions, and a safe area.
- Draw every frame from its own time, in a browser with no window, and any computer can make a smooth film.
- Duck the music under the voice, and set the final mix near −14 LUFS.
- H.264 and AAC in an MP4 file play almost everywhere. Keep the recipe, not the video, in Git.

!!! mascot-celebration "That's a Wrap!"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You made a film with no camera, no crew, and a star who never asked for a trailer. It looks wonderful, but does any of this help people *learn*? In the next chapter we stop guessing and find out.

[See Annotated References](./references.md)
