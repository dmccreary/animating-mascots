---
title: "Building the Clip Player"
description: "Builds a small clip player that keeps the mascot's movement locked to its audio, shows captions, and fits into any textbook page."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 13:02:22"
version: 1.11
---

# Building the Clip Player

## Summary

This chapter builds a small clip player that keeps the mascot's movement locked to its audio, shows captions, and fits into any textbook page. It uses the audio clock as the single source of time and shows how a textbook page and an embedded mascot can exchange messages safely. After this chapter, students will be able to build, embed, and debug a player that works with any rig in the book's format.

## Concepts Covered

This chapter covers the following 16 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| HTML Audio Element | 48 |
| Web Audio API | 1 |
| Audio Clock Synchronization | 14 |
| Playback Controls | 30 |
| Clip Player | 10 |
| Captions | 14 |
| Iframe Embedding | 19 |
| Iframe Sandboxing | 6 |
| Window Messaging | 6 |
| Mascot Message Protocol | 5 |
| Player and Rig Separation | 4 |
| Self-Contained Clip Files | 1 |
| Lazy Loading | 3 |
| Browser Caching | 1 |
| Textbook Page Embedding | 2 |
| Lip Sync Diagnosis | 3 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 7: Rigging a Two-Dimensional Character](../07-rigging-a-character/index.md)
- [Chapter 8: Browser Animation with JavaScript](../08-browser-animation-javascript/index.md)
- [Chapter 11: Digital Audio Basics](../11-digital-audio-basics/index.md)
- [Chapter 14: Timing Speech and Gestures](../14-timing-speech-and-gestures/index.md)
- [Chapter 15: Lip Syncing](../15-lip-syncing/index.md)

---

!!! mascot-welcome "Lights, Camera, Button"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    All the parts exist: a rig, a voice, and a list of times. This chapter puts them in a box with a Play button, and makes sure they never drift apart. When it works, you can drop a talking mascot into any page with a few lines of HTML. Sound and picture, together!

A **player** has a simple job that is easy to do slightly wrong. It must start sound and movement together, keep them together, and stop them together, on fast computers and slow ones. The trick is to let only one clock be in charge.

## Playing the Sound

### HTML Audio Element

The **HTML audio element**, `<audio>`, plays a sound file in the page. It downloads the file, decodes it, and gives JavaScript a small set of controls. You need no library.

```html
<audio id="slate-audio" src="clips/pivot.mp3" preload="none"></audio>
```

`preload="none"` asks the browser not to fetch the file until it is needed, which suits a page whose readers may never press Play. Leave out the `controls` attribute when you build your own buttons.

| Property, method, or event | What it does |
|---|---|
| `play()` | Starts. Returns a promise that fails if the browser refuses |
| `pause()` | Stops where it is |
| `currentTime` | Position in seconds; you can also set it |
| `duration` | Length in seconds, known after `loadedmetadata` |
| `muted`, `playbackRate` | Silence, and speed |
| `play`, `pause`, `ended`, `error` | Events that tell you what happened |

**Worked example: a safe Play button.** Because `play()` may be refused or the file may be missing, always handle the failure. The button's text changes when the *event* arrives, not when it is clicked, so it can never claim to be playing when it is not:

```javascript
playButton.addEventListener('click', async () => {
  try {
    if (audio.paused) await audio.play(); else audio.pause();
  } catch (err) {
    status.textContent = 'The sound could not be played. The text below says the same thing.';
  }
});
audio.addEventListener('play',  () => playButton.textContent = 'Pause');
audio.addEventListener('pause', () => playButton.textContent = 'Play');
```

There is no `stop()` method. To stop, pause and set `currentTime` to 0.

### Web Audio API

The **Web Audio API** is a second, more powerful way to handle sound. It builds a graph of connected parts for mixing, filtering, and measuring, and its clock is very precise. Use it when you need several sounds at once or a live volume meter. For one voice clip, `<audio>` is simpler and can start before the whole file has arrived. The two can be combined, by feeding an `<audio>` element into a Web Audio graph.

## One Clock to Rule the Clap

### Audio Clock Synchronization

**Audio clock synchronization** means taking every animation time from the sound itself. Do not count frames, and do not start a separate timer. On each frame, ask the audio where it is and draw that moment:

```javascript
function tick() {
  const ms = audio.currentTime * 1000;
  drawMascot(ms);
  raf = requestAnimationFrame(tick);
}
```

