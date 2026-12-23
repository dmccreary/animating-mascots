---
title: "Reader Choice and Accessibility"
description: "Puts readers in control with opt-in playback, book-wide preferences stored in cookies, reduced motion, captions, and full text alternatives."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 13:02:22"
version: 1.11
---

# Reader Choice and Accessibility

## Summary

This chapter puts readers in control with opt-in playback, book-wide preferences stored in cookies, reduced motion, captions, and full text alternatives. It turns the rule that sound never plays by surprise into working code, and it handles shared classroom computers and books deployed at any web address. After this chapter, students will be able to build a preferences panel and check a mascot against accessibility guidelines.

## Concepts Covered

This chapter covers the following 22 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Browser Autoplay Policy | 2 |
| Opt-In Playback Rule | 14 |
| Browser Cookies | 30 |
| Session Cookies | 13 |
| Persistent Cookies | 13 |
| Cookie Path and Lifetime | 12 |
| Quiet Default Settings | 6 |
| Separate Motion and Sound | 6 |
| Deployment at Any Address | 6 |
| Embedded Cookie Limits | 1 |
| Classroom Headphone Use | 1 |
| Digital Accessibility | 20 |
| WCAG Audio Control | 3 |
| WCAG Pause Stop Hide | 3 |
| Reduced Motion Preference | 6 |
| Book-Wide Preferences Panel | 5 |
| Shared Computer Preferences | 1 |
| Autoplay Fallback | 1 |
| Keyboard Access | 3 |
| Screen Reader Support | 4 |
| Clip Transcripts | 3 |
| Text Completeness Rule | 2 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 2: Learning Research: When Animation Helps](../02-learning-research/index.md)
- [Chapter 3: Principles of Animation](../03-principles-of-animation/index.md)
- [Chapter 16: Building the Clip Player](../16-building-the-clip-player/index.md)

---

!!! mascot-welcome "The Quietest Chapter in the Book"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    I love an entrance. I also know what happens when thirty laptops say "Hi, I'm Slate!" at slightly different moments. So this chapter gives readers the final say, and makes the book work for people who cannot see me or hear me. Sound and picture, together! (But only when asked.)

This book has made one promise since [Chapter 1](../01-meet-the-talking-mascot/index.md): nothing plays by surprise. Here the promise becomes code. The hard parts are the details, such as shared computers, strange web addresses, and settings that go missing.

## Asking First

### Browser Autoplay Policy

A **browser autoplay policy** is the browser's own rule about pages that make sound without being asked. Most current browsers block sound until the reader has interacted with the site. The details vary by browser and change over time. When sound is blocked, the promise from `audio.play()` is rejected with an error named `NotAllowedError`.

Treat the policy as a safety net and not as your design. It stops some surprises, but silent animation is usually allowed, and a click anywhere on the page may unlock sound for everything on it. Your own rule has to be stricter.

### Opt-In Playback Rule

The **opt-in playback rule** is this: *a clip never plays, and sound never starts, unless the reader clicks a control that plays it or has turned on auto-play in the book's preferences.*

Opening a page is not asking. Neither is scrolling, hovering, or moving the keyboard focus. If the settings are missing or damaged, behave as if auto-play is off.

Write the rule once, as a small function with no side effects, so that it can be tested. It takes the reader's preferences, how the request came about, and whether the device asks for reduced motion:

```javascript
function mayPlay({ prefs, trigger, reducedMotion }) {
  if (trigger === 'click') return { motion: prefs.motion !== 'never', sound: prefs.sound !== 'mute' };
  if (trigger !== 'page-open') return { motion: false, sound: false };
  return {
    motion: prefs.motion === 'auto' && !reducedMotion,
    sound:  prefs.sound === 'auto',
  };
}
```

**Worked example.**

| Situation | Motion | Sound |
|---|---|---|
| New reader opens the page | No | No |
| New reader clicks Play | Yes | Yes |
| Reader scrolls past the mascot | No | No |
| Motion set to auto, sound left on click; page opens | Yes | No |
| Both set to auto; device asks for reduced motion; page opens | No | Yes |
| Sound set to always mute; reader clicks Play | Yes | No |

A link, a page author, or an embedded clip can never switch auto-play on. Only the reader can, in the panel.

