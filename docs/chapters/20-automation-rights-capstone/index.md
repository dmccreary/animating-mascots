---
title: "Automation, Rights, and the Capstone Project"
description: "Brings the whole workflow together with build scripts and AI agent skills, covers the rights to art, code, and voices, and ends with the capstone project."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 13:02:22"
version: 1.11
---

# Automation, Rights, and the Capstone Project

## Summary

This chapter brings the whole workflow together with build scripts and AI agent skills, covers the rights to art, code, and voices, and ends with the capstone project. It shows how to rebuild only the clips that changed, where people should review the results, and what to keep with each mascot. After this chapter, students will be able to run the complete workflow and create a talking mascot for a textbook of their own.

## Concepts Covered

This chapter covers the following 19 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Git Version Control | 5 |
| Permissive Licenses | 6 |
| Copyleft Licenses | 2 |
| Creative Commons Licenses | 11 |
| Artwork and Code Licensing | 5 |
| Artist Attribution | 5 |
| Tool Selection Questions | 1 |
| Coding Agents | 5 |
| Agent Skills | 4 |
| Human Review Points | 3 |
| Build Scripts | 11 |
| Batch Manifests | 5 |
| Text Hashing | 5 |
| Regenerate Changed Clips | 4 |
| Large Files Outside Git | 4 |
| Mascot Source Package | 4 |
| Multi-Mascot Clip Library | 3 |
| Complete Mascot Workflow | 2 |
| Talking Mascot Capstone | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 5: Creating Character Art with AI](../05-character-art-with-ai/index.md)
- [Chapter 6: Tracing Pictures into Vector Paths](../06-tracing-pictures-to-paths/index.md)
- [Chapter 7: Rigging a Two-Dimensional Character](../07-rigging-a-character/index.md)
- [Chapter 8: Browser Animation with JavaScript](../08-browser-animation-javascript/index.md)
- [Chapter 12: Generating Speech with AI](../12-generating-speech-with-ai/index.md)
- [Chapter 13: Giving Each Mascot Its Own Voice](../13-a-voice-for-each-mascot/index.md)
- [Chapter 15: Lip Syncing](../15-lip-syncing/index.md)
- [Chapter 16: Building the Clip Player](../16-building-the-clip-player/index.md)
- [Chapter 17: Reader Choice and Accessibility](../17-reader-choice-accessibility/index.md)
- [Chapter 18: Rendering Promotional Videos](../18-rendering-promotional-videos/index.md)
- [Chapter 19: Testing Quality and Measuring Learning](../19-testing-quality-and-learning/index.md)

---

!!! mascot-welcome "One Command, One Mascot, All Yours"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    You can draw, rig, voice, sync, embed, film, and test a talking mascot. Now we make it possible to do all that *again*, next year, after you have forgotten everything. Then the stage is yours. Sound and picture, together!

Making one clip is a craft. Making forty, and then fixing a word in all of them, is a system. This chapter builds the system, checks that you have the right to share what it makes, and sends you off to make something of your own.

## Your Right to Use It

### Creative Commons Licenses

A **Creative Commons license**, or **CC license**, is a ready-made permission slip for creative work such as art, text, and music. The creator keeps the copyright and tells everyone in advance what they may do. The licenses are built from four conditions:

- **BY**: give credit to the creator
- **SA** (share alike): if you adapt it, share your version under the same or a compatible license
- **NC** (noncommercial): do not use it mainly for commercial gain
- **ND** (no derivatives): do not share changed versions

They combine into six licenses, such as CC BY and CC BY-NC-SA. A separate tool, **CC0**, gives up the creator's rights as far as the law allows.

**ND matters most to an animator.** Turning a drawing into a rig is an adaptation. If a mascot is licensed CC BY-ND, you may show the original picture, but you may not publish your moving version without asking.

**Worked example.** A frog drawing is licensed CC BY-NC-SA 4.0. You trace it, rig it, and put it in your free textbook. Check each part. *BY*: credit the artist and say that you made changes. *NC*: a free textbook is normally fine, but a promo that earns advertising money may not be, so ask. *SA*: publish your rig under CC BY-NC-SA too. The frog's voice sample and gestures traced from a reference video of the frog are adaptations of the art as well, so treat them the same way.