This works because of the rule from [Chapter 8](../08-browser-animation-javascript/index.md): the pose depends only on the time. If the network stalls, the audio's time stops, and so does the mouth. If the reader pauses, seeks, or plays at half speed, the drawing follows, with no extra code.

**Worked example: compare the alternatives on a slow laptop.** A clip lasts 10 seconds. The laptop manages 40 frames a second where the author's computer had 60.

| Method | After 10 s of sound, the mouth is at | Error |
|---|---|---|
| Add 1/60 s each frame | \(400 \times 1/60 = 6.7\) s | 3.3 s late |
| Separate timer; sound started 0.3 s late | 10.3 s | 0.3 s early |
| Read `audio.currentTime` | 10.0 s | None that builds up |

Some browsers update `currentTime` in small steps, which can make motion look slightly rough. This helper fills in between updates with the page's own clock, and never runs more than 100 ms ahead:

```javascript
let base = 0, seenAt = 0;
function smoothTime(audio, now) {
  const ms = audio.currentTime * 1000;
  if (ms !== base) { base = ms; seenAt = now; }
  if (audio.paused) return base;
  return base + Math.min(now - seenAt, 100) * audio.playbackRate;
}
```

Pass it the timestamp that `requestAnimationFrame` supplies. There is one delay you cannot see from here: wireless headphones can add a tenth of a second or more between the browser "playing" a sound and anyone hearing it. If one person reports that the mouth is early and nobody else does, ask what is on their ears.

!!! mascot-thinking "The Sound Is the Boss"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Ears notice a skipped beat of audio at once. Eyes forgive a skipped frame. So never adjust the sound to suit the picture. Let the sound run, and let the picture ask it what time it is, sixty times a second, like a nervous stage manager.

#### Diagram: Three Clocks, One Beaver

<iframe src="../../sims/audio-clock-drift-lab/main.html" width="100%" height="804px" scrolling="no" title="Interactive MicroSim: Three Clocks, One Beaver"></iframe>

[Run Three Clocks, One Beaver Fullscreen](../../sims/audio-clock-drift-lab/main.html){ .md-button }

<details markdown="1">
<summary>Three Clocks, One Beaver</summary>
Type: microsim
**sim-id:** audio-clock-drift-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** contrast<br/>

**Learning Objective:** The learner will contrast three ways of timing a mouth by predicting which ones drift under four playback conditions.

**Prerequisites:** audio clock, frame, elapsed time, currentTime (defined above and in Chapter 8).

**Evidence of Mastery:** For each condition the learner marks which methods stay within 80 ms of the sound. Correct when all three marks match. Mastery is 3 of 4.

**Misconceptions:** (1) If sound and picture start together, they stay together. (2) A faster computer solves drift.

**Instructional Rationale:** Predicting before running exposes assumptions about clocks, and side-by-side playback contrasts the methods.

**Content:** A 10-second silent clip with a visible waveform cursor and three mouths: Frame counter, Separate timer, Audio clock.

| Condition | Frame counter | Separate timer | Audio clock | Why (feedback) |
|---|---|---|---|---|
| Smooth 60 fps, no stalls | stays | stays | stays | Everything works on the author's computer. |
| 40 fps | drifts | stays | stays | Fewer frames means the counter falls behind. |
| The sound stalls for 0.5 s at 3 s | drifts | drifts | stays | Only the audio clock knows about the stall. |
| Playback at half speed | drifts | drifts | stays | The others do not know the speed changed. |

**Provenance:** Simulated by the Rules. The sim uses a simulated audio clock and says so.

**Rules:** Counter adds 1/60 s per frame. The timer runs on real time from the start. Audio time stops during a stall and advances at the playback rate. Errors are measured each time a frame is drawn. A method "stays" when its greatest error is <= 80 ms. Free exploration: frame rate min 10, max 60, step 5, default 60, unit fps; stall min 0, max 1, step 0.1, default 0, unit s; speed min 0.5, max 1.5, step 0.25, default 1.

**Learner Activity:** 1. Read the condition. 2. Mark the methods that will stay together. 3. Play. 4. Read the final errors. 5. Explore freely.

**Feedback:** One attempt per condition. The Why text follows. Score out of 4.

**Starting State:** Condition 1, paused. The question on screen is "Which mouths will finish on time?"