!!! mascot-thinking "Whose Room Is It?"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    When a page makes noise, it uses something that does not belong to it: the attention of everyone nearby. That is why "most readers like it" is not a good argument for sound that starts by itself. The person who objects may not be the reader at all.

#### Diagram: May I Speak?

<iframe src="../../sims/opt-in-decision-tester/main.html" width="100%" height="628px" scrolling="no" title="Interactive MicroSim: May I Speak?"></iframe>

[Run May I Speak? Fullscreen](../../sims/opt-in-decision-tester/main.html){ .md-button }

<details markdown="1">
<summary>May I Speak?</summary>
Type: microsim
**sim-id:** opt-in-decision-tester<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** apply<br/>

**Learning Objective:** The learner will apply the opt-in playback rule to eight situations, stating whether motion and sound may start.

**Prerequisites:** opt-in playback rule, preferences, reduced motion (defined above; reduced motion is explained later in this chapter).

**Evidence of Mastery:** The learner sets Motion and Sound to yes or no for each case. Correct when both match. Mastery is 7 of 8.

**Misconceptions:** (1) Hovering is a request. (2) Turning on motion also turns on sound. (3) Muted autoplay needs no permission.

**Instructional Rationale:** Applying one rule to edge cases is how a developer checks an implementation.

**Content:** 

| Situation | Motion | Sound | Why (feedback) |
|---|---|---|---|
| A new reader opens a chapter | no | no | Opening a page is not asking. |
| A new reader clicks Play | yes | yes | A click on Play is a clear request. |
| The pointer passes over Slate | no | no | Hovering is not asking. |
| Motion is auto and sound is on click; the page opens | yes | no | They are separate choices. |
| The saved settings cannot be read; the page opens | no | no | When in doubt, stay quiet. |
| Motion and sound are auto, and the device asks for reduced motion; the page opens | no | yes | The device setting stops automatic motion. |
| Sound is set to always mute; the reader clicks Play | yes | no | Captions carry the words. |
| A link to the page says "autoplay=yes"; a new reader opens it | no | no | Only the reader can opt in. |

**Provenance:** From the mayPlay function and the opt-in rule in this chapter.

**Rules:** Settings that are not mentioned are at their defaults. Results follow mayPlay exactly. Cases are in fixed order.

**Learner Activity:** 1. Read the situation. 2. Set both answers. 3. Check. 4. See Slate do exactly what was allowed.

**Feedback:** One attempt each. The Why text follows. Score out of 8.

**Starting State:** Case 1 with no answers set. The question on screen is "May Slate move? May Slate speak?"

**Chapter Anchors:** Separate decisions for motion and sound; reduced motion blocks only automatic motion.
</details>

### Quiet Default Settings

**Quiet default settings** are what every new reader gets before choosing anything. They must suit the most crowded, least forgiving room the book will ever be opened in.

| Setting | Default | Other choices |
|---|---|---|
| Mascot animation | Play only when I click | Play automatically; never animate |
| Mascot sound | Play only when I click | Play automatically; always mute |
| Captions | On | Off |
| Remember my choices | For this visit only | On this device |

In code, start from the defaults and accept a saved value only if it is one that you recognize:

```javascript
const DEFAULTS = { motion: 'click', sound: 'click', captions: 'on', remember: 'visit' };
const ALLOWED = {
  motion: ['click', 'auto', 'never'], sound: ['click', 'auto', 'mute'],
  captions: ['on', 'off'], remember: ['visit', 'device'],
};

function cleanPrefs(saved) {
  const prefs = { ...DEFAULTS };
  for (const key of Object.keys(DEFAULTS))
    if (ALLOWED[key].includes(saved?.[key])) prefs[key] = saved[key];
  return prefs;
}
```

**Worked example.** A damaged setting arrives as `{motion: "auto", sound: "LOUD"}`. The function keeps `auto`, rejects `LOUD`, and fills in the rest, giving motion `auto` and sound `click`. If nothing was saved, `saved?.[key]` is undefined, and every default survives. A mistake can only ever make this book quieter.

### Separate Motion and Sound

**Separate motion and sound** settings exist because they disturb different people. Sound reaches the whole room. Motion affects mainly the reader, and can distract some or make some feel unwell. A single "animations on" switch forces a bad trade.

**Worked example.** Amira reads in a silent library. She sets motion to automatic and leaves sound on click, so Slate gestures silently with captions. Jo gets motion sickness and also likes to listen. Jo sets motion to *never* and keeps sound. Pressing Play gives the voice beside a still picture. Neither reader could get what they want from a single switch. Test all nine combinations of motion and sound, because the ones you skip are the ones that will be reported.