If the terms do not suit you, write to the creator. A license is a permission given to everyone, and the owner can give you a different one. This chapter explains common practice and is not legal advice. Ask an expert when money or doubt is involved.

### Artist Attribution

**Artist attribution** is credit to the person who made the work. It is a condition of every CC license except CC0. It is also simply decent. A useful pattern has four parts, remembered as **TASL**: **t**itle, **a**uthor, **s**ource, and **l**icense. If you changed the work, say so.

**Worked example.** This is weak:

> Frog image from the internet.

This is complete:

> "Fern the Frog" by A. Rivera, from example.org/fern, licensed under CC BY-NC-SA 4.0. Traced, rigged, and animated from the original.

Put credits where readers can find them, such as a credits page linked from every chapter, and in the video description for promos. Keep the same text in a file beside the art, so that the credit travels when somebody copies the folder.

AI-made art needs a note too. Record the tool, the date, and the prompt. In some countries, a picture made entirely by AI may not be protected by copyright, so do not assume that you can stop others from using it. Your own redrawing and rigging may be treated differently.

### Permissive Licenses

A **permissive license** lets people use, change, and sell software with very few conditions. MIT, BSD, and Apache-2.0 are the best known. The main duty is to keep the copyright and license notice with the code. Apache-2.0 also grants rights to patents and asks you to mark files that you changed.

**Worked example.** Your player uses a small easing library under the MIT license. You copy it into `js/`, shorten it, and publish it on your site. Is that allowed? Yes, provided that the MIT notice stays with it. Build tools that shrink JavaScript sometimes remove comments, notices included. So check the *published* file, or collect all the notices in a file called `THIRD-PARTY-LICENSES.txt`.

Check models as well as programs. A speech model's code and its trained weights can have different licenses. Kokoro's are both Apache-2.0, which is one reason that this course uses it.

### Copyleft Licenses

A **copyleft license**, such as the GPL, also lets people use and change software, but it adds a condition: if you *distribute* a version based on it, you must offer the source code under the same license. The Piper speech engine is GPL-3.0. *Using* Piper to make a recording does not normally put the recording under the GPL. Shipping a program that contains Piper does bring the duty with it. Copyleft is not a trap. It is a trade: you may build on this if others may build on yours.

### Artwork and Code Licensing

**Artwork and code licensing** for a mascot usually takes two licenses, because a mascot package holds two kinds of work. Software licenses talk about source code. CC licenses talk about creative works, and Creative Commons itself recommends against using them for software.

**Worked example.** The Bounce project splits its package this way:

| Part | License | Why |
|---|---|---|
| Player, build scripts | Apache-2.0 | Anyone can reuse the machine |
| Mascot art, and the rig drawn from it | CC BY-NC-SA 4.0 | The character stays credited and shared alike |

State the split in the README file, and put a license file in each folder. If somebody wants your player for *their* mascot, they can take it without taking your beaver. A clip that sits on a web page contains both, so its credits mention both.

#### Diagram: May I Use It?

<iframe src="../../sims/mascot-license-checker/main.html" width="100%" height="752px" scrolling="no" title="Interactive MicroSim: May I Use It?"></iframe>

[Run May I Use It? Fullscreen](../../sims/mascot-license-checker/main.html){ .md-button }

<details markdown="1">
<summary>May I Use It?</summary>
Type: microsim
**sim-id:** mascot-license-checker<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/search-microsims/tree/main/docs/sims/cc-license-chooser<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>

**Learning Objective:** The learner will judge whether eight planned uses are permitted by the stated license.

**Prerequisites:** BY, SA, NC, ND, CC0, permissive, copyleft, attribution (defined above).

**Evidence of Mastery:** The learner picks Allowed or Not allowed, and then the condition that decides it. Correct when both match. Mastery is 7 of 8.

**Misconceptions:** (1) Free to download means free to use. (2) Giving credit makes any use allowed. (3) Making a recording with GPL software makes the recording GPL.

**Instructional Rationale:** Judging a planned use against a written condition is exactly what an author has to do.