**Chapter Anchors:** At 40 fps the frame counter is 3.3 s late after 10 s.
</details>

### Playback Controls

**Playback controls** are the buttons that let the reader start, pause, stop, and silence a clip. They are how the [opt-in rule](../17-reader-choice-accessibility/index.md) becomes real, so they are not decoration.

| Control | Must do |
|---|---|
| Play / Pause | Start and stop both sound and movement at the same place |
| Stop | Silence the sound, return to the start, and return the mascot to its still picture |
| Mute | Silence the sound while movement and captions continue |
| Captions | Show or hide the words |

Use real `<button>` elements. They already work with a keyboard, a touch screen, and a screen reader. A clickable `<div>` does none of that for free.

**Worked example.** The markup below labels the length, so that nobody is surprised, and marks Mute as a two-state button:

```html
<div class="controls">
  <button type="button" class="play">Play</button>
  <button type="button" class="stop">Stop</button>
  <button type="button" class="mute" aria-pressed="false">Mute</button>
  <span>Slate speaks for 2 seconds, with sound.</span>
</div>
```

When Mute is pressed, set `audio.muted` and change `aria-pressed` to match. Do not pause: muted readers still want the captions and the pointing. Keep Pause, Stop, and Mute visible for the whole time that a clip is playing. A control that hides itself is a control the teacher cannot find when thirty heads turn around.

### Captions

**Captions** show the spoken words as text, in time with the sound. They help readers who are deaf or hard of hearing, readers in a noisy room or a silent one, and anyone learning the language. In this book they are on by default.

The clip file already holds everything you need. Each `segment` is a caption line with its start time, so showing the right one takes a single search:

```javascript
function captionAt(segments, ms) {
  return segments.findLast(s => ms >= s.startMs)?.text ?? '';
}
```

**Worked example.** A clip has segments starting at 250, 2,400, and 4,100 ms. At 3,000 ms, the last one that has started is the second, so its text shows. Before 250 ms the result is an empty string.

Good captions follow a few habits:

- One or two short lines at a time, broken where a speaker would pause
- Exactly the words that are spoken, with correct spelling and *not* the respelled version
- Sounds that matter in brackets, such as `[clapper snaps]`
- Strong contrast, placed near the mascot but never covering the diagram

You may also highlight each word as it is spoken. It is a small extra movement, so let the reader turn it off.

## Building the Player

### Clip Player

A **clip player** joins these pieces into one reusable part. It loads a clip, runs the clock, shows the captions, and tells the mascot what time it is. It does not know how to draw a mascot.

This version is deliberately short. `root` is an element that contains an `<audio>`, an `<iframe>` with the mascot, a caption paragraph, and the buttons. `send` passes a message to the mascot, as the next section explains:

```javascript
export function mountPlayer(root, clip) {
  const $ = selector => root.querySelector(selector);
  const audio = $('audio'), frame = $('iframe'), caption = $('.caption');
  let raf = 0;

  const send = (type, data = {}) =>
    frame.contentWindow.postMessage({ mascot: 1, type, ...data }, '*');

  function tick() {
    const ms = audio.currentTime * 1000;
    send('time', { ms });
    caption.textContent = captionAt(clip.segments, ms);
    raf = requestAnimationFrame(tick);
  }
  function rest() { send('rest'); caption.textContent = ''; }
  function stop() { audio.pause(); audio.currentTime = 0; rest(); }

  audio.addEventListener('play', () => { $('.play').textContent = 'Pause'; tick(); });
  audio.addEventListener('pause', () => { $('.play').textContent = 'Play'; cancelAnimationFrame(raf); });
  audio.addEventListener('ended', rest);

  $('.play').onclick = () => audio.paused ? audio.play().catch(rest) : audio.pause();
  $('.stop').onclick = stop;
  $('.mute').onclick = e => {
    audio.muted = !audio.muted;
    e.currentTarget.setAttribute('aria-pressed', String(audio.muted));
  };

  window.addEventListener('message', e => {
    if (e.source === frame.contentWindow && e.data?.mascot === 1 && e.data.type === 'ready')
      send('clip', { clip });
  });
  addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) audio.pause(); });
  return { stop };
}
```

**Worked example: follow one press of Play.**

