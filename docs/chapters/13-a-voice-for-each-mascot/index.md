---
title: "Giving Each Mascot Its Own Voice"
description: "Shows how to design an original voice from a mascot's description and reuse it for every clip, while respecting consent, licensing, and disclosure."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 13:02:22"
version: 1.11
---

# Giving Each Mascot Its Own Voice

## Summary

This chapter shows how to design an original voice from a mascot's description and reuse it for every clip, while respecting consent, licensing, and disclosure. It describes a workflow in which a commercial tool such as Seedance is used once to create a reference voice, and Chatterbox Turbo then speaks new scripts in that voice. After this chapter, students will be able to create a voice that fits a character and explain why consent and disclosure matter.

## Concepts Covered

This chapter covers the following 15 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Voice and Character Matching | 8 |
| Voice Description | 7 |
| Reference Voice Sample | 25 |
| Voice Cloning | 20 |
| Voice Cloning Consent | 8 |
| Original Voice Design | 2 |
| Seedance Voice Creation | 1 |
| Audio Watermarks | 6 |
| Synthetic Voice Disclosure | 5 |
| Chatterbox Turbo Model | 9 |
| Vocal Sound Tags | 1 |
| Multiple Voice Takes | 5 |
| AI Model Licenses | 3 |
| AI Service Terms | 2 |
| Voice Model Selection | 2 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 5: Creating Character Art with AI](../05-character-art-with-ai/index.md)
- [Chapter 8: Browser Animation with JavaScript](../08-browser-animation-javascript/index.md)
- [Chapter 11: Digital Audio Basics](../11-digital-audio-basics/index.md)
- [Chapter 12: Generating Speech with AI](../12-generating-speech-with-ai/index.md)

---

!!! mascot-welcome "One of a Kind"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    A borrowed voice is fine for a rehearsal. In this chapter your mascot gets a voice of its own, made from a description, kept in one small file, and used for every line it will ever say. We will also settle who gets a say in that. Sound and picture, together!

[Chapter 12](../12-generating-speech-with-ai/index.md) used preset voices. This chapter makes an original one. The method has four steps: describe the voice, create one sample, clone the sample, and choose good takes. Between the steps are questions of permission and honesty that matter as much as the sound.

## Deciding How Your Mascot Sounds

### Voice and Character Matching

**Voice and character matching** means choosing a voice that fits what the reader sees. A tiny frog with a movie-trailer rumble is funny once. After that, the reader's attention goes to the mismatch and not to the lesson.

Judge the match on five qualities:

| Quality | Question to ask | Slate |
|---|---|---|
| Pitch | High, medium, or low? | Medium |
| Pace | Quick or unhurried? | Steady |
| Energy | Calm or lively? | Bright |
| Texture | Crisp, soft, or gravelly? | Crisp consonants |
| Attitude | How do they feel about the learner? | Patient and warm |

**Worked example.** Slate is "precise, upbeat, and patient." Precise suggests crisp consonants and a steady pace. Upbeat suggests a bright tone. Patient rules out a rushed one. Three words of personality have already eliminated most of a voice catalog. Test a candidate by playing it with the picture hidden and asking someone to describe the speaker, then showing the picture. If they laugh in surprise, keep looking.

Avoid reaching for a stereotype. An accent is not a personality, and "old," "foreign," or "clever" should not be a comic sound effect. Choose clarity first, because many of your listeners are learning in a second language.

### Voice Description

A **voice description** is a short written specification of a voice. It works like the [character reference sheet](../05-character-art-with-ai/index.md) does for art: it lets you ask for the same thing twice, and it tells you when a result is wrong.

Include apparent age, pitch, pace, energy, texture, accent, attitude, and what it should *not* be. Describe an original voice, and never name a real person or somebody else's character.

**Worked example.** This is part of the description used in Slate's own prompt:

> Slate's voice is bright, warm, and medium-pitched, and does not sound clearly male or female. It is friendly and energetic, with crisp consonants and a steady, medium pace. It is an original voice.

| Weak description | Stronger description | Why |
|---|---|---|
| "A fun voice" | "Bright and warm, medium pitch, steady pace" | *Fun* could be anything |
| "Like that famous actor" | "Low and unhurried, with a dry sense of humor" | Describes qualities and copies nobody |
| "Not annoying" | "Relaxed volume, no squeals" | Gives the model something to do |

#### Diagram: Cast the Voice