**Content:** Conditions offered: Credit, Share alike, Noncommercial, No derivatives, Keep the notice, No condition stands in the way.

| Planned use | License | Verdict | Condition | Why (feedback) |
|---|---|---|---|---|
| Put a picture in a free textbook with full credit | CC BY | Allowed | Credit | Credit is the only condition, and it is met. |
| Trace a drawing, rig it, and publish the rig | CC BY-ND | Not allowed | No derivatives | A rig is an adaptation. |
| Print the mascot on shirts and sell them | CC BY-NC-SA | Not allowed | Noncommercial | Selling shirts is commercial. |
| Recolor a mascot and release it as CC BY-NC | CC BY-SA | Not allowed | Share alike | The new version needs the same or a compatible license. |
| Use music in a promo without credit | CC0 | Allowed | No condition stands in the way | Credit is kind but not required. |
| A free book already shows this mascot, with credit. Now you want to animate it for the book and publish your version under the same license | CC BY-NC-SA | Allowed | Share alike | Credit and noncommercial use were already settled. Animating the mascot makes an adaptation, so share alike now applies, and your license matches. |
| Publish a library with its license notice removed | MIT | Not allowed | Keep the notice | Keeping the notice is the main duty. |
| Publish a voice recording made with a speech program | GPL | Allowed | No condition stands in the way | The license covers the program and not normally its output. |

**Provenance:** From the license descriptions in this chapter. The sim states that it is a learning aid and not legal advice.

**Rules:** Each case has one verdict and one deciding condition. Conditions not mentioned in a case are met.

**Learner Activity:** 1. Read the plan and the license. 2. Give a verdict. 3. Name the condition. 4. Read what would make a refused plan possible.

**Feedback:** One attempt each. The Why text follows. Score out of 8.

**Starting State:** Case 1 with no verdict. The question on screen is "Is this yours to do?"

**Chapter Anchors:** Four conditions: BY, SA, NC, and ND; a rig is an adaptation.
</details>

!!! mascot-warning "Ask Before You Fall in Love"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Check the license before you spend a week rigging somebody's character. If the answer is no on Monday, you have lost ten minutes. If it is no on Friday, you have lost a week and a very good otter.

## Choosing Your Tools

### Tool Selection Questions

The **tool selection questions** are five questions to ask before a tool becomes part of your workflow:

1. Does an open-source tool reach acceptable quality for *this* character?
2. How much repair time would the paid tool save?
3. Does its license allow use in a free textbook *and* in a promotional video?
4. Can the result be saved, so that the published page does not depend on the service?
5. Can the step be repeated next year if the price, model, or company changes?

Question 4 is the one that protects readers. If a page calls a paid service each time a student presses Play, the clip dies with the subscription. Make the sound once, save the file, and the page is safe. Question 5 protects *you*. Tools do get retired, as you saw with speech models in [Chapter 13](../13-a-voice-for-each-mascot/index.md). Write down the version and the date for each choice.

## Building It Again

### Git Version Control

**Git** is a tool that records the history of a folder. Each saved step, called a **commit**, stores what changed, when, by whom, and a message saying why. You can compare any two versions or bring an old one back.

Git works best on text. A script, a manifest, and an SVG file are all text, so Git can show you the exact line that changed. This is one more advantage of vector art: you can see that somebody moved the elbow.

**Worked example.** Slate's wave looks wrong today and was fine last week. These commands list the recent changes to the rig, and then show what the last one did:

```bash
git log --oneline -5 -- mascots/slate/rig.svg
git diff HEAD~1 -- mascots/slate/rig.svg
```

The difference shows `rotate(20 142 188)` changed to `rotate(20 142 88)`. Someone lost a 1, and the arm's pivot jumped 100 units up the drawing. A good commit message explains the reason: "Lower Slate's elbow pivot so the sleeve covers the joint" beats "changes," "more changes," and the timeless "final fix 2."

### Build Scripts

A **build script** is a program that turns source files into finished files with one command. The **source** is what people edit: scripts, rigs, and settings. The **output** is what the machine makes: audio, times, and clips. Never repair the output by hand, because the next build will erase your repair without a word.