1. The click handler sees that the audio is paused and calls `play()`.
2. The browser starts the sound and fires `play`. The label changes, and `tick` begins.
3. Each frame reads the time, sends it to the mascot, and updates the caption.
4. At the end, the browser fires `pause` and then `ended`. The loop stops, and the mascot rests.

The loop runs only while there is sound, so an idle page costs nothing. Two rules are easy to add later: play only one clip at a time, by calling `stop()` on the last player, and report errors where the reader can see them.

#### Diagram: Inside the Box

<iframe src="../../sims/clip-player-anatomy/main.html" width="100%" height="628px" scrolling="no" title="Interactive MicroSim: Inside the Box"></iframe>

[Run Inside the Box Fullscreen](../../sims/clip-player-anatomy/main.html){ .md-button }

<details markdown="1">
<summary>Inside the Box</summary>
Type: infographic
**sim-id:** clip-player-anatomy<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>

**Learning Objective:** The learner will explain the job of each of eight parts of a clip player by matching a failure to the part responsible.

**Prerequisites:** audio element, audio clock, controls, captions, iframe, messages, rig (named above; iframe and messages are explained in the next section).

**Evidence of Mastery:** After exploring, the learner matches eight failures to parts. Mastery is 7 of 8.

**Misconceptions:** (1) The player draws the mascot. (2) Captions need their own timer.

**Instructional Rationale:** A part's job is clearest when you can say what breaks without it.

**Content:** 

| Part | Job | Failure when it is missing |
|---|---|---|
| Audio element | Plays the voice and holds the time | There is no sound, and no time for anything to follow |
| Animation loop | Asks for the time on every frame | The voice plays on, but the words and the mouth both stay frozen at the first moment |
| Clip file | Holds words, sounds, and times | The time keeps arriving, but nothing says which word or sound belongs to it |
| Caption line | Shows the current words | The mascot talks, but a reader with the sound off misses the message |
| Play and Pause | Let the reader start and hold | Everything is ready, but the clip cannot be started |
| Stop and Mute | End or silence it at once | A teacher cannot silence the voice and let the clip run on, or end it and send it back to the start |
| Mascot frame | Draws the character for a given time | There is a voice, and the words appear, but nobody is speaking |
| Messages | Carry the time from page to mascot | The words keep up with the voice. The mascot is present but never moves |

**Provenance:** From this chapter.

**Rules:** Each failure matches exactly one part. Failures are shuffled.

**Learner Activity:** 1. Open each part of the picture. 2. Read its job. 3. Match the failures. 4. Review the misses.

**Feedback:** Two attempts per failure. Correct answers repeat the job. Score out of 8.

**Starting State:** A drawn player with eight unlabeled hot spots. The question on screen is "What does each part do?"

**Chapter Anchors:** The player does not know how to draw a mascot.
</details>

## Two Pages, Politely Separated

### Iframe Embedding

An **iframe** shows one web page inside another. **Iframe embedding** puts the mascot in its own small page, separate from the textbook page around it. The two cannot interfere: the book's styles do not reach the mascot, and two mascots can both have a part called `arm-right`.

```html
<iframe src="mascots/slate/rig.html" title="Slate the clapperboard"
        sandbox="allow-scripts" loading="lazy" width="260" height="320"></iframe>
```

`title` tells screen-reader users what the frame holds. Set a size, so that the page does not jump when the frame loads. Without a `title`, a screen reader may announce only "frame," which is a poor introduction to anybody.

**Worked example.** The book's theme contains the rule `svg { fill: currentColor; }`. Placed directly in the page, any shape in Slate's drawing that has no fill of its own takes the text color. In an iframe the rule cannot reach it, and Slate stays indigo. The price is that the page and the mascot can no longer call each other's functions. They have to send messages.

### Iframe Sandboxing

**Iframe sandboxing** limits what the framed page may do. The `sandbox` attribute removes almost every power, and then you give back only what is needed. `allow-scripts` lets the mascot run its JavaScript. It still cannot open pop-ups, submit forms, move the reader to another page, or read the book's cookies.

**Worked example.** Someone contributes a mascot rig with a hidden line that tries to read `document.cookie`. In a sandbox without `allow-same-origin`, the browser treats the frame as a stranger from an unknown site. Reading cookies throws an error, and the book's settings stay private.

!!! mascot-warning "Two Permissions That Cancel the Lock"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Do not combine `allow-scripts` and `allow-same-origin` for a page served from your own site. Together they let the framed page remove its own sandbox. Use `allow-scripts` alone and send the mascot whatever it needs in a message.