<iframe src="../../sims/voice-description-builder/main.html" width="100%" height="830px" scrolling="no" title="Interactive MicroSim: Cast the Voice"></iframe>

[Run Cast the Voice Fullscreen](../../sims/voice-description-builder/main.html){ .md-button }

<details markdown="1">
<summary>Cast the Voice</summary>
Type: microsim
**sim-id:** voice-description-builder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Create<br/>
**Bloom Verb:** formulate<br/>

**Learning Objective:** The learner will formulate a voice description for a given mascot that covers all six required qualities and contains no prohibited reference.

**Prerequisites:** voice description, voice and character matching (defined above).

**Evidence of Mastery:** The learner completes a description for one of three mascots. It passes when all six slots are filled, no slot uses a prohibited choice, and at least four slots match the mascot's traits. Mastery is one passing description for two mascots.

**Misconceptions:** (1) Naming a celebrity is a useful shortcut. (2) A vague adjective is enough. (3) Every mascot should sound excited.

**Instructional Rationale:** Building the description from parts, with a check on each, produces a usable result and not only an opinion about one.

**Content:** Mascots: Slate (a sturdy, middle-sized clapperboard: precise, upbeat, and patient), Mossy (a big, slow tortoise with a weathered shell, thoughtful, who loves evidence), Zip (a tiny, quick hummingbird who is never still and asks short, clear questions).

| Slot | Choices | Fits Slate | Fits Mossy | Fits Zip |
|---|---|---|---|---|
| Pitch | low, medium, high | medium | low | high |
| Pace | unhurried, steady, quick | steady | unhurried | quick |
| Energy | calm, bright, lively | bright | calm | lively |
| Texture | soft, crisp, slightly rough | crisp | slightly rough | crisp |
| Attitude | patient, thoughtful, curious | patient | thoughtful | curious |
| Origin | an original voice; like a famous actor; like a cartoon you know | an original voice | an original voice | an original voice |

"Like a famous actor" and "like a cartoon you know" are prohibited: they ask for somebody else's voice.

**Provenance:** Mossy and Zip are invented for this sim. Slate's row follows the table in "Voice and Character Matching".

**Rules:** Each fitting choice scores 1. Pass when six slots are filled, Origin is "an original voice", and the score is >= 4.

**Learner Activity:** 1. Choose a mascot. 2. Fill the slots. 3. Read the assembled sentence. 4. Submit. 5. Revise.

**Feedback:** Unlimited attempts. Each slot that does not fit names the trait it conflicts with. A prohibited choice explains consent.

**Starting State:** Slate with six empty slots. The question on screen is "What should this character sound like?"

**Chapter Anchors:** Slate is medium, steady, bright, crisp, and patient.
</details>

### Reference Voice Sample

A **reference voice sample** is a short, clean recording that shows a model what voice to use. It becomes the master copy of your mascot's voice, just as the [master drawing](../05-character-art-with-ai/index.md) is the master copy of its looks. Everything that is wrong with it will be copied too.

A good sample is:

- **Long enough.** Chatterbox Turbo needs more than 5 seconds, and about 10 is recommended.
- **One voice**, with no music, effects, or second speaker.
- **Clean**, with a quiet background and no clipping.
- **In the right mood.** A bored sample gives you a bored mascot in every chapter.
- **Varied**, with many different sounds and a natural rise and fall.

**Worked example: cut a sample from a clip.** Slate's reference clip is a 10-second video. This command drops the picture (`-vn`), makes the sound mono at 24 kHz, and keeps the section from 0.2 to 9.8 seconds:

```bash
ffmpeg -i slate-reference.mp4 -vn -ss 0.2 -to 9.8 -ac 1 -ar 24000 slate-voice.wav
```

Now inspect it with the checks from [Chapter 11](../11-digital-audio-basics/index.md). Suppose the silent gaps measure −58 dBFS and the speech averages −20. The signal-to-noise ratio is 38 dB, which is clean. If a chair creaks at 6 seconds, use a different section and do not hope the model will ignore it. It may decide that the creak is part of the character.

#### Diagram: Would You Clone This?

<iframe src="../../sims/reference-sample-inspector/main.html" width="100%" height="656px" scrolling="no" title="Interactive MicroSim: Would You Clone This?"></iframe>

[Run Would You Clone This? Fullscreen](../../sims/reference-sample-inspector/main.html){ .md-button }

<details markdown="1">
<summary>Would You Clone This?</summary>
Type: microsim
**sim-id:** reference-sample-inspector<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>