**Worked example.** By hand, one clip takes six commands: make the voice, trim it, convert it, align it, write the clip file, and check its size. For 40 clips, that is 240 chances to forget one. A build script runs the same steps in the same order, stops at the first error, and says which clip failed.

A good build script has five habits:

- It runs from a clean copy of the project, with nothing left over from last time
- It checks the inputs before starting slow work
- It stops loudly when something fails
- It does not repeat work that is already done
- It records the versions of the tools and models it used

The next three sections supply the pieces.

### Batch Manifests

A **batch manifest** is a list of everything to build. It keeps the *what* in a simple file that writers can edit, apart from the *how* in the script:

```json
{
  "defaults": { "voice": "am_puck", "speed": 1.0, "model": "kokoro-82m-v1.0" },
  "clips": [
    {
      "id": "ch07-pivot-tip",
      "mascot": "slate",
      "caption": "Move the pivot to the shoulder.",
      "gestures": [{ "word": "pivot", "do": "point" }]
    },
    {
      "id": "ch13-names-tip",
      "mascot": "slate",
      "caption": "Ask Nguyen how to say it.",
      "spoken": "Ask win how to say it.",
      "gestures": []
    }
  ]
}
```

**Worked example.** `defaults` apply to every clip, so changing the speed there changes it everywhere. The second clip has both `caption`, for the reader, and `spoken`, for the voice. The spoken form is a respelling, as in Chapter 12, chosen after asking the person how they say their own name. Any clip without `spoken` uses its `caption`.

Each `id` becomes a file name and part of a web address, so use lowercase letters, digits, and hyphens. Never reuse an old one for a different clip.

### Text Hashing

**Text hashing** turns any text into a short, fixed-length fingerprint called a **hash**. The same input always gives the same hash. The smallest change gives a completely different one:

| Input | Start of its SHA-256 hash |
|---|---|
| `Move the pivot.` | `4f1fb5a846bf` |
| `Move the pivot!` | `8d38b9460563` |

**SHA-256** is a widely used hashing method. Two different inputs giving the same result is so unlikely that you can ignore the possibility.

We use the hash as a name for saved work. Include *everything* that affects the sound, and nothing that does not. This function gathers four settings, writes them in a fixed order, and keeps the first 20 characters of the hash:

```python
import hashlib, json

def voice_key(clip):
    parts = {
        "spoken": clip.get("spoken", clip.get("caption")),
        "voice": clip["voice"],
        "speed": clip["speed"],
        "model": clip["model"],
    }
    raw = json.dumps(parts, sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()[:20]
```

**Worked example.** For "Move the pivot to the shoulder." with the default settings, the key is `c2b83f51d3eacfa47a3a`. Change *shoulder* to *elbow*, and it becomes `c648978dbe1bf2004cae`. Change only the speed to 0.95, and it becomes `2356152f41c237d6288d`. But if you change a gesture, the key stays the same, which is right, because the voice does not care what the hands are doing.

### Regenerate Changed Clips

To **regenerate changed clips** and skip the rest, look for a saved file with the right key. If it exists, the voice has already been made. This function takes the clip, the folder of saved voices, and a function that makes a new one:

```python
def voice_for(clip, cache, make_voice):
    path = cache / f"{voice_key(clip)}.wav"
    if path.exists():
        return path, "reused"
    draft = path.with_suffix(".part.wav")
    make_voice(clip, draft)
    draft.replace(path)
    return path, "made"
```

The new sound is written under a temporary name and renamed when complete. If the computer stops halfway, no broken file is left behind pretending to be finished. Do the same for later steps: the times depend on the audio and the aligner's version, and the clip file depends on the times and the gestures.

Fixing one word in a book of 40 clips then makes one voice and reuses 39. At a minute per clip, forty minutes become one.

!!! mascot-thinking "Name It by What It Is"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Most files are named by what we *call* them, and names can lie: `final.wav` is rarely final. A hash names a file by what is *in* it. If the recipe is the same, so is the name, and "Do I need to do this again?" becomes a question that the computer can answer.

#### Diagram: What Has to Be Made Again?

<iframe src="../../sims/what-rebuilds-explorer/main.html" width="100%" height="746px" scrolling="no" title="Interactive MicroSim: What Has to Be Made Again?"></iframe>