Being a stranger has side effects. The frame cannot use cookies or storage, so the *page* must read the reader's preferences and pass them in. Some servers also refuse to give files to it, which is one more reason to keep the rig in a single self-contained file.

### Window Messaging

**Window messaging** lets two pages exchange data with `postMessage`. One side sends an object. The other receives a `message` event with the object in `event.data`.

Anyone can send your page a message, including an advertisement in another frame. So a receiver must check *who* sent it. In this design each side knows exactly whom to expect:

```javascript
// In the textbook page: accept messages only from our mascot's frame.
window.addEventListener('message', e => {
  if (e.source !== frame.contentWindow) return;
  if (e.data?.mascot !== 1) return;
  handle(e.data);
});

// In the mascot's page: accept messages only from the page that holds us.
window.addEventListener('message', e => {
  if (e.source !== window.parent) return;
  if (e.data?.mascot !== 1) return;
  handle(e.data);
});
```

`e.source` is the window that sent the message. The second check ignores messages from other tools. When sending, `postMessage` takes a second argument naming the allowed receiver. A sandboxed frame has no normal address to name, so the player uses `'*'`, meaning anyone. That is acceptable only because the messages contain nothing private.

**Worked example.** The player sends `{mascot: 1, type: 'time', ms: 600}`. The mascot checks the sender and the marker, then draws the pose for 600 ms, which in our clip is Slate in the middle of *pivot*. If the message had come from some other frame, the first line would have ended the matter.

### Mascot Message Protocol

A **mascot message protocol** is the agreed list of messages and what each one means. Keep it as small as possible:

| Direction | Message | Meaning |
|---|---|---|
| Mascot to page | `ready` | I have loaded; you may talk to me |
| Page to mascot | `clip` with `clip` | Here are the words and times |
| Page to mascot | `time` with `ms` | Show this moment |
| Page to mascot | `rest` | Return to the still pose |

The number 1 in `mascot: 1` is the version. If the messages ever change, a new number lets old and new parts recognize that they do not match.

**Worked example: why `ready` exists.** Without it, the page sends `clip` as soon as it can. On a fast computer the mascot is already listening. On a slow one the frame is still loading, and the message is lost with no error. The mascot then stands still while the voice plays. Letting the mascot speak first removes the race. This is the mascot's side of the conversation:

```javascript
let keys = [];
function handle(msg) {
  if (msg.type === 'clip') keys = mouthTimeline(phonemesOf(msg.clip), voiceEnd(msg.clip));
  if (msg.type === 'time') pose(msg.ms);
  if (msg.type === 'rest') pose(null);
}
window.parent.postMessage({ mascot: 1, type: 'ready' }, '*');
```

`mouthTimeline` comes from [Chapter 15](../15-lip-syncing/index.md). `phonemesOf`, `voiceEnd`, and `pose` belong to the rig: they flatten the clip's phonemes, find when the voice stops, and draw. The Bounce project's real protocol takes another approach. It sends the whole timeline once, converted to the page's clock, and the avatar then keeps its own time. That needs fewer messages and more careful clock arithmetic.

#### Diagram: Did You Get My Message?

<iframe src="../../sims/mascot-message-tracer/main.html" width="100%" height="896px" scrolling="no" title="Interactive MicroSim: Did You Get My Message?"></iframe>

[Run Did You Get My Message? Fullscreen](../../sims/mascot-message-tracer/main.html){ .md-button }

<details markdown="1">
<summary>Did You Get My Message?</summary>
Type: microsim
**sim-id:** mascot-message-tracer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/infographics/tree/main/docs/sims/iframe-security-model<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>

**Learning Objective:** The learner will examine a log of messages between a page and a mascot frame and locate the fault in each of five recordings.

**Prerequisites:** iframe, sandbox, postMessage, mascot message protocol (defined above).

**Evidence of Mastery:** The learner selects the first faulty or missing step and names the cause. Correct when both match. Mastery is 4 of 5.

**Misconceptions:** (1) A lost message causes an error. (2) Any message that arrives can be trusted.

**Instructional Rationale:** Reading a log for what is missing is how message faults are really found.

**Content:** Expected order: ready, clip, time (repeated), rest. Causes offered: Sent before ready, Wrong sender accepted, Wrong version, Rest never sent, No fault.