### Classroom Headphone Use

**Classroom headphone use** solves part of the sound problem and never all of it. Some schools do not allow headphones, some students do not have them or cannot wear them comfortably, and a student wearing them may miss an instruction. A web page also cannot reliably tell whether they are plugged in. So never write "if wearing headphones, play sound." Assume that every sound is public, and make each clip work with captions alone.

## Remembering, Briefly

### Browser Cookies

A **browser cookie** is a small piece of named text that a site asks the browser to keep. The browser sends it back to the server with every request to that site, and page scripts can read it. We use cookies to carry the reader's choices from one chapter to the next.

JavaScript handles cookies through a strange property. *Reading* `document.cookie` gives one string with every cookie in it. *Writing* to it adds or changes a single cookie and leaves the others alone:

```javascript
document.cookie = 'mascot-prefs=quiet; path=/';
console.log(document.cookie);    // "theme=dark; mascot-prefs=quiet"
```

**Worked example: read one safely.** Settings are stored as JSON, and encoded so that quotation marks and spaces cannot break the format. Any problem at all gives `null`, which `cleanPrefs` turns into the quiet defaults:

```javascript
function readCookie(name) {
  try {
    const row = document.cookie.split('; ').find(c => c.startsWith(name + '='));
    return row ? JSON.parse(decodeURIComponent(row.slice(name.length + 1))) : null;
  } catch {
    return null;
  }
}
```

**Keep them private and tiny.** These cookies hold only four settings. They hold no name, no identifier, and no reading history, and they are never used for tracking. A student's record of which mascots annoyed them should stay between the student and the mascots.

You could use `localStorage` in place of cookies. It is simpler to write, but it is shared by every page on the same domain and never expires. Cookies let you limit both the folder and the lifetime, which the next sections need.

### Session Cookies

A **session cookie** has no expiry date. The browser drops it when the browsing session ends. It is the right default in schools, where the next student may sit down at the same laptop ten minutes later.

```javascript
document.cookie = `${name}=${value}; path=${folder}; SameSite=Lax`;
```

**Worked example.** Dana turns on automatic sound in period 1, then quits the browser. In period 2, Eli opens the book and gets the quiet defaults. Now suppose that Dana only closes the *tab*. The session continues, and Eli hears Slate. Worse, some browsers restore session cookies when they reopen with last time's tabs. So a session cookie makes the surprise less likely and does not prevent it. That is why the panel also needs a **Reset** button.

### Persistent Cookies

A **persistent cookie** has a lifetime, so it survives closing the browser. `max-age` gives that lifetime in seconds.

**Worked example.** A reader chooses "Remember on this device." Thirty days is \(30 \times 24 \times 60 \times 60 = 2{,}592{,}000\) seconds:

```javascript
document.cookie = `${name}=${value}; path=${folder}; SameSite=Lax; max-age=2592000`;
```

Use it only when the reader asks. Some browsers may shorten the life of cookies set by scripts to a few days. When that happens the book simply becomes quiet again, which is the safe direction to fail. To delete a cookie, write it again with the same name and path and `max-age=0`.

### Cookie Path and Lifetime

A **cookie's path** limits it to one folder of a site. A cookie with `path=/biology/` is sent only for addresses that begin with that folder. Its **lifetime** is how long it lasts. Together they answer two questions: *where* and *how long*.

They matter because several books often share one server.

| Cookie path | `/biology/ch1/` | `/biology/ch2/` | `/physics/ch1/` |
|---|---|---|---|
| `/` | yes | yes | **yes: leaks to another book** |
| `/biology/` | yes | yes | no |
| `/biology/ch1/` | yes | no: forgotten in the next chapter | no |

**Worked example.** The biology book sets `path=/biology/` and the name `mascot-prefs-biology`. The physics book uses its own folder and name. A reader who turns sound on in biology still finds physics quiet. The short book ID in the name protects you if someone puts both books in the same folder. If you leave `path` out, the browser uses the folder of the current page, which gives you the third row and a puzzled reader in Chapter 2.

!!! mascot-warning "Path Is Tidiness, Not Security"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A cookie path keeps two books from tripping over each other. It does not stop a determined script on the same site. That is fine for "captions on," and it would never be fine for a password. Store settings here and nothing else.