[Run What Has to Be Made Again? Fullscreen](../../sims/what-rebuilds-explorer/main.html){ .md-button }

<details markdown="1">
<summary>What Has to Be Made Again?</summary>
Type: microsim
**sim-id:** what-rebuilds-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>

**Learning Objective:** The learner will examine a build's dependencies to determine which outputs must be made again after each of seven changes.

**Prerequisites:** build script, manifest, hash, voice key, times, clip file (defined above).

**Evidence of Mastery:** For each change the learner marks the outputs to rebuild. Correct when all four marks match. Mastery is 6 of 7.

**Misconceptions:** (1) Any change means rebuilding everything. (2) Changing a gesture needs a new voice.

**Instructional Rationale:** Tracing a change through a chain of dependencies is how a build decides what to do.

**Content:** Outputs: Voice, Times, Clip file, Rig file. Voice depends on spoken text, voice, speed, and model. Times depend on the voice file and the aligner version. Clip file depends on caption text, times, and gestures. Rig file depends on the rig drawing.

| Change | Rebuild | Why (feedback) |
|---|---|---|
| A word in the caption changes, with no separate spoken form | Voice, Times, Clip file | The new words travel down the whole chain. |
| "pivot" should trigger a wave and not a point | Clip file | The voice does not know about hands. |
| The speed changes to 0.95 | Voice, Times, Clip file | Every sound moves. |
| The aligner is updated | Times, Clip file | The sound is the same, but it is measured again. |
| A caption's spelling is corrected, and the spoken form is unchanged | Clip file | Only what readers see has changed. |
| Slate's sleeve is recolored | Rig file | The rig is separate from every clip. |
| Nothing changes, and the build runs again | none | Every key matches, so everything is reused. |

**Provenance:** From the dependency rules in this chapter.

**Rules:** An output is rebuilt when any of its inputs changes, and changes pass down the chain. New times are assumed to differ from the old ones.

**Learner Activity:** 1. Read the change. 2. Mark the outputs. 3. Run the build and watch keys change. 4. Compare.

**Feedback:** One attempt per change. The Why text follows. Score out of 7.

**Starting State:** A finished build with all keys matching. The question on screen is "What must be made again?"

**Chapter Anchors:** A gesture change leaves the voice key the same; a speed change gives a new one.
</details>

### Large Files Outside Git

**Large files outside Git** keep a project quick to download. Git remembers every version of every file, so a 15 MB video that you replace ten times adds about 150 MB to everybody's copy, permanently. Deleting it later does not shrink the history.

Keep the recipe in Git, and store videos, raw recordings, and the voice cache elsewhere. List them in a file called `.gitignore`:

```text
build/
cache/
*.mp4
*.wav
```

Small finished clips that the site needs may stay in Git, because the page cannot work without them. Back up the big files somewhere else, too. "It can be rebuilt" is only true while the model that made it still exists.

## Working with Agents

### Coding Agents

A **coding agent** is an AI assistant that can read your files, edit them, and run commands, and that works through a task in steps. It is good at work with a clear target and a way to check the result. That describes much of this course: writing a rig from a drawing, cleaning SVG, adding tests, and fixing a build.

**Worked example.** Compare two requests:

- *Weak:* "Make Slate wave better."
- *Strong:* "In `mascots/slate/rig.svg`, the forearm separates from the sleeve when `arm-right` rotates past 30 degrees. Move the elbow pivot so that they overlap from −20 to 60 degrees. Do not change any IDs or colors. Render frames at −20, 0, 30, and 60 so that I can check them."

The strong request names the file, the fault, the limits, and the evidence. An agent cannot tell by itself whether Slate has *charm*. It can also be confidently mistaken, so read its changes before you keep them. Work on a committed version, so that anything can be undone.

Be careful with access. Do not put passwords or student data where an agent can read them. Give it only the permissions that the task needs, and remember that text it reads on a web page may contain instructions that you did not write.

### Agent Skills

An **agent skill** is a written set of instructions that teaches an agent how *your* project does a job. It is usually a folder with a file called `SKILL.md`, along with any scripts it needs. The description at the top tells the agent when to use it:

```markdown
---
name: make-mascot-clip
description: Adds one talking-mascot clip to a chapter. Use when someone asks for a new clip.
---

1. Ask what job the clip does. If a still picture would do, say so and stop.
2. Write the script: at most 25 words, one idea, no text copied from the page.
3. Show the script and wait for approval.
4. Add the clip to `clips/manifest.json`. Never edit files in `build/`.
5. Run `python3 build_clips.py --only <id>`, and fix any error it reports.
6. Show the size, the captions, and a contact sheet. Wait for approval before committing.
```

Write down the things you are tired of explaining. Every time the agent makes the same mistake twice, add a line.

### Human Review Points

**Human review points** are places where work stops until a person approves it. Put them where a mistake is expensive or a machine has no judgment:

| Stop here | A person asks |
|---|---|
| After the script | Is it true, kind, and worth a clip? |
| After the master drawing | Is this the character, and do we have the rights? |
| After the voice | Are names right, and does it suit the character? |
| After the first full clip | Does it look alive and in sync? |
| Before publishing | Would I be happy if a class saw this? |

Put the review *before* the costly step. Approving a script takes a minute. Discovering the wrong word after making the video takes an afternoon.

!!! mascot-tip "Automate the Boring, Guard the Important"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Let machines measure, convert, name, and repeat. Keep people for truth, taste, and kindness. If you notice that you are clicking "approve" without looking, then the checkpoint is in the wrong place.

## Keeping the Cast Together

### Mascot Source Package

A **mascot source package** is one folder with everything needed to use, repair, or rebuild a character:

```text
mascots/slate/
  README.md          who Slate is, personality, words Slate would never say
  LICENSE-ART.txt    license and credit line
  poses/             the seven original pictures
  master.svg         the master drawing
  rig.svg  rig.json  the parts, pivots, and limits
  mouths/            the mouth shapes
  voice.json         voice, speed, model, version, date
  pronounce.json     respellings
  reference/         prompt, tool, and date for the reference clip
```

The test is simple. Give the folder to someone who has never met the character. If they can make a new clip without asking you anything, it is complete.

### Multi-Mascot Clip Library

A **multi-mascot clip library** lets one player, one build, and one manifest serve a whole cast. Each entry names its `mascot`, and the build finds that character's voice and rig. This works because every rig uses the same part names and the same mouth shape names. Shared names are a promise: any clip can be performed by any member of the cast.

Keep a page that lists every clip with its mascot, its text, its length, its size, and the page that uses it. It will show you clips that nobody uses, and the three different ways that Slate has said "welcome."

### Complete Mascot Workflow

The **complete mascot workflow** has twelve steps, and you have now done every one:

| | Step | Learned in | Repeat for |
|---|---|---|---|
| 1 | Prepare poses and choose the master | [Chapter 5](../05-character-art-with-ai/index.md) | Each mascot |
| 2 | Generate a reference clip (optional) | [Chapter 5](../05-character-art-with-ai/index.md) | Each mascot |
| 3 | Separate the parts | [Chapter 5](../05-character-art-with-ai/index.md) | Each mascot |
| 4 | Vectorize the parts | [Chapter 6](../06-tracing-pictures-to-paths/index.md) | Each mascot |
| 5 | Rig the parts | [Chapter 7](../07-rigging-a-character/index.md) | Each mascot |
| 6 | Draw mouths and gestures | [Chapters 9](../09-eyes-hands-body-language/index.md) and [15](../15-lip-syncing/index.md) | Each mascot |
| 7 | Write the script | [Chapter 10](../10-sounds-of-speech/index.md) | Each clip |
| 8 | Synthesize the voice | [Chapters 12](../12-generating-speech-with-ai/index.md) and [13](../13-a-voice-for-each-mascot/index.md) | Each clip |
| 9 | Align the sounds | [Chapter 14](../14-timing-speech-and-gestures/index.md) | Each clip |
| 10 | Animate from the times | [Chapters 8](../08-browser-animation-javascript/index.md) and [15](../15-lip-syncing/index.md) | Each clip, automatically |
| 11 | Embed it, or render it | [Chapters 16](../16-building-the-clip-player/index.md) to [18](../18-rendering-promotional-videos/index.md) | Each clip |
| 12 | Check quality and learning | [Chapter 19](../19-testing-quality-and-learning/index.md) | Each clip |