| Log | What it shows | Cause | Fix (feedback) |
|---|---|---|---|
| 1 | ready, clip, time 0, time 17, time 33 to 2075, rest | No fault | This is a healthy conversation. |
| 2 | clip, ready, time 0, time 17, time 33 to 2075, rest | Sent before ready | Send the clip only after "ready" arrives. |
| 3 | ready, clip, time 0, time 17, time 9000 from an unknown frame, time 33 to 2075, rest | Wrong sender accepted | Check event.source before using a message. |
| 4 | ready with mascot: 2, which the page ignores; then time 0 to 2075 and rest with mascot: 1, which the mascot ignores | Wrong version | Update the older side. |
| 5 | ready, clip, time 0 to time 2075, then nothing | Rest never sent | Send "rest" when the audio ends. |

**Provenance:** Logs written for this sim from the chapter's protocol.

**Rules:** Each log has one cause. Messages can be stepped through one at a time.

**Learner Activity:** 1. Step through the log and watch each message cross. 2. Select the fault. 3. Name the cause. 4. Apply the fix and replay.

**Feedback:** Two attempts per log. The fix follows. Score out of 5.

**Starting State:** Log 1 before the first message. The question on screen is "Where did this conversation go wrong?"

**Chapter Anchors:** Four message types; version number 1; "ready" is sent by the mascot.
</details>

### Player and Rig Separation

**Player and rig separation** means that the player knows about sound and time, the rig knows about drawing, and the protocol is all they share. One player then serves every mascot, and a bug in the clock is fixed once for all of them.

The test is a swap. Change the iframe's `src` from Slate's rig to Bailey's, change nothing else, and press Play. If Bailey speaks, the separation is real. If the player contains the word "clapper," it is not. Each rig ignores what it lacks: Bailey receives the same clip and simply has no clapper to snap.

## Making It Light and Portable

### Self-Contained Clip Files

A **self-contained clip file** is one HTML file with everything inside: rig, script, times, and sound. The sound is stored as text in a **data URL**, using an encoding called Base64, which makes it about a third larger. The Bounce project exports clips this way. It is ideal for emailing or for uploading to a learning management system. It is wasteful for a book with many clips, because every file repeats the same rig.

### Lazy Loading

**Lazy loading** delays a download until it is likely to be needed. Use `loading="lazy"` on the iframe, so that it loads as the reader scrolls near, and `preload="none"` on the audio, so that nothing is fetched until Play. You can go further: show the still picture first, and create the iframe only when Play is pressed. A page with three clips then costs its readers three small pictures until they ask for more. The catch is a short wait after the first press, so show that something is happening.

### Browser Caching

**Browser caching** keeps a downloaded file so that it can be reused. The rig and the player are the same on every page, so readers download them once. When you change a file, the browser may keep using the old one. Put a version in the name, such as `player.v2.js`, or name clips by a hash of their contents, as [Chapter 20](../20-automation-rights-capstone/index.md) does. The server decides how long files are kept, and static hosts differ.

### Textbook Page Embedding

**Textbook page embedding** places a clip in a Zensical or MkDocs page. Put the player page in a folder, just like a MicroSim, and embed it:

```html
<iframe src="../../clips/ch07-pivot-tip/main.html" title="Slate explains pivots"
        width="100%" height="420"></iframe>
```

Always use a **relative path**, never one that begins with `https://` and your site's address. The same book may be served from a school's own server, a public site, or a folder beside other books, and a relative path works in all of them. Then write the message of the clip in the page's ordinary text as well. The clip is an extra. The page must be complete without it.

!!! mascot-tip "Look Outside Your Own Folder"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Before publishing, copy the built site into a folder with a strange name, such as `test-books/week 3/`, and serve it from there. If Slate still talks, your paths are truly relative. If Slate has vanished, search your files for a leading slash.

## When the Mouth and the Voice Disagree

### Lip Sync Diagnosis

**Lip sync diagnosis** finds which link in the chain is broken. Work from the pattern of the error, not from a feeling. Compare the first word, the last word, and one *M*, *B*, or *P*.

| What you see | Likely link | Check |
|---|---|---|
| Wrong by the same amount all the way through | Offset: trimming, or a lead applied twice | First word against the waveform |
| Fine at first, worse and worse | Clock: a frame counter, or a wrong sample rate | Last word; look for a timer |
| Good timing, wrong shapes | Mapping, or the wrong text was aligned | Phonemes of one bad word |
| Right shapes, open lips on *M* | Drawing or blending | Step through frame by frame |
| Correct in one browser only | Playback or output delay | Another device, wired speakers |
| Nothing moves at all | Messages | The console, and the `ready` message |