#### Diagram: Whose Cookie Is This?

<iframe src="../../sims/cookie-scope-mapper/main.html" width="100%" height="643px" scrolling="no" title="Interactive MicroSim: Whose Cookie Is This?"></iframe>

[Run Whose Cookie Is This? Fullscreen](../../sims/cookie-scope-mapper/main.html){ .md-button }

<details markdown="1">
<summary>Whose Cookie Is This?</summary>
Type: microsim
**sim-id:** cookie-scope-mapper<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>

**Learning Objective:** The learner will examine a cookie's path and lifetime to determine which pages can read it and when it disappears.

**Prerequisites:** cookie, path, session cookie, persistent cookie, max-age (defined above).

**Evidence of Mastery:** For each of five cookies the learner marks the pages that can read it and picks when it ends. Correct when everything matches. Mastery is 4 of 5.

**Misconceptions:** (1) A cookie belongs to a page. (2) Closing a tab always deletes a session cookie. (3) No path means the whole site.

**Instructional Rationale:** Marking scope on a map of real addresses makes an invisible rule visible.

**Content:** Pages: /biology/ch1/, /biology/ch2/, /physics/ch1/, and /biology/ on a different domain.

| Cookie (set on /biology/ch1/) | Readable at | Ends | Why (feedback) |
|---|---|---|---|
| path=/ | biology ch1, biology ch2, physics ch1 | With the session | The whole site can read it, including another book. |
| path=/biology/ | biology ch1, biology ch2 | With the session | This is the right scope for one book. |
| no path given | biology ch1 | With the session | The current folder is used. |
| path=/biology/; max-age=2592000 | biology ch1, biology ch2 | After 30 days at most | The browser may remove it sooner. |
| path=/biology/; max-age=0 | none | At once | This is how a cookie is deleted. |

**Provenance:** Standard browser cookie behavior, as described in this chapter.

**Rules:** A page reads a cookie when the host is the same and its address begins with the cookie's path. The page on a different domain never reads any of them. Ends choices: With the session, After 30 days at most, At once.

**Learner Activity:** 1. Read the cookie. 2. Mark the pages. 3. Choose when it ends. 4. Check and see the scope drawn over the site map.

**Feedback:** Two attempts per cookie. The Why text follows. Score out of 5.

**Starting State:** The site map and the first cookie. The question on screen is "Who can read this, and for how long?"

**Chapter Anchors:** Path "/" leaks to other books; 30 days is 2,592,000 seconds.
</details>

### Deployment at Any Address

**Deployment at any address** means that the book works wherever it is copied: at the top of its own domain, in a folder beside other books, or on a school server with no internet. So neither the code nor the cookies may contain a fixed address. The book must find its own folder while running.

The player script knows where it was loaded from, and the script's place *inside* the book never changes. Suppose it is always at `js/preferences.js`. Then the folder above `js/` is the book's folder. In a module, `import.meta.url` holds the script's own address:

```javascript
const bookFolder = new URL('../', import.meta.url).pathname;
```

**Worked example.** The same line gives the right answer at three very different addresses:

| The script is at | `bookFolder` |
|---|---|
| `https://books.example/js/preferences.js` | `/` |
| `https://school.example/grade9/biology/js/preferences.js` | `/grade9/biology/` |
| `http://192.168.1.20/js/preferences.js` | `/` |

Use `bookFolder` as the cookie's path. Each copy at a different domain keeps its own settings, and choices never follow a reader from one site to another.

### Embedded Cookie Limits

**Embedded cookie limits** appear when a learning management system shows your book inside a frame from another site. Browsers often block or separate cookies there. Saving may do nothing, with no error. Do not fight it. Keep the choices in a variable so that they work on the current page, and let the next page start quiet. You can detect the problem by writing a cookie and reading it back, and then say, "Your choices will last for this page only."

### Book-Wide Preferences Panel

The **book-wide preferences panel** is the one place where readers change all of this. Put a link to it on every page. Use a `<fieldset>` with radio buttons for each setting, which gives keyboard and screen-reader support for free.

**Worked example.** This joins the earlier pieces. `save` chooses the kind of cookie from the reader's own setting, and `reset` deletes the cookie and returns to quiet:

```javascript
const NAME = 'mascot-prefs-biology';
let prefs = cleanPrefs(readCookie(NAME));

function save(next) {
  prefs = cleanPrefs(next);
  const life = prefs.remember === 'device' ? '; max-age=2592000' : '';
  const value = encodeURIComponent(JSON.stringify(prefs));
  document.cookie = `${NAME}=${value}; path=${bookFolder}; SameSite=Lax${life}`;
}

function reset() {
  document.cookie = `${NAME}=; path=${bookFolder}; max-age=0`;
  prefs = { ...DEFAULTS };
}
```

Changes should take effect at once. If a clip is playing when the reader chooses "always mute," it goes silent on that click. The sandboxed mascot frame cannot read cookies, so the page reads them and simply never sends a `time` message that the reader did not allow.

### Shared Computer Preferences

**Shared computer preferences** need a little extra care, since one student's comfort is the next one's surprise. Remember for this visit by default. Put **Reset** where it can be found without opening a menu. Say in plain words what is active, such as "Auto-play sound is ON for this visit." A teacher can then check a screen from two steps away.

### Autoplay Fallback

An **autoplay fallback** is what happens when the reader has opted in and the browser still says no. Catch the rejected promise and show the ordinary Play button. Do not retry in a loop, and do not wait for an unrelated click to smuggle the sound in.

```javascript
try { await audio.play(); }
catch { showPlayButton('Press Play to hear Slate.'); }
```

#### Diagram: Period One, Period Two

<iframe src="../../sims/preferences-panel-stress-test/main.html" width="100%" height="641px" scrolling="no" title="Interactive MicroSim: Period One, Period Two"></iframe>

[Run Period One, Period Two Fullscreen](../../sims/preferences-panel-stress-test/main.html){ .md-button }

<details markdown="1">
<summary>Period One, Period Two</summary>
Type: microsim
**sim-id:** preferences-panel-stress-test<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** validate<br/>

**Learning Objective:** The learner will validate a preferences panel by predicting what the next reader experiences in six classroom events.

**Prerequisites:** session and persistent cookies, reset, quiet defaults, embedded cookie limits (defined above).

**Evidence of Mastery:** The learner predicts "Quiet" or "Not quiet" for the next page opened after each event. Mastery is 5 of 6.

**Misconceptions:** (1) Session cookies always protect the next student. (2) A blocked cookie leaves auto-play on.

**Instructional Rationale:** Running a design through awkward but ordinary events is how a panel is validated.

**Content:** At the start of each case, Dana has set sound to automatic.

| Event | Remember setting | Next page | Why (feedback) |
|---|---|---|---|
| Dana opens the next chapter | This visit | Not quiet | The choice applies to the whole book, as Dana asked. |
| Dana quits the browser and Eli opens the book | This visit | Quiet | The session cookie is gone. |
| Dana closes only the tab and Eli opens the book | This visit | Not quiet | The session is still running. |
| Dana presses Reset and Eli opens the book | On this device | Quiet | Reset deletes the cookie. |
| The saved sound setting in the cookie is damaged, and Dana opens the next page | On this device | Quiet | Values that are not recognized become quiet defaults. |
| The book is inside a frame where cookies are blocked, and Dana opens the next page | This visit | Quiet | Nothing was saved, so the defaults apply. |

**Provenance:** From this chapter's rules. A browser that restores sessions can change case 2, and the sim says so.

**Rules:** "Not quiet" means that sound may start when a page opens.

**Learner Activity:** 1. Read the event. 2. Predict. 3. Run it and watch the cookie change. 4. Continue.

**Feedback:** One attempt each. The Why text follows. Score out of 6.

**Starting State:** Dana's panel with sound set to automatic. The question on screen is "What will the next reader hear?"

**Chapter Anchors:** Reset deletes the cookie; damaged or missing settings mean quiet.
</details>

## A Mascot for Everyone

### Digital Accessibility

**Digital accessibility** means that people with disabilities can use what you make. That includes people who are blind or have low vision, are deaf or hard of hearing, use a keyboard or a switch, or are affected by motion, distraction, or complex language. In many places it is also a legal requirement for schools.