Look at the last column. Six steps are done once per character, and the other six are mostly automatic. The first clip may take you a week. The tenth may take you ten minutes, and most of those are spent choosing the words.

#### Diagram: The Whole Show, in Order

<iframe src="../../sims/mascot-workflow-order/main.html" width="100%" height="880px" scrolling="no" title="Interactive MicroSim: The Whole Show, in Order"></iframe>

[Run The Whole Show, in Order Fullscreen](../../sims/mascot-workflow-order/main.html){ .md-button }

<details markdown="1">
<summary>The Whole Show, in Order</summary>
Type: microsim
**sim-id:** mascot-workflow-order<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** organize<br/>

**Learning Objective:** The learner will organize twelve workflow steps into a valid order and separate the once-per-mascot steps from the once-per-clip steps.

**Prerequisites:** the twelve workflow steps (defined in this chapter and Chapters 5 to 19).

**Evidence of Mastery:** Correct when no step comes before one that it needs, and all twelve are in the right group. Mastery is a valid order with at least 11 of 12 grouped correctly.

**Misconceptions:** (1) Everything must be repeated for each clip. (2) The mouths can be drawn before the master drawing is chosen.

**Instructional Rationale:** Organizing steps by what they depend on shows the structure of the workflow and not just its list.

**Content:** 

| Step | Needs | Group | Why (feedback) |
|---|---|---|---|
| Prepare poses and choose the master | nothing | Mascot | Everything is drawn from it. |
| Generate a reference clip | Prepare poses and choose the master | Mascot | The clip starts from the master drawing. |
| Separate the parts | Prepare poses and choose the master | Mascot | You cut up the drawing that you chose. |
| Vectorize the parts | Separate the parts | Mascot | Each part becomes a named shape. |
| Rig the parts | Vectorize the parts | Mascot | Pivots need parts to turn. |
| Draw mouths and gestures | Generate a reference clip; Vectorize the parts | Mascot | They are traced to match the reference and the art. |
| Write the script | nothing | Clip | Words come before sound. |
| Synthesize the voice | Write the script | Clip | The model needs something to say. |
| Align the sounds | Synthesize the voice | Clip | You can only measure sound that exists. |
| Animate from the times | Align the sounds; Rig the parts; Draw mouths and gestures | Clip | It joins the character with the timing. |
| Embed it, or render it | Animate from the times | Clip | It delivers a finished performance. |
| Check quality and learning | Embed it, or render it | Clip | You check what readers will really see. |

**Provenance:** From "The Workflow at a Glance" in docs/course-description.md and the table in this chapter. In this sim, the optional reference clip is used.

**Rules:** An order is valid when every step comes after all of its needs. Several orders are valid. Starting order is shuffled with seed 20.

**Learner Activity:** 1. Arrange the steps. 2. Check, and see any broken dependency drawn as a line. 3. Repair the order. 4. Sort the steps into the two groups. 5. Run the show.

**Feedback:** Unlimited attempts at the order; each broken dependency shows its Why text. One attempt at the groups.

**Starting State:** Twelve shuffled cards. The question on screen is "What has to happen first?"

**Chapter Anchors:** Twelve steps; six per mascot and six per clip.
</details>

## The Capstone

### Talking Mascot Capstone

The **talking mascot capstone** is your own production. Choose a character that you have the right to use, and a real page that needs it. You will produce five things:

1. **A character** with a moving mouth, blinking eyes, and at least four gestures
2. **Three textbook clips**, a welcome, a tip, and a warning, each 10 seconds or shorter, with captions, controls, and a sentence or two on why the clip needs animation
3. **One promotional video**, 30 seconds long, in portrait and landscape
4. **A repeatable build** that recreates everything from the source files
5. **A short report** with your tool choices, licenses, file sizes, accessibility check, and comments from at least three viewers

The character must be under 200 KB compressed, and each clip must add less than 50 KB. The published page may not call any paid or live service, and nothing may move or make a sound until the reader asks.