**Learning Objective:** The learner will judge whether each of six recordings is fit to be a reference voice sample and name the disqualifying fault.

**Prerequisites:** reference voice sample, signal-to-noise ratio, clipping (defined above and in Chapter 11).

**Evidence of Mastery:** The learner accepts a sample or rejects it with one fault. Correct when it matches the table. Mastery is 5 of 6.

**Misconceptions:** (1) Longer is always better. (2) A model ignores music behind a voice. (3) Mood can be added later.

**Instructional Rationale:** Applying a fixed set of criteria to complete cases is the judgment made before cloning.

**Content:** Faults offered: Too short, Not one clean voice, Noisy background, Clipped, Wrong mood, None.

| Sample | Length (s) | Ratio (dB) | Notes shown | Answer | Why (feedback) |
|---|---|---|---|---|---|
| A | 9.6 | 38 | One voice, cheerful, varied | None | It meets every requirement. |
| B | 3.0 | 40 | One voice, cheerful | Too short | More than 5 seconds is needed; about 10 is better. |
| C | 10.2 | 36 | Soft music under the voice, silent in the pauses | Not one clean voice | The model may copy the music too. |
| D | 10.0 | 14 | A fan is running | Noisy background | The fan becomes part of the voice. |
| E | 9.8 | 37 | Flat tops on loud words | Clipped | The damage cannot be undone. |
| F | 11.0 | 39 | One voice, reading a list in a bored tone | Wrong mood | Every new line may sound bored. |

**Provenance:** Illustrative recordings, labeled as such. Requirements are from "Reference Voice Sample".

**Rules:** Too short when length <= 5. Noisy when ratio < 20. Each rejected sample has exactly one fault.

**Learner Activity:** 1. Read the facts and view the waveform. 2. Accept, or reject with a fault. 3. See the reason.

**Feedback:** One attempt each, fixed order. Score out of 6.

**Starting State:** Sample A, no decision. The question on screen is "Would you want to hear this voice for a whole book?"

**Chapter Anchors:** More than 5 seconds needed; about 10 recommended; the worked example measures 38 dB.
</details>

## Copying a Voice, With Permission

### Voice Cloning

**Voice cloning** makes a speech model talk in the voice of a given sample. Current models can do it from a few seconds of audio with no retraining, which is called **zero-shot** cloning. The model condenses the sample into a list of numbers describing the voice, often called a **speaker embedding**, and uses that list to color everything it says.

| | Preset voice | Cloned voice |
|---|---|---|
| Choose from | A fixed list | Any sample you have the right to use |
| Unique to your mascot | No | Yes, if the sample is original |
| Needs consent | Covered by the model's license | **Yes, for any real person** |
| Consistency | Very high | High, with some variation between takes |

**Worked example.** Your sample says, "Hi, I'm Slate! When I clap, sound and picture move together." You ask for "The pivot is at the shoulder." Slate never recorded the word *pivot*. The model has learned the sound of the voice from the sample and the way to say *pivot* from its general training, and it combines them. The result copies pitch, texture, and accent well. It copies personality only as far as the sample shows it.

### Voice Cloning Consent

**Voice cloning consent** is clear permission from the person whose voice it is, for the use you have in mind. A voice identifies someone. Copying it without permission can deceive others, harm the speaker, and break the law in many places. This book's rule is simple: **if a real person's voice is in the sample, get their written permission first. If you cannot ask, do not clone it.**

Good consent answers these questions:

1. **What** will the voice say, and in which projects?
2. **Where** will it appear, and for how long?
3. **May** it be used for new lines the person has not seen?
4. **How** can they withdraw, and what happens to existing clips then?
5. **Are** they paid or credited?

**Worked example.** A colleague offers to voice your beaver. "Sure, use my voice" covers a recording. It does not clearly cover a model that can say anything in their voice for ten years. Write one page that names the book, limits the use to mascot lines, promises to send them each script before it is published, and explains how to stop. They sign it, and you keep it beside the sample.

A child cannot give this permission alone, and a parent or guardian must be involved. For students, the better answer is usually not to do it. Public recordings are not free to clone either: being able to download a voice is not permission to use it.

!!! mascot-warning ""It's Only for a Fun Cartoon""
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    The harm of a cloned voice does not depend on how cute the mouth is. If a real person's voice is recognizable, they need to have agreed. When in doubt, design an original voice instead. It is usually less paperwork than an apology.

### Original Voice Design