The common standard is **WCAG**, the [Web Content Accessibility Guidelines](https://www.w3.org/TR/WCAG22/). Its rules are called **success criteria**, and each has a number and a level: A (the minimum), AA (the usual target), or AAA.

| Criterion | Level | For a talking mascot |
|---|---|---|
| 1.2.2 Captions (Prerecorded) | A | Captions for clips with synchronized sound |
| 1.4.2 Audio Control | A | A way to stop sound that starts by itself |
| 2.1.1 Keyboard | A | Every control works without a mouse |
| 2.2.2 Pause, Stop, Hide | A | A way to stop movement that starts by itself |
| 2.4.7 Focus Visible | AA | You can see which control is selected |
| 4.1.2 Name, Role, Value | A | Screen readers know what each control is and its state |

**Worked example.** A keyboard user presses Tab until Play is outlined, then presses Space. The voice starts, and captions appear. Tab moves to Mute, which is announced as "Mute, toggle button, not pressed." Every part of that story depends on using real buttons and a visible outline. Most of it was free, because the player in [Chapter 16](../16-building-the-clip-player/index.md) used `<button>`.

### WCAG Audio Control

**WCAG Audio Control**, criterion 1.4.2, applies to sound that plays automatically for more than 3 seconds. There must be a way to pause or stop it, or to change its volume separately from the whole computer's. One reason is practical: a page's voice can drown out a screen reader's voice, so the user cannot hear how to turn it off. The opt-in rule goes further than the criterion. Readers who choose auto-play still need Stop and Mute in view.

### WCAG Pause Stop Hide

**WCAG Pause, Stop, Hide**, criterion 2.2.2, applies to movement that starts automatically, lasts more than 5 seconds, and appears beside other content. The reader must be able to pause, stop, or hide it. A mascot that blinks and breathes forever next to a paragraph falls under this rule. Ours are still until played, so the question never comes up, and Stop returns them to a still picture.

### Reduced Motion Preference

The **reduced motion preference** is a setting in the reader's operating system that asks for less movement. Large or repeated motion makes some people dizzy or nauseated. The browser reports the setting to CSS and JavaScript:

```javascript
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = calm.matches;
calm.addEventListener('change', e => { reducedMotion = e.matches; });
```

When it is on, automatic animation stays off, whatever the cookie says. The reader can still press Play, because that is a direct request. Even then, offer a calmer version.

**Worked example.** For a celebration clip with reduced motion on, keep the mouth, captions, and voice. Replace the jump with a change of pose, remove the idle bobbing, and fade in place of sliding. The message survives, and the bouncing does not. Test it by turning the setting on in your own system. The developer tools in some browsers can also imitate it.

### Keyboard Access

**Keyboard access** means that everything works with Tab, Shift+Tab, Enter, Space, and the arrow keys. Unplug your mouse and try. Check that the order of focus makes sense, that an outline is always visible, and that you can leave the mascot's frame as easily as you entered it. If you add shortcuts, avoid single letters, which clash with screen readers and with people who are simply typing.

### Screen Reader Support

**Screen reader support** makes the clip understandable when the page is read aloud or shown in braille. Give the picture a short description, give the iframe a `title`, and make the buttons say what they control. "Play Slate's tip about pivots" is far better than the third "Play" on the page. Hide the moving parts of the rig with `aria-hidden="true"`, because nobody wants to hear "group, path, path, path."

Do not put captions in a live region that announces every change. The screen reader would talk over Slate, saying the same words half a second apart. Offer the transcript instead.

### Clip Transcripts

A **clip transcript** is the full text of a clip, always available in the page. It serves people who cannot hear, people who would rather read, search engines, and anyone looking for the sentence where Slate mentioned hinges. A `<details>` element keeps it tidy:

```html
<details>
  <summary>Transcript: Slate's tip about pivots</summary>
  <p>Slate: "Move the pivot to the shoulder." [Slate points at the shoulder in the diagram.]</p>
</details>
```

Describe actions that carry meaning, such as pointing. Generate it from the clip's caption text, so that the two can never disagree.

### Text Completeness Rule

The **text completeness rule** says that the page must teach everything without the clip. A reader who never presses Play should miss nothing that is needed to learn. To test a page, delete the mascot and read it. If a fact, a step, or a warning has disappeared, move it into the text. What remains for the clip is what clips do best: attention, sound, and movement.

!!! mascot-tip "The Lunchtime Audit"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Three passes over one page: once with no mouse, once with no sound, and once with a screen reader and your eyes closed. It takes about fifteen minutes and finds most of what is wrong. The third pass will also teach you more about your buttons than you wanted to know.

#### Diagram: The Accessibility Inspector

<iframe src="../../sims/mascot-accessibility-check/main.html" width="100%" height="777px" scrolling="no" title="Interactive MicroSim: The Accessibility Inspector"></iframe>

[Run The Accessibility Inspector Fullscreen](../../sims/mascot-accessibility-check/main.html){ .md-button }

<details markdown="1">
<summary>The Accessibility Inspector</summary>
Type: microsim
**sim-id:** mascot-accessibility-check<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/automating-instructional-design/tree/main/docs/sims/accessibility-audit-workflow<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>

**Learning Objective:** The learner will assess eight features of a mascot player and match each failure to the requirement it breaks.

**Prerequisites:** WCAG criteria 1.2.2, 1.4.2, 2.1.1, 2.2.2, 2.4.7, 4.1.2, reduced motion, text completeness (defined above).

**Evidence of Mastery:** The learner marks each feature Pass or Fail, and names the requirement for each failure. Correct when both match. Mastery is 7 of 8.

**Misconceptions:** (1) Captions are optional if a transcript exists. (2) A mascot that is silent has no accessibility problems.

**Instructional Rationale:** Assessing features against named criteria is the task of a real audit.

**Content:** 

| Feature | Result | Requirement | Why (feedback) |
|---|---|---|---|
| Play is a real button with a visible outline | Pass | | It works by keyboard, touch, and screen reader. |
| Mute is a clickable div. A screen reader calls it "Mute, button," but the Tab key skips it. | Fail | 2.1.1 Keyboard | It cannot be reached with Tab. |
| Slate blinks beside the text from page load and cannot be stopped | Fail | 2.2.2 Pause, Stop, Hide | Automatic motion lasts more than 5 seconds. |
| A 6-second greeting, voice only, plays when the page opens. No control stops it or quiets it. | Fail | 1.4.2 Audio Control | Automatic sound lasts more than 3 seconds. |
| A clip has sound and a transcript but no captions | Fail | 1.2.2 Captions | A transcript is not synchronized with the picture. |
| The focus outline was removed because it looked untidy. Tab still reaches every button. | Fail | 2.4.7 Focus Visible | A keyboard user cannot see where they are. |
| The icon-only button has no text label. It is a real button, and Tab reaches it. | Fail | 4.1.2 Name, Role, Value | A screen reader has no name to say. |
| With reduced motion on, clips move only after Play is pressed | Pass | | The reader made a direct request. |

**Provenance:** Criteria are from WCAG 2.2, summarized in this chapter. The sim is a learning aid and not a full audit, and says so.

**Rules:** Each failure has one best requirement. The thresholds are more than 3 seconds for sound and more than 5 seconds for motion.

**Learner Activity:** 1. Try the feature. 2. Judge it. 3. Name the requirement if it fails. 4. See it repaired.

**Feedback:** One attempt each. The Why text follows. Score out of 8.

**Starting State:** A player with eight inspection points. The question on screen is "Who would be shut out by this?"

**Chapter Anchors:** 3 seconds for audio, 5 seconds for motion; captions are level A.
</details>

!!! mascot-encourage "You Do Not Have to Memorize the Rulebook"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    WCAG is long, and nobody carries it in their head. Real buttons, honest labels, captions, a transcript, and stillness by default will take you most of the way. Then ask a person who uses assistive technology, and believe what they tell you.

## Before You Go

### Take Two: Try It Yourself

1. Write tests for `mayPlay` that cover every row of the table in "Opt-In Playback Rule."
2. Build the panel, set sound to automatic, damage the cookie by hand in the developer tools, and reload. It should be quiet.
3. Run the three-pass audit on one page and list what you find.

## Summary

- Nothing plays unless the reader clicks or has opted in, and any doubt means quiet.
- Motion and sound are separate choices, because they affect different people.
- Session cookies suit shared computers. Limit the path to the book's own folder, found while running.
- Expect cookies to be missing or blocked and playback to be refused, and fail quietly.
- Real buttons, captions, transcripts, and reduced motion make the clip usable by everyone.
- The text is always complete without the mascot.

!!! mascot-celebration "The Reader Is the Director Now"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You turned "never surprise anyone" into tested code, and made a mascot that is welcome in a silent library. That takes more skill than a jump and a wave. Next we take the same character somewhere it is allowed to be loud: the movies.

[See Annotated References](./references.md)