Start small. Get *one* clip working from end to end with an ugly placeholder character: a circle with a mouth will do. Then improve each part. A beautiful rig with no voice is a drawing. A talking circle is already a mascot.

Would you like a different challenge? Build one player for three mascots, make one clip in two languages, or run the small classroom study from Chapter 19.

#### Diagram: Ready for Opening Night?

<iframe src="../../sims/capstone-readiness-review/main.html" width="100%" height="582px" scrolling="no" title="Interactive MicroSim: Ready for Opening Night?"></iframe>

[Run Ready for Opening Night? Fullscreen](../../sims/capstone-readiness-review/main.html){ .md-button }

<details markdown="1">
<summary>Ready for Opening Night?</summary>
Type: microsim
**sim-id:** capstone-readiness-review<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>

**Learning Objective:** The learner will assess a sample capstone against nine requirements and decide which must be fixed before release.

**Prerequisites:** capstone requirements, file size budget, opt-in rule, captions, attribution, repeatable build (defined above and in Chapters 16 to 19).

**Evidence of Mastery:** The learner marks each finding Meets or Must fix. Mastery is 8 of 9.

**Misconceptions:** (1) A small miss on the budget does not matter. (2) Working today means repeatable.

**Instructional Rationale:** Assessing someone else's work against written requirements prepares learners to assess their own.

**Content:** 

| Finding in the sample project | Verdict | Why (feedback) |
|---|---|---|
| The character is 154 KB compressed | Meets | The limit is under 200 KB. |
| The warning clip adds 62 KB | Must fix | The limit is under 50 KB. |
| The tip clip lasts 9 seconds | Meets | The limit is 10 seconds. |
| The welcome clip plays when the page opens for a new reader | Must fix | Nothing plays until the reader asks. |
| There are five gestures | Meets | At least four are required. |
| The voice is created by an online service each time Play is pressed | Must fix | A published page may not call a live service. |
| The credits page names the artist, source, license, and changes | Meets | The attribution is complete. |
| One clip was repaired by hand in the output folder | Must fix | The next build will erase the repair. |
| Two viewers gave feedback | Must fix | At least three are required. |

**Provenance:** The requirements are from this chapter and docs/course-description.md. The sample project is illustrative.

**Rules:** Sizes meet the requirement when < 200 KB for the character and < 50 KB for each clip. Duration meets it when <= 10 s. Gestures >= 4. Viewers >= 3.

**Learner Activity:** 1. Inspect each finding. 2. Give a verdict. 3. Check. 4. Apply the fixes and watch the show open.

**Feedback:** One attempt each. The Why text follows. Score out of 9.

**Starting State:** A project with nine findings and a closed curtain. The question on screen is "Can we open tonight?"

**Chapter Anchors:** Under 200 KB, under 50 KB, 10 seconds, four gestures, and three viewers.
</details>

!!! mascot-encourage "The First One Will Wobble"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Your first mascot will have an odd elbow, or a mouth that lags, or a voice you change your mind about. Good. Finish it anyway, show it to three people, and make the second one. Every character you admire has an embarrassing first draft in a drawer.

## Before You Go

### Take Two: Try It Yourself

1. Write a manifest with three clips. Build twice, and check that the second build makes nothing new.
2. Write full TASL credits for every picture, voice, and piece of music in your project.
3. Hand your mascot package to a friend, and stay silent while they make a clip with it.

## Summary

- Read the license first. A rig is an adaptation, and credit has four parts.
- Give code a software license, and give art a creative one.
- Choose tools that let you save the result and repeat the step next year.
- Keep the source in Git, and let a script make everything else.
- Name saved work by a hash of its recipe, and rebuild only what changed.
- Let agents do the steps, and let people judge the truth, the taste, and the rights.
- Start with one ugly clip that works from end to end.

!!! mascot-celebration "Curtain Up!"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You began with a picture that sat still, and you finish with a character that can speak, gesture, wait politely, and be rebuilt with one command. Slate's part in this show is over, and your mascot's is about to begin. Go and snap that clapper: *action!*

[See Annotated References](./references.md)
