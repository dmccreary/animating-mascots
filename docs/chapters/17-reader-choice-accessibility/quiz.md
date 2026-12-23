# Quiz: Reader Choice and Accessibility

Test your understanding of opt-in playback, preference cookies, and mascots that work for every reader with these review questions.

---

#### 1. How does the `document.cookie` property behave when a script reads it and writes to it?

<div class="upper-alpha" markdown>
1. Reading returns one cookie by name; writing replaces the whole set
2. Reading returns every cookie in one string; writing sets just one
3. Reading returns a list of cookie objects; writing appends an object
4. Reading returns only your newest cookie; writing erases the older ones
</div>

??? question "Show Answer"
    The correct answer is **B**. Reading gives a single string holding every cookie, while writing adds or changes one cookie and leaves the rest alone. It is not a lookup by name (A) or a list of objects (C), which is why a script must split the string itself. Nothing older is erased (D). The property only looks like an ordinary variable.

    **Concept Tested:** Browser Cookies

    **See:** [Browser Cookies](index.md#browser-cookies)

---

#### 2. An author says, "My mascot has captions, so it is now accessible." Which response shows the best understanding of digital accessibility?

<div class="upper-alpha" markdown>
1. Agreed, because captions cover every need that a talking clip can create
2. Agreed, provided the captions are large and switched on for every new reader
3. Not yet, because accessibility matters only once the sound has been removed
4. Not yet, because keyboard, motion, and screen reader users need care too
</div>

??? question "Show Answer"
    The correct answer is **D**. Digital accessibility means people with disabilities can use what you make, including those who are blind, deaf, use a keyboard or switch, or are affected by motion. Captions serve some of them, so A and B stop too early, however large the lettering. Removing the sound (C) helps nobody who cannot reach the Play button.

    **Concept Tested:** Digital Accessibility

    **See:** [Digital Accessibility](index.md#digital-accessibility)

---

#### 3. A reader set both motion and sound to automatic. Their device asks for reduced motion. What may happen when a page opens?

<div class="upper-alpha" markdown>
1. Slate's voice may play, but Slate stays still
2. Slate may move, but the voice stays silent
3. Slate may move and speak, as the reader chose
4. Slate stays still and silent until Play is clicked
</div>

??? question "Show Answer"
    The correct answer is **A**. Motion and sound are decided separately. The reader opted in to automatic sound, so it may start, but the device's reduced motion setting blocks automatic movement. B reverses the two. C lets the saved choice override the device setting, which it may not. D also silences the sound, although reduced motion says nothing about ears.

    **Concept Tested:** Opt-In Playback Rule

    **See:** [Opt-In Playback Rule](index.md#opt-in-playback-rule)

---

#### 4. Dana turns on automatic sound under "this visit," then closes only the tab. Eli opens the book and hears Slate. Why?

<div class="upper-alpha" markdown>
1. A session cookie is stored for thirty days unless a reader deletes it
2. The browser's autoplay policy saves each choice for the next reader
3. Closing a tab does not end the browsing session, so the cookie remains
4. A session cookie belongs to the laptop, so it lasts until a restart
</div>

??? question "Show Answer"
    The correct answer is **C**. A session cookie lasts until the browsing session ends, and closing one tab does not end it. Thirty days (A) describes the persistent cookie used for "on this device." The autoplay policy (B) is the browser's rule about sound and stores no choices. Cookies are not tied to a restart (D). This is why the panel needs a Reset button.

    **Concept Tested:** Session Cookies

    **See:** [Session Cookies](index.md#session-cookies)

---

#### 5. A reader chooses "Remember on this device," and you want the cookie to last 30 days. What do you add to the cookie string?

<div class="upper-alpha" markdown>
1. `max-age=30`
2. `max-age=2592000`
3. `max-age=43200`
4. `max-age=720`
</div>

??? question "Show Answer"
    The correct answer is **B**. The `max-age` value is counted in seconds, and \(30 \times 24 \times 60 \times 60 = 2{,}592{,}000\). A value of 30 (A) lasts half a minute. The numbers 43200 (C) and 720 (D) are 30 days counted in minutes and in hours, so the browser would forget after half a day or twelve minutes.

    **Concept Tested:** Persistent Cookies

    **See:** [Persistent Cookies](index.md#persistent-cookies)

---

#### 6. A reader picks settings on `/biology/ch1/`, but they are forgotten on `/biology/ch2/`. The physics book never sees them. What is the likely cause?

<div class="upper-alpha" markdown>
1. The cookie was written with no path, so it covers only that folder
2. The cookie was written with `path=/`, so it covers the whole site
3. The cookie was written with `path=/biology/`, so it covers one book
4. The cookie was written with `max-age=0`, so it covers no page at all
</div>

??? question "Show Answer"
    The correct answer is **A**. With no path, the browser uses the current page's folder, so Chapter 2 cannot read a Chapter 1 cookie. A path of `/` (B) would reach both chapters and leak into physics. A path of `/biology/` (C) is the correct scope and would reach Chapter 2. With `max-age=0` (D) the cookie is deleted, which is no scope problem at all.

    **Concept Tested:** Cookie Path and Lifetime

    **See:** [Cookie Path and Lifetime](index.md#cookie-path-and-lifetime)

---

#### 7. The saved settings are `{motion: "never", sound: "LOUD"}`. What does the chapter's `cleanPrefs` function produce for motion and sound?

<div class="upper-alpha" markdown>
1. Motion `click` and sound `click`
2. Motion `never` and sound `LOUD`
3. Motion `never` and sound `mute`
4. Motion `never` and sound `click`
</div>

??? question "Show Answer"
    The correct answer is **D**. The function starts from the quiet defaults and accepts a saved value only if it recognizes it. `never` is allowed, so it survives, while `LOUD` is not, so sound stays at `click`. Discarding everything (A) would lose a valid choice. Keeping `LOUD` (B) trusts damaged data. The function never invents `mute` (C) on the reader's behalf.

    **Concept Tested:** Quiet Default Settings

    **See:** [Quiet Default Settings](index.md#quiet-default-settings)

---

#### 8. Your book may be copied to any domain or folder. The preferences script always sits at `js/preferences.js`. How should you set the cookie path?

<div class="upper-alpha" markdown>
1. Type the published folder into the script before each new release
2. Use `/` for every copy, so that each page on the server can read it
3. Derive the book folder while running, from the script's own address
4. Use the current page's folder, taken from whichever chapter is open
</div>

??? question "Show Answer"
    The correct answer is **C**. The script's place inside the book never changes, so `new URL('../', import.meta.url).pathname` finds the book folder at any address. A typed folder (A) breaks as soon as someone copies the book. A path of `/` (B) leaks settings to neighboring books. The current page's folder (D) changes between chapters, so the reader's choices keep vanishing.

    **Concept Tested:** Deployment at Any Address

    **See:** [Deployment at Any Address](index.md#deployment-at-any-address)

---

#### 9. A reader with reduced motion on presses Play on Slate's jumping celebration. Which design handles this best?

<div class="upper-alpha" markdown>
1. Keep voice, mouth, and captions, and swap the jump for a pose change
2. Play the full jump, since pressing Play cancels the motion preference
3. Refuse to play anything, since the device asked the book to stay still
4. Play the voice alone, and remove the picture and captions from the page
</div>

??? question "Show Answer"
    The correct answer is **A**. Pressing Play is a direct request, so the clip may run, but a calmer version should be offered. Keeping the mouth, captions, and voice delivers the message without the bouncing. B ignores the reader's need for less movement. C denies something the reader asked for. D removes the captions that some readers depend on, which solves one problem by creating another.

    **Concept Tested:** Reduced Motion Preference

    **See:** [Reduced Motion Preference](index.md#reduced-motion-preference)

---

#### 10. Why does the chapter advise against putting a clip's captions in a live region that announces every change?

<div class="upper-alpha" markdown>
1. Live regions cannot hold text while an audio file is playing
2. Screen readers skip any text that appears beside a moving picture
3. Announced captions would replace the need for a written transcript
4. The screen reader would talk over Slate, echoing the same words
</div>

??? question "Show Answer"
    The correct answer is **D**. A screen reader announcing each caption would repeat the words half a second apart from Slate's voice, a duet nobody requested. Offer the transcript instead. Live regions can hold text during audio (A), and screen readers do not ignore text near a picture (B). Announcements would not remove the need for a transcript (C).

    **Concept Tested:** Screen Reader Support

    **See:** [Screen Reader Support](index.md#screen-reader-support)

---