**Original voice design** creates a new voice from a description, so that no real person is being copied. Some speech services offer it as a feature. You can also get one from an image-to-video model that invents a voice for your character. Save the description, the settings, and the date. They show how the voice was made, if anyone ever asks.

### Seedance Voice Creation

[Seedance](https://seed.bytedance.com/en/seedance2_5) is a commercial image-to-video model from ByteDance. Given a drawing and a prompt, it makes a short clip of the character speaking, with sound. You met this clip in [Chapter 5](../05-character-art-with-ai/index.md) as a source of mouth shapes. Its soundtrack is also an original voice, invented to suit the drawing.

Yaniv Ben-Ami made one 10-second clip each for Bounce and Bailey, kept the first result both times, and used a short piece of the sound as the reference sample. On December 23, 2026, a 10-second clip cost about $2.21 at 480p or $4.73 at 720p through fal.ai. Check the price before you run it, and check that the terms allow you to reuse the voice.

!!! mascot-tip "One Clip, Three Paychecks"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Ask for "no music" and "speaks the whole time" in the reference prompt. You get a clean voice sample, more mouth shapes, and more gestures from the same few dollars. I also work for exposure, but only the photographic kind.

#### Diagram: The Permission Desk

<iframe src="../../sims/consent-checkpoint/main.html" width="100%" height="679px" scrolling="no" title="Interactive MicroSim: The Permission Desk"></iframe>

[Run The Permission Desk Fullscreen](../../sims/consent-checkpoint/main.html){ .md-button }

<details markdown="1">
<summary>The Permission Desk</summary>
Type: microsim
**sim-id:** consent-checkpoint<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** justify<br/>

**Learning Objective:** The learner will justify a go, ask first, or stop decision for eight planned uses of a voice.

**Prerequisites:** voice cloning consent, original voice design, preset voice (defined above).

**Evidence of Mastery:** The learner chooses a decision and then a reason. Correct when both match. Mastery is 7 of 8.

**Misconceptions:** (1) Public recordings may be cloned. (2) Verbal permission for one recording covers everything. (3) A good purpose replaces consent.

**Instructional Rationale:** Requiring a reason with each decision makes the learner defend it, which is the Evaluate task.

**Content:** Reasons offered: No real person is copied, The license or agreement covers it, Permission is missing or unclear, It would deceive or harm.

| Planned use | Decision | Reason | Feedback |
|---|---|---|---|
| A preset voice under a license that allows publishing | Go | The license or agreement covers it | Keep a copy of the license. |
| A voice designed from a written description | Go | No real person is copied | Save the description and the date. |
| A colleague said "sure" in the hallway | Ask first | Permission is missing or unclear | Get it in writing, with the uses named. |
| A clip of a well-known actor from a video site | Stop | Permission is missing or unclear | Downloading is not permission. |
| A teacher's signed agreement for this book's mascot lines | Go | The license or agreement covers it | Stay within the uses it names. |
| The same teacher's voice in a new advertisement | Ask first | Permission is missing or unclear | The agreement covered the book only. |
| Making the principal's voice announce a fake holiday | Stop | It would deceive or harm | Tricking people is wrong even as a joke, and permission would not repair it. |
| A student volunteers their voice for the class mascot | Ask first | Permission is missing or unclear | A child needs a guardian's permission, and an original voice is simpler. |

**Provenance:** Scenarios written for this sim. General guidance, not legal advice, and the sim says so.

**Rules:** One best decision and one best reason for each. If two reasons seem to fit, the learner chooses the one that permission could not repair.

**Learner Activity:** 1. Read the plan. 2. Decide. 3. Give the reason. 4. Compare.

**Feedback:** One attempt each. Feedback follows. Score out of 8.

**Starting State:** The first plan. The question on screen is "Go, ask first, or stop?"

**Chapter Anchors:** Written permission is required for any real person's voice.
</details>

## Being Honest About It

### Audio Watermarks

An **audio watermark** is a signal hidden in a recording that software can detect and people cannot hear. It marks sound as made by a particular system. Chatterbox adds one called **PerTh** to everything it generates.

A watermark helps someone who already suspects a file and has the right detector. It does nothing for a listener, who hears only a voice. It may also be weakened by heavy processing. So a watermark supports disclosure, and it does not replace it.

**Worked example.** You generate a line, trim it, set its loudness, and export Opus. The mark is designed to survive ordinary editing like this. You do not need to protect it, and you should not try to remove it. If a user of your book asks whether a clip is synthetic, answer in words. Nobody should need a detector to find that out.

### Synthetic Voice Disclosure

**Synthetic voice disclosure** means telling your audience that a voice was made by AI. Readers deserve to know, especially students who are learning to judge what they see and hear. Rules on this are appearing in several countries and on several video platforms, so check what applies where you publish.

Put it where people will find it:

- On the book's *About* page: how the voices were made, and with which tools
- In the description of any promotional video, using the platform's AI label if it has one
- Near the first clip, in a few plain words

**Worked example.** "Slate's voice is computer-generated. It was designed for this book and does not copy a real person." That is two sentences and under 20 words. It does not apologize or distract. For a voice cloned with permission, write "Bailey's voice is computer-generated from recordings of Sam Rivera, used with permission," if Sam has agreed to be named.

!!! mascot-neutral "Yes, I Am Synthetic Too"
    ![Slate standing calmly](../../img/mascot/neutral.png){ class="mascot-admonition-img" }
    I am a drawing of a wooden board, so most readers suspect something already. The disclosure is still worth making, because a pleasant voice is easy to trust, and trust should rest on facts.

## Making New Lines

### Chatterbox Turbo Model

[Chatterbox Turbo](https://huggingface.co/ResembleAI/chatterbox-turbo) is an open speech model from Resemble AI with 350 million parameters and an MIT license. Given a line of text and a reference sample, it speaks the line in that voice. Bounce and Bailey use it. It speaks English only.

Install it with `pip install chatterbox-tts` in its own virtual environment. The first run downloads about 4 GB of model files to *your* computer. Your readers never download any of it. In the script, `audio_prompt_path` names the reference sample, and `device` may be `"cpu"` or `"cuda"`:

```python
from chatterbox.tts_turbo import ChatterboxTurboTTS
import torchaudio

model = ChatterboxTurboTTS.from_pretrained(device="cpu")
text = "Is your arm spinning like a propeller? Move the pivot to the shoulder."

for take in range(1, 5):
    wav = model.generate(text, audio_prompt_path="slate-voice.wav")
    torchaudio.save(f"tip-take{take}.wav", wav, model.sr)
```

**Worked example.** The loop runs four times and writes `tip-take1.wav` to `tip-take4.wav`. The takes differ slightly in pace and emphasis, because the model includes controlled randomness. `model.sr` is the model's sample rate, so the file always plays at the right speed. The model reports no word times. For those you need the aligner in [Chapter 14](../14-timing-speech-and-gestures/index.md).

**A dated note.** As checked on December 23, 2026, the [project page](https://github.com/resemble-ai/chatterbox) says that Chatterbox was retired as a research project in August 2026. The code stays public under the MIT license, with no support or updates. You can still use it, and a model on your own disk does not expire. Protect yourself all the same: save the model files, record the package versions that worked, and keep your reference sample. The sample is the valuable part, because the next cloning model can read it too.

### Vocal Sound Tags

**Vocal sound tags** are words in square brackets that ask the model for a noise that is not speech, such as `[laugh]`, `[chuckle]`, or `[cough]`. For example: "The mouth was on the elbow. [chuckle] Take two!" Use them rarely, and listen every time, since the sound varies with the voice. Remove tags from the text you give to an aligner, or it will hunt for the spoken word "chuckle." A laugh also has no phonemes, so the mouth needs its own movement for it.

### Multiple Voice Takes

**Multiple voice takes** are several versions of one line, made so you can choose the best. For a clapperboard this is not a workaround. It is the entire profession.

Listen in this order, and reject a take at the first failure:

1. Every word is present and correct, with nothing added at the end.
2. The pronunciation is right.
3. The stress falls on the important word.
4. The mood fits the pose.
5. It sounds like the same character as the last clip.

**Worked example.**

| Take | Words | Pronunciation | Stress | Mood | Result |
|---|---|---|---|---|---|
| 1 | "propeller" cut short | | | | Reject |
| 2 | OK | OK | On *your* | OK | Reject |
| 3 | OK | OK | On *shoulder* | Warm | **Keep** |
| 4 | OK | OK | On *shoulder* | Flat | Reject |

Save take 3 as the final file, and run every later step on *that file*. If you regenerate the line, the timing changes, and the old mouth data no longer fits. Delete the rejected takes, or move them out of the build folder, before one of them gets published by accident.

!!! mascot-encourage "Four Bad Takes Is a Normal Afternoon"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Hearing your mascot mumble the same line four ways can make you doubt the whole idea. Change the text before you change the tool. A comma, a shorter sentence, or one plainer word often fixes what ten more takes will not.

## Reading the Fine Print

### AI Model Licenses

An **AI model license** states what you may do with a model's files. The *code* and the *trained weights* can have different licenses, and so can individual voices, so check each one. MIT and Apache-2.0 allow commercial use if you keep the notice. Some models with downloadable weights allow only research or non-commercial use. "I could download it" and "I may publish with it" are different sentences.

### AI Service Terms

**AI service terms** are the contract you accept when you use a hosted tool. Look for five things: who owns the output, whether your plan allows commercial use, whether you may clone or reuse the voice elsewhere, whether your uploads may be used for training, and what happens to your rights if you stop paying. Save a dated copy with your project, because terms change and your memory of them will change faster.

### Voice Model Selection

**Voice model selection** comes down to a few questions, asked in order:

1. Is a preset voice good enough? Use **Kokoro**. It is small and gives you word times.
2. Does the mascot need its own voice? Use a cloning model such as **Chatterbox Turbo**, with an original or consented sample.
3. Is the language not English? Check a multilingual model, and test it with a fluent speaker.
4. Is the computer very old? Try **Piper**.
5. Is a paid voice clearly better for this job? Read the terms, then save the files.

#### Diagram: From Description to Dialogue

<iframe src="../../sims/voice-making-order/main.html" width="100%" height="724px" scrolling="no" title="Interactive MicroSim: From Description to Dialogue"></iframe>

[Run From Description to Dialogue Fullscreen](../../sims/voice-making-order/main.html){ .md-button }

<details markdown="1">
<summary>From Description to Dialogue</summary>
Type: workflow
**sim-id:** voice-making-order<br/>
**Library:** Mermaid<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** organize<br/>

**Learning Objective:** The learner will organize the eight steps of making an original mascot voice into an order in which every step has what it needs.

**Prerequisites:** voice description, reference voice sample, cloning, takes, disclosure, alignment (named above).

**Evidence of Mastery:** The learner orders eight shuffled steps. A placement is correct when each step comes after everything it needs. Mastery is a valid order within three checks.

**Misconceptions:** (1) Consent can be sorted out after recording. (2) Alignment can be done before the take is chosen.

**Instructional Rationale:** Arranging steps by what each one needs reveals the structure of the process.

**Content:** 

| # | Step | Needs | Why (feedback) |
|---|---|---|---|
| 1 | Describe the voice | nothing | It guides everything that follows. |
| 2 | Check consent and terms | 1 | Know that you may use the voice before you make it. |
| 3 | Create one reference clip | 2 | The clip follows the description, and you now know that you may use it. |
| 4 | Cut a clean sample | 3 | The sample comes from the clip. |
| 5 | Generate several takes of a line | 4 | Cloning needs the sample. |
| 6 | Choose and save one take | 5 | You need takes to choose from. |
| 7 | Align the saved take | 6 | Times belong to one exact file. |
| 8 | Publish with a disclosure | 7 | The aligned clip is ready. Tell readers that the voice is synthetic. |

**Provenance:** From this chapter; step 7 looks ahead to Chapter 14.

**Rules:** Only the listed order satisfies every need, because each step needs the one before it.

**Learner Activity:** 1. Arrange the steps. 2. Check. 3. Steps placed too early show what they are missing. 4. Repeat. Afterward, selecting a step opens its explanation.

**Feedback:** Three checks. The valid order is then shown with the reasons.

**Starting State:** Eight shuffled steps. The question on screen is "What has to exist first?"

**Chapter Anchors:** One reference clip per mascot; align the saved take, never a new one.
</details>

## Before You Go

### Take Two: Try It Yourself

1. Write a voice description for your mascot in at most 50 words. Check it for real people and stereotypes.
2. Write the disclosure sentence that will go on your book's About page.
3. If you have a sample you may use, generate four takes of one line and score them with the table above.

## Summary

- Match pitch, pace, energy, texture, and attitude to the character, and write the match down.
- One clean sample of about 10 seconds defines the voice for good.
- Clone a real person only with clear written permission. An original voice avoids the question.
- Watermarks help detectors. Disclosure helps people.
- Make several takes, choose one, save it, and use that exact file from then on.
- Save models, versions, terms, and samples. Projects and companies end, and books carry on.

!!! mascot-celebration "That's My Voice!"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    Your mascot now has an original voice, a paper trail, and an honest label. Next we find out exactly when each word is spoken, so the rest of the body can join in.

[See Annotated References](./references.md)