**Worked example.** Slate starts well and finishes about 0.9 seconds late in a 10-second clip. Good at the start and bad at the end means drift, not offset. A ratio of \(10.9/10 = 1.09\) is close to \(48/44.1 = 1.088\), the ratio of two common sample rates. Somewhere, a file recorded at 48 kHz was timed as though it were 44.1. The pattern of the error has named the culprit before you opened a single file.

#### Diagram: The Lip-Sync Detective

<iframe src="../../sims/lip-sync-fault-finder/main.html" width="100%" height="764px" scrolling="no" title="Interactive MicroSim: The Lip-Sync Detective"></iframe>

[Run The Lip-Sync Detective Fullscreen](../../sims/lip-sync-fault-finder/main.html){ .md-button }

<details markdown="1">
<summary>The Lip-Sync Detective</summary>
Type: microsim
**sim-id:** lip-sync-fault-finder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** attribute<br/>

**Learning Objective:** The learner will attribute each of six playback faults to the link in the lip-sync chain that causes it.

**Prerequisites:** lip-sync chain, audio clock, offset, drift, mapping, blending, ready message (defined above and in Chapter 15).

**Evidence of Mastery:** The learner may run three tests per case, then names the link. Mastery is 5 of 6.

**Misconceptions:** (1) Every fault is fixed by adding an offset. (2) The aligner is always to blame.

**Instructional Rationale:** Choosing tests before naming a cause teaches diagnosis and not guessing.

**Content:** Links offered: Offset, Clock, Mapping, Drawing or blending, Messages. Tests offered in each case: Compare the first word, Compare the last word, Step through an M.

| Case | First word | Last word | An M | Link | Why (feedback) |
|---|---|---|---|---|---|
| 1 | 300 ms late | 300 ms late | closed, 300 ms late | Offset | The same error everywhere is a shift. |
| 2 | on time | 900 ms late | closed, late | Clock | A growing error is drift. |
| 3 | on time | on time | shows teeth | Mapping | The timing is right and the shape is wrong. |
| 4 | on time | on time | lips open by a sliver | Drawing or blending | The right shape never fully arrives. |
| 5 | never moves | never moves | never moves | Messages | The rig was never told the time. |
| 6 | 320 ms early | 320 ms early | closed, early | Offset | The audio was trimmed after alignment. |

**Provenance:** Cases written for this sim from the table in "Lip Sync Diagnosis", and labeled synthetic.

**Rules:** On time means an error <= 80 ms. Each case has one link.

**Learner Activity:** 1. Watch the case. 2. Choose tests. 3. Name the link. 4. Repair and replay.

**Feedback:** Two attempts per case. The Why text follows. Score out of 6 on the first attempt.

**Starting State:** Case 1, paused, with no tests run. The question on screen is "Which link broke?"

**Chapter Anchors:** Steady error is an offset; growing error is a clock fault.
</details>

!!! mascot-encourage "Silence in the Console Is Normal"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Message bugs are frustrating because nothing complains. Add one line that logs every message on each side, press Play, and read the two lists next to each other. The first difference between them is your bug, and you already know how to read a log.

## Before You Go

### Take Two: Try It Yourself

1. Build a player with Play, Stop, and Mute for one clip. Pause in the middle of a word and check that the mouth stops too.
2. Slow playback to 0.5 with `audio.playbackRate` and confirm that the lips stay with the voice.
3. Swap in a second rig without changing the player.

## Summary

- Read every time from the audio. Nothing else stays true on every device.
- Give readers real buttons and captions from the clip file.
- Put the mascot in a sandboxed iframe, and check who sent every message.
- Let the mascot say `ready` first, and keep the protocol tiny and versioned.
- Load late, cache by name, and use relative paths.
- Diagnose by pattern: a steady error is an offset, and a growing one is a clock.

!!! mascot-celebration "The Whole Show, in One Box"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You built a player that keeps lips and voice locked together through pauses, stalls, and slow laptops. It will do whatever the reader asks. In the next chapter we make sure that it only ever does what the reader asks.

[See Annotated References](./references.md)
