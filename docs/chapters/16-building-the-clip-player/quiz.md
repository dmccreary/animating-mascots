# Quiz: Building the Clip Player

Test your understanding of audio timing, player controls, captions, and safe messaging between pages with these review questions.

---

#### 1. What does setting `preload="none"` on an HTML audio element ask the browser to do?

<div class="upper-alpha" markdown>
1. Wait to fetch the sound file until it is actually needed
2. Play the sound silently until the reader presses a button
3. Hide the built-in controls until the file has downloaded
4. Delete the sound from the cache after it has been played
</div>

??? question "Show Answer"
    The correct answer is **A**. The setting asks the browser not to fetch the file until it is needed, which suits readers who may never press Play. It does not start silent playback (B), which would still cost a download. Controls (C) appear only if you add the `controls` attribute. Caching (D) is a separate matter, decided largely by the server.

    **Concept Tested:** HTML Audio Element

    **See:** [HTML Audio Element](index.md#html-audio-element)

---

#### 2. A teacher presses Mute while Slate is halfway through a clip. What should the player do?

<div class="upper-alpha" markdown>
1. Pause the clip so that movement and sound stop together
2. Stop the clip and return Slate to the still picture
3. Silence the sound while movement and captions continue
4. Hide the controls until the clip has finished playing
</div>

??? question "Show Answer"
    The correct answer is **C**. Mute sets `audio.muted` and changes `aria-pressed` to match, without pausing, because muted readers still want the captions and pointing. Pausing (A) is the job of Play/Pause, and returning to the still picture (B) is Stop. Hiding controls (D) leaves a teacher hunting for buttons while thirty heads turn around.

    **Concept Tested:** Playback Controls

    **See:** [Playback Controls](index.md#playback-controls)

---

#### 3. Why put the mascot in its own iframe instead of drawing it directly in the textbook page?

<div class="upper-alpha" markdown>
1. So the page and mascot can call each other's functions directly
2. So the book's styles and names cannot interfere with the mascot
3. So the audio clock runs faster than the clock of the outer page
4. So the mascot downloads again freshly on every page visit
</div>

??? question "Show Answer"
    The correct answer is **B**. An iframe is a separate page, so a theme rule such as `svg { fill: currentColor; }` cannot repaint Slate, and two mascots can both have an `arm-right`. The price is that the two sides lose direct function calls (A) and must send messages. Framing does not speed any clock (C), and forcing fresh downloads (D) would help nobody.

    **Concept Tested:** Iframe Embedding

    **See:** [Iframe Embedding](index.md#iframe-embedding)

---

#### 4. How does reading `audio.currentTime` on every frame keep the mouth in step when the sound stalls?

<div class="upper-alpha" markdown>
1. It makes the browser download the rest of the file sooner
2. It adds one sixtieth of a second to the pose for each frame
3. It runs a second timer that starts when Play is clicked
4. The audio time stops advancing, so the pose stops too
</div>

??? question "Show Answer"
    The correct answer is **D**. The pose depends only on the time taken from the sound, so a stalled sound means a waiting mouth, with no extra code. Reading the time does not change downloading (A). Adding a fixed step per frame (B) is the frame counter that drifts on slow laptops. A separate timer (C) keeps running through the stall and leaves the voice behind.

    **Concept Tested:** Audio Clock Synchronization

    **See:** [Audio Clock Synchronization](index.md#audio-clock-synchronization)

---

#### 5. Caption segments start at 250, 2,400, and 4,100 ms. Which text shows at 4,000 ms?

<div class="upper-alpha" markdown>
1. The first segment
2. An empty string
3. The second segment
4. The third segment
</div>

??? question "Show Answer"
    The correct answer is **C**. The player shows the last segment that has already started. At 4,000 ms the segments at 250 and 2,400 have started, so the second one shows. The first (A) has been replaced. An empty string (B) appears only before 250 ms. The third (D) is close, but it waits for 4,100 ms like a well-mannered cue card.

    **Concept Tested:** Captions

    **See:** [Captions](index.md#captions)

---

#### 6. You are designing a player that one book will reuse for Slate, a beaver, and a robot. Which design meets that goal?

<div class="upper-alpha" markdown>
1. It runs the clock and captions, and tells the rig what time it is
2. It draws every mascot's mouth itself from a list of built-in shapes
3. It gives each mascot a private timer started by the Play button
4. It holds one copy of its code for each mascot, edited to suit it
</div>

??? question "Show Answer"
    The correct answer is **A**. A clip player loads a clip, runs the clock, shows captions, and tells the mascot the time, without knowing how to draw it. Drawing inside the player (B) ties it to particular characters. Private timers (C) drift from the sound. Separate edited copies (D) mean every clock bug must be fixed three times, usually twice successfully.

    **Concept Tested:** Clip Player

    **See:** [Clip Player](index.md#clip-player)

---

#### 7. What does the `sandbox` attribute on an iframe do?

<div class="upper-alpha" markdown>
1. It compresses the framed page so that it downloads sooner
2. It waits to load the frame until the reader scrolls near it
3. It lets the framed page share the book's styles and cookies
4. It removes most of the framed page's powers until given back
</div>

??? question "Show Answer"
    The correct answer is **D**. Sandboxing takes away almost every power, and you restore only what is needed, such as `allow-scripts`. It does not compress anything (A). Delayed loading (B) comes from `loading="lazy"`. Sharing cookies (C) runs against the purpose, and pairing `allow-scripts` with `allow-same-origin` on your own pages can let the frame remove its own sandbox.

    **Concept Tested:** Iframe Sandboxing

    **See:** [Iframe Sandboxing](index.md#iframe-sandboxing)

---

#### 8. A mascot page acts on any message with `mascot: 1`, without looking at `e.source`. What can go wrong?

<div class="upper-alpha" markdown>
1. Messages from the textbook page are silently lost on slow computers
2. Another frame can send commands, and the mascot will obey them
3. The audio stops because the browser rejects unchecked messages
4. The sandbox switches off and the frame can read the cookies
</div>

??? question "Show Answer"
    The correct answer is **B**. Anyone can send a page a message, including an advertisement in another frame, so the mascot must confirm that the sender is `window.parent`. The `mascot` marker is easy to copy. Lost early messages (A) come from sending before `ready`. Browsers do not reject unchecked messages (C), and a missing check does not alter the sandbox (D).

    **Concept Tested:** Window Messaging

    **See:** [Window Messaging](index.md#window-messaging)

---

#### 9. On a slow computer the voice plays but the mascot never moves. The log shows `clip` sent before the mascot sent `ready`. What happened?

<div class="upper-alpha" markdown>
1. The mascot drew too slowly to keep up with the frame rate
2. The version number in the messages did not match the player
3. The clip arrived before the mascot was listening, and was lost
4. The rest message was never sent after the audio had ended
</div>

??? question "Show Answer"
    The correct answer is **C**. The frame was still loading when `clip` was sent, so the message vanished without any error. Waiting for `ready` removes the race. Slow drawing (A) would give jerky movement, not total stillness. Nothing in the log shows a version mismatch (B). A missing `rest` (D) leaves the mascot stuck in a pose after moving.

    **Concept Tested:** Mascot Message Protocol

    **See:** [Mascot Message Protocol](index.md#mascot-message-protocol)

---

#### 10. A developer claims the player and rig are separate. Which evidence best supports the claim?

<div class="upper-alpha" markdown>
1. The player and the rig are stored in two different folders
2. The player has a special branch of code for each rig's features
3. Both files are short, and each one has explanatory comments
4. Changing only the iframe's source to another rig still works
</div>

??? question "Show Answer"
    The correct answer is **D**. The chapter's test is a swap: point the `src` at a different rig, change nothing else, and press Play. Separate folders (A) can hide tightly tangled code. A branch per rig (B) shows the opposite, since the player then knows about drawing. Short, commented files (C) are pleasant, but comments have never yet made Bailey talk.

    **Concept Tested:** Player and Rig Separation

    **See:** [Player and Rig Separation](index.md#player-and-rig-separation)

---
