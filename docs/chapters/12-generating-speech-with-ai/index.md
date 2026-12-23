---
title: "Generating Speech with AI"
description: "Explains how text-to-speech models work, how to write scripts for the ear, and how to generate speech with open-source and commercial tools."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 13:02:22"
version: 1.11
---

# Generating Speech with AI

## Summary

This chapter explains how text-to-speech models work, how to write scripts for the ear, and how to generate speech with open-source and commercial tools. It compares local and hosted models, controls for rate and emotion, and ways to correct pronunciation, using Kokoro and Piper as open-source examples. After this chapter, students will be able to write a short mascot script and turn it into natural-sounding speech.

## Concepts Covered

This chapter covers the following 15 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Python Script Basics | 19 |
| Text-to-Speech | 165 |
| Neural Speech Models | 75 |
| Local and Hosted Models | 24 |
| CPU and GPU Processing | 18 |
| Preset Voices | 10 |
| Speaking Rate | 7 |
| Voice Emotion | 14 |
| Pronunciation Control | 2 |
| Speech Markup Language | 1 |
| Writing for the Ear | 15 |
| Mascot Clip Scripts | 9 |
| Kokoro Speech Model | 8 |
| Piper Speech Engine | 1 |
| Commercial Voice Services | 4 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 2: Learning Research: When Animation Helps](../02-learning-research/index.md)
- [Chapter 10: The Sounds of Speech](../10-sounds-of-speech/index.md)
- [Chapter 11: Digital Audio Basics](../11-digital-audio-basics/index.md)

---

!!! mascot-welcome "Finding My Voice"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Until now I have been a very expressive silent film. In this chapter you will write a line, press Enter, and hear a character say it. By the end you will have a finished mascot script and a recording that sounds like someone meant it. Sound and picture, together!

[Chapter 10](../10-sounds-of-speech/index.md) broke speech into sounds, and [Chapter 11](../11-digital-audio-basics/index.md) turned sound into files. This chapter puts them together in the opposite direction: from words on a page to a voice in a file.

## A Few Lines of Python

### Python Script Basics

Most speech tools are Python programs, so you need just enough **Python** to run one and change its settings. A **Python script** is a text file, ending in `.py`, that the `python` command runs from top to bottom. You already know JavaScript, so most of it will look familiar.

| JavaScript | Python |
|---|---|
| `const name = "Slate";` | `name = "Slate"` |
| `{ }` around a block | A colon, then indentation |
| `` `Hi, ${name}` `` | `f"Hi, {name}"` |
| `for (const x of list) { … }` | `for x in list:` |
| `import { a } from "b"` | `from b import a` |
| `npm install x` | `pip install x` |

Tools often need different versions of the same package. A **virtual environment** keeps each project's packages in its own folder, much as `node_modules` does. These two commands make one and switch it on in macOS or Linux:

```bash
python3 -m venv tts-env
```

```bash
source tts-env/bin/activate
```

**Worked example.** This script loops over a list of lines and prints a file name and a word count for each. `enumerate` supplies a counter, here starting from 1, and `:02d` pads the number to two digits:

```python
lines = ["Welcome to chapter one!", "Watch the hinge."]

for i, text in enumerate(lines, start=1):
    print(f"line-{i:02d}.wav", len(text.split()), "words")
```

It prints `line-01.wav 4 words` and `line-02.wav 3 words`. Replace `print` with a call to a speech model and you have the skeleton of every generator in this book.

## How a Computer Learns to Talk

### Text-to-Speech

**Text-to-speech**, or **TTS**, is software that turns written words into spoken audio. For a mascot it replaces a studio, an actor, and the awkward email asking the actor to come back because one word changed. It is also what makes a book maintainable: fix a sentence, run the script, and the voice is up to date.

Every system does roughly the same jobs in order:

1. **Clean the text.** Turn "30 kbps" into "thirty kilobits per second." This step is called **text normalization**.
2. **Find the sounds.** Convert words to phonemes with a dictionary and [G2P](../10-sounds-of-speech/index.md).
3. **Plan the performance.** Decide how long each sound lasts, and how pitch rises and falls. This is the [prosody](../10-sounds-of-speech/index.md).
4. **Make the sound.** Produce the waveform.

Some modern models merge steps, going almost directly from text to audio. The jobs still have to be done, and knowing them tells you where to look when something goes wrong.

| What you hear | Step at fault | What to try |
|---|---|---|
| "ess-vee-gee" said as "sviggle" | Finding the sounds | Respell it as "S V G" |
| "1080p" read as "one zero eight zero p" | Cleaning the text | Write "ten eighty p" |
| Correct words in a flat, bored tone | Planning the performance | Change punctuation or rewrite the line |
| Buzzing or metallic voice | Making the sound | Try another voice or model |

**Worked example: follow one line through.** The script says "Slate's 1st take: 24 fps!"

| Step | Result |
|---|---|
| Input | Slate's 1st take: 24 fps! |
| Cleaned | Slate's first take: twenty-four frames per second! |
| Sounds (start) | `S L EY1 T S` · `F ER1 S T` · `T EY1 K` … |
| Plan | Pause after *take*; stress on *four* and *second*; rise at the end |
| Audio | About 3 seconds at 24,000 samples per second |

If the abbreviation *fps* is unknown to the cleaner, the model may try to pronounce it, which sounds like a small sneeze. The cure is to write "frames per second" yourself.

**Worked example: why typing beats recording for a book.** A book has 40 clips, and an editor changes a term that appears in 6 of them. With a human recording, someone must book a session and match last year's microphone and mood. With TTS, you edit six lines and regenerate six files. The voice is the same because the model and settings are the same. The cost is that a model does not know what the sentence *means*, so you become its director.

TTS is not a replacement for every human voice. A real teacher reading a poem brings experience that a model imitates only on the surface. Use TTS for short, changeable, repeated lines, and people where the human being is the point.

### Neural Speech Models

A **neural speech model** produces speech with a neural network trained on many hours of recorded talking. Older systems glued together tiny recorded fragments, and you could hear the seams. A neural model has instead learned patterns: how an *s* flows into an *l*, and how a question lifts.

A common design has two parts. An **acoustic model** turns phonemes into a **spectrogram**, a picture of how much energy each frequency has at each moment. A **vocoder** turns that picture into a waveform. Some models do both at once. Many also include a **duration predictor**, which decides how long each phoneme should last. Remember that one, because those durations are lip-sync data for free.

A model's size is given in **parameters**, the numbers it learned in training. Kokoro has about 82 million and Chatterbox Turbo about 350 million. More parameters can mean more expression, and always mean more memory and more waiting.

**Worked example.** Ask a neural model for "Look at the hinge" twice. Some models give the same recording each time. Others include controlled randomness, so one take rushes "look" and the next leans on "hinge." If your model varies, generate several and keep the best. If it does not, change the punctuation or the wording to get a different reading.

Neural models make neural mistakes. They may skip a word, repeat one, or invent a noise at the end of a very short line. They are fluent even when wrong, so listen to every clip in full before it goes in a book.

!!! mascot-thinking "The Model Is an Actor Who Never Read the Scene"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    It has a beautiful voice, superb diction, and no idea what a hinge is. Everything it knows about your intention comes from the words, the spelling, and the punctuation. Direct it on the page.

#### Diagram: Where Did the Voice Go Wrong?

<iframe src="../../sims/tts-pipeline-inspector/main.html" width="100%" height="628px" scrolling="no" title="Interactive MicroSim: Where Did the Voice Go Wrong?"></iframe>

[Run Where Did the Voice Go Wrong? Fullscreen](../../sims/tts-pipeline-inspector/main.html){ .md-button }

<details markdown="1">
<summary>Where Did the Voice Go Wrong?</summary>
Type: workflow
**sim-id:** tts-pipeline-inspector<br/>
**Library:** Mermaid<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/conversational-ai/tree/main/docs/sims/nlp-pipeline-architecture<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** attribute<br/>

**Learning Objective:** The learner will attribute six speech faults to the text-to-speech step that caused each one.

**Prerequisites:** text normalization, G2P, prosody, vocoder (defined above).

**Evidence of Mastery:** The learner assigns each fault to one of four steps. Correct when it matches the table. Mastery is 5 of 6 on the first attempt.

**Misconceptions:** (1) Every fault is solved by a bigger model. (2) Mispronunciation is an audio quality problem.

**Instructional Rationale:** Attributing symptoms to stages is analysis, and it leads directly to the right repair.

**Content:** Four steps, each opening a definition: Clean the text (writes numbers and symbols as words), Find the sounds (turns words into phonemes), Plan the performance (chooses timing, pitch, and stress), Make the sound (produces the waveform).

| Fault | Step | Fix (feedback) |
|---|---|---|
| "1080p" is read digit by digit | Clean the text | Write "ten eighty p". |
| "SVG" is said as one odd word | Find the sounds | Write "S V G". |
| "I read it yesterday" uses the present-tense vowel | Find the sounds | Reword the sentence, since the normal spelling cannot show which "read" you mean. You could also respell it as "red" in the spoken text. |
| The right words in a flat tone | Plan the performance | Shorten the sentence and change the punctuation. |
| No pause between two ideas | Plan the performance | Add a period or a comma. |
| A metallic buzz on every word | Make the sound | Try another voice or model. |

**Provenance:** Faults and fixes from this chapter's prose. A particular model may do better or worse, and the sim says so.

**Rules:** Each fault has one best answer. Faults are shuffled.

**Learner Activity:** 1. The learner reads a fault. 2. They choose the step. 3. The line passes through the four steps, showing where it goes wrong. 4. The fix is applied.

**Feedback:** First attempt is scored; retry until correct. The Fix text follows. Score out of 6.

**Starting State:** The four steps and the first fault. The question on screen is "Which step tripped?"

**Chapter Anchors:** Four steps in the order listed in "Text-to-Speech".
</details>

## Where the Model Runs

### Local and Hosted Models

A **local model** runs on your own computer. A **hosted model** runs on a company's servers, and your script sends it text over the internet, usually with a secret **API key** that identifies your account.

| Question | Local | Hosted |
|---|---|---|
| Cost | Free after setup | Per character or per month |
| Setup | Install packages, download the model | Create an account and a key |
| Privacy | Text stays with you | Text is sent to the company |
| Next year | The same files still work | The voice may change or be withdrawn |
| Quality and choice | Good and improving | Often the widest range |

For a textbook, the fourth row matters most. If a voice disappears, new lines will not match the old ones.

**Worked example.** You have 60 short lines, a laptop, and a book that will be revised for years. A local model wins, because it is free to rerun and will not change under you. A colleague needs one emotional 20-second trailer by Friday. A hosted service may be worth its fee. Either way, save the audio file. **The published page plays a file. It never calls a speech service**, so it needs no key and keeps working if the company does not.

!!! mascot-warning "Never Put the Key in the Page"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Anything in your page's JavaScript can be read by anyone who opens the developer tools, including your API key and, soon after, your bill. Generate speech on your own computer, keep the key in an environment variable, and publish only the finished audio.

### CPU and GPU Processing

A **CPU** is a computer's general-purpose processor. A **GPU** does thousands of simple calculations at once, which suits neural networks. A GPU makes generation faster. It does not make the voice better: the same model gives the same quality on either.

Speed is often given as a **real-time factor**: processing time divided by the length of the audio. Below 1 is faster than speaking.

**Worked example.** Suppose a laptop CPU takes 12 seconds to make a 4-second line. Its real-time factor is \(12/4 = 3\). Sixty such lines need \(60 \times 12 = 720\) seconds, or 12 minutes. That is one coffee, once, while building the book. No reader ever waits for it. The numbers are illustrative, so time one line on your own machine and multiply.

In Python, the choice is often one argument, such as `device="cpu"` or `device="cuda"` for an NVIDIA GPU. If a script stops with an error about CUDA, it is usually looking for a GPU you do not have. Ask for the CPU.

#### Diagram: Local or Hosted?

<iframe src="../../sims/local-or-hosted-chooser/main.html" width="100%" height="650px" scrolling="no" title="Interactive MicroSim: Local or Hosted?"></iframe>

[Run Local or Hosted? Fullscreen](../../sims/local-or-hosted-chooser/main.html){ .md-button }

<details markdown="1">
<summary>Local or Hosted?</summary>
Type: microsim
**sim-id:** local-or-hosted-chooser<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** recommend<br/>

**Learning Objective:** The learner will recommend a local or a hosted speech model for six projects and identify the deciding reason.

**Prerequisites:** local model, hosted model, API key, GPU (defined above).

**Evidence of Mastery:** The learner chooses a model type and one of four reasons. Correct when both match. Mastery is 5 of 6.

**Misconceptions:** (1) Local always needs a GPU. (2) Hosted is always better. (3) Using a hosted voice means the page needs a key.

**Instructional Rationale:** Requiring the reason with the choice shows judgment and not a guess.

**Content:** Reasons offered every time: Privacy, Repeatable for years, Range of voices, Slow or no internet.

| Project | Answer | Reason | Feedback |
|---|---|---|---|
| 60 lines in a book revised every year | Local | Repeatable for years | Saved model files keep the same voice. |
| A practice line containing a student's name | Local | Privacy | A name should not be sent to an outside service. |
| One dramatic trailer in a rare accent | Hosted | Range of voices | A one-time file from a wide catalog is worth a fee. |
| Building clips at a school with no reliable connection | Local | Slow or no internet | After the first download it works offline. |
| Samples of 40 different voices for a comparison | Hosted | Range of voices | Large catalogs are quick to audition. |
| A series that must sound the same in five years | Local | Repeatable for years | A hosted voice may be withdrawn. |

**Provenance:** Scenarios written for this sim, using the table in "Local and Hosted Models".

**Rules:** One best answer each. Shuffled.

**Learner Activity:** 1. Read the project. 2. Choose a type and a reason. 3. See the feedback. 4. Continue.

**Feedback:** One attempt each. Partial credit is not given, but the correct part is acknowledged. Score out of 6.

**Starting State:** The first project and no selection. The question on screen is "Where should this voice live?"

**Chapter Anchors:** The published page plays a saved file in every case.
</details>

## Directing the Voice

### Preset Voices

A **preset voice** is one that comes ready-made with a model. You choose it by name. In Kokoro, the name encodes the accent and the voice type: `af_heart` starts with *a* for American English and *f* for female, and `am_puck` is American and male. `b` in the first position means British.

Presets are the fastest way to start, and they are consistent. The drawback is that other people choose them too, so your mascot may share a voice with a stranger's beaver.

**Worked example.** Audition voices with the *same* line, and make it one your mascot would say: "Take two! That's how it gets good." Generate it in five voices, hide the names, and ask two people which one sounds precise, upbeat, and patient. This book's promos assign a different Kokoro voice to each mascot, such as `am_michael` for Bailey and `am_echo` for Volt, so that two characters in the same video never sound like one actor changing hats.

### Speaking Rate

**Speaking rate** is how fast a voice talks, in words per minute (wpm). Conversational American English is often around 150. A mascot explaining something new should be a little slower than that. An energetic promo runs a little faster.

\[ \text{seconds} = \frac{\text{words} \times 60}{\text{wpm}} \]

**Worked example.** A tip has 20 words. At 150 wpm it lasts \(20 \times 60 / 150 = 8\) seconds. At 120 wpm it lasts 10 seconds. If you have only 6 seconds, the rate would have to be 200 wpm, which is a mascot late for a train. Cut to 15 words instead.

Many models take a speed setting, where 1.0 is normal. Stay between about 0.9 and 1.15, because larger changes distort the rhythm. When a line feels rushed, fewer words and one more pause beat a slower speed setting.

### Voice Emotion

**Voice emotion** is the feeling a listener hears: warm, excited, serious, amused. It comes from pitch, pace, loudness, and pauses together. Models offer control in different ways. Some accept a style name, some copy the mood of a sample recording, some respond to tags such as `[laugh]`, and small models may offer only the words and punctuation.

That last control is stronger than it looks. Models learned from human recordings, so an exciting sentence tends to be read excitedly.

| Written | Likely reading |
|---|---|
| "You finished the rig." | Flat, final |
| "You finished the rig!" | Pleased |
| "Look at that. You finished the rig!" | Pleased, with a build-up |

**Worked example.** A warning clip must sound careful, not cheerful: "Wait. Check the pivot first." The one-word opening creates a pause, and the plain verb keeps the energy low. If the model still sounds as if it is announcing a prize, choose a calmer voice for warnings or a different take. Match the voice to the [pose](../01-meet-the-talking-mascot/index.md). A grinning voice on a warning pose sends two messages, and the reader believes neither.

### Pronunciation Control

**Pronunciation control** is any method of telling the model exactly how to say a word. From simplest to most exact:

1. Reword the line to avoid the problem.
2. Respell the word in the spoken text: "BEZ-ee-ay."
3. Give the phonemes, if the tool supports it. Kokoro accepts IPA beside a word, as in `[Kokoro](/kˈOkəɹO/)`, and Piper accepts phonemes inside `[[ ]]`.
4. Add the word to a lexicon that is applied to every clip.

Keep the spoken text separate from the caption, as [Chapter 10](../10-sounds-of-speech/index.md) recommends, and store the fixes in one shared file so that each word is solved only once.

### Speech Markup Language

**SSML**, the Speech Synthesis Markup Language, is an XML format for giving instructions to a speech engine. It is supported by many hosted services and by few small local models. Each service supports its own subset, so check the documentation.

```xml
<speak>
  Watch the hinge. <break time="400ms"/>
  This curve is called a <sub alias="BEZ-ee-ay">Bézier</sub> curve.
</speak>
```

`<break>` inserts a pause, and `<sub>` speaks its alias in place of the written word. If you send SSML to a tool that does not understand it, the mascot will read your angle brackets aloud, with feeling.

## Writing Something Worth Saying

### Writing for the Ear

**Writing for the ear** means writing sentences to be heard once, in order, with no way to look back. A reader can reread a long sentence. A listener has to hold it in memory, which is the limit you met as [cognitive load](../02-learning-research/index.md).

- Use one idea per sentence, and about 8 to 14 words.
- Put the important word at the end, where the voice lands.
- Say what to look at *before* you explain it.
- Use contractions and everyday words.
- Replace symbols, abbreviations, and parentheses with words.

**Worked example.**

| For the eye | For the ear |
|---|---|
| "The pivot (cf. Fig. 3), about which the limb rotates, must be coincident with the shoulder." | "Look at the shoulder. The arm turns around that point. That's the pivot." |

The first has 16 words and one breath. The second has 13 words, three breaths, and tells you where to look. Test every line by reading it aloud. If you stumble, so will the model. If you run out of air, so will the listener, and only one of you is made of wood and paint.

### Mascot Clip Scripts

A **mascot clip script** is a very short piece of speech with one job. In a textbook it lasts a few seconds. A useful shape has three beats:

1. **Hook:** attract attention or name the situation.
2. **Point:** the one thing to know or do.
3. **Handoff:** send the reader back to the page.

**Worked example.** This is a tip beside the pivot diagram from [Chapter 7](../07-rigging-a-character/index.md):

| Beat | Line | Words |
|---|---|---|
| Hook | "Is your arm spinning like a propeller?" | 7 |
| Point | "Move the pivot to the shoulder." | 6 |
| Handoff | "Try it in the diagram." | 5 |

Eighteen words at 150 wpm take \(18 \times 60/150 = 7.2\) seconds. The script adds something to the page (a diagnosis and an action) and does not read the paragraph aloud, which the redundancy research in [Chapter 2](../02-learning-research/index.md) advises against.

Store the script as data, with the caption, the spoken version, and notes for later chapters:

```json
{
  "id": "ch07-pivot-tip",
  "pose": "tip",
  "caption": "Is your arm spinning like a propeller? Move the pivot to the shoulder. Try it in the diagram.",
  "spoken": "Is your arm spinning like a propeller? Move the pivot to the shoulder. Try it in the diagram.",
  "voice": "am_puck",
  "speed": 1.0
}
```

Here `caption` and `spoken` are the same, because no word needs respelling. Keep both fields anyway, for the day a Bézier turns up.

#### Diagram: The Script Doctor

<iframe src="../../sims/mascot-script-doctor/main.html" width="100%" height="624px" scrolling="no" title="Interactive MicroSim: The Script Doctor"></iframe>

[Run The Script Doctor Fullscreen](../../sims/mascot-script-doctor/main.html){ .md-button }

<details markdown="1">
<summary>The Script Doctor</summary>
Type: microsim
**sim-id:** mascot-script-doctor<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** critique<br/>

**Learning Objective:** The learner will critique six mascot lines by naming the main fault that makes each one hard to hear.

**Prerequisites:** writing for the ear, clip script beats, redundancy, spoken text (defined above and in Chapter 2).

**Evidence of Mastery:** For each line the learner picks one fault, then sees the repaired line. Mastery is 5 of 6.

**Misconceptions:** (1) A longer script teaches more. (2) If it reads well on the page, it will sound good.

**Instructional Rationale:** Naming the main fault against stated criteria is critique, and the repaired line models the standard.

**Content:** Faults offered: Too many ideas, Reads the page aloud, Symbols or abbreviations, Points at nothing, No fault.

| Line | Fault | Repaired line or reason (feedback) |
|---|---|---|
| "The pivot, which sets rotation, and the parent, which carries the child, and the draw order all matter." | Too many ideas | "Start with the pivot. It's the point the arm turns around." |
| "Set fps >= 24 (see Fig. 2)." | Symbols or abbreviations | "Use at least twenty-four frames per second." |
| "As the paragraph beside me says, a phoneme is the smallest unit of sound that can change one word into another." | Reads the page aloud | "Say bat. Now say mat. One sound changed everything." |
| "And that is why this part here is important." | Points at nothing | "Look at the orange hinge. The whole stick turns there." |
| "Is your arm spinning like a propeller? Move the pivot to the shoulder." | No fault | One problem, one action, 13 words. |
| "Encode at 24 kbps w/ Opus." | Symbols or abbreviations | "Save it as Opus, at twenty-four kilobits per second." |

**Provenance:** Lines written for this sim from the chapter's guidelines.

**Rules:** One best answer per line. An estimated duration is shown for each line: words x 60 / wpm, with wpm min 110, max 190, step 10, default 150. The count uses words as written. For a line with symbols, the feedback also gives the count when it is read out in full.

**Learner Activity:** 1. Read the line aloud. 2. Choose the fault. 3. Compare with the repair. 4. Change the speaking rate and see both durations.

**Feedback:** One attempt per line. The feedback column follows. Score out of 6.

**Starting State:** Line 1, no choice made. The question on screen is "What would trip the listener?"

**Chapter Anchors:** 150 wpm default; 20 words last 8 seconds.
</details>

## Three Ways to Make the Sound

### Kokoro Speech Model

[Kokoro](https://github.com/hexgrad/kokoro) is a small open model with about 82 million parameters and an Apache-2.0 license. It runs on an ordinary laptop without a GPU, produces 24 kHz audio, and includes many preset voices. It cannot clone a new one.

Its best feature for us is that it reports *when* each word starts and ends, because it chose the durations itself.

Install it with `pip install kokoro soundfile`. It uses the `espeak-ng` program to guess words missing from its dictionary, so install that as well. The script below loads American English (`lang_code="a"`), speaks a line, saves each piece as a WAV, and prints the word times. The model returns results in chunks, so we loop:

```python
from kokoro import KPipeline
import soundfile as sf

pipeline = KPipeline(lang_code="a")
text = "Is your arm spinning like a propeller? Move the pivot to the shoulder."

for i, result in enumerate(pipeline(text, voice="am_puck", speed=1.0)):
    sf.write(f"tip-{i}.wav", result.audio.numpy(), 24000)
    for token in result.tokens:
        print(token.text, token.start_ts, token.end_ts)
```

The first run downloads the model, about 330 MB. After that it works offline. **Worked example:** if a chunk prints `propeller 1.55 2.10`, you know the moment to widen the eyes, with no extra tool. (Those two times are illustrative.) Times restart at zero in each chunk, so a long script needs the earlier chunks' lengths added.

!!! mascot-encourage "Installing This Stuff Can Be the Hard Part"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Version conflicts between speech packages defeat experienced people regularly. Give each tool its own virtual environment, copy the exact error message to your AI assistant, and aim for one spoken word before you attempt a paragraph.

### Piper Speech Engine

[Piper](https://github.com/OHF-Voice/piper1-gpl) is a very light local engine that is quick even on small computers such as a Raspberry Pi. It is licensed under GPL-3.0, and each voice has its own license, so check the voice as well as the program. It sounds plainer than Kokoro. It is a sensible choice for old hardware, for languages it covers well, and for quick placeholder audio while you edit a script.

### Commercial Voice Services

**Commercial voice services** such as [ElevenLabs](https://elevenlabs.io/), [Azure AI Speech](https://learn.microsoft.com/azure/ai-services/speech-service/), and [Amazon Polly](https://aws.amazon.com/polly/) offer large catalogs, many languages, and expressive control through a web API. Some return useful timing. Azure can return visemes, and ElevenLabs can return times for each character. Before you use one, confirm that your plan allows the audio in a published textbook *and* in a promotional video, note the date, and save every file.

| | Kokoro | Piper | Commercial service |
|---|---|---|---|
| Runs | Your computer | Your computer, even a slow one | Their servers |
| License | Apache-2.0 | GPL-3.0; voices vary | Terms of service |
| Word times | Yes, built in | Not covered here | Depends on the service |
| Best for | Most mascot clips with a preset voice | Old hardware, drafts | Rare voices, special projects |

!!! mascot-tip "Draft Fast, Finish Slow"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Write and time your whole script with the quickest voice you have. Only when the words are settled should you audition takes and polish. Polishing a line you are about to delete is a hobby, not a workflow.

#### Diagram: Will It Fit?

<iframe src="../../sims/clip-length-planner/main.html" width="100%" height="600px" scrolling="no" title="Interactive MicroSim: Will It Fit?"></iframe>

[Run Will It Fit? Fullscreen](../../sims/clip-length-planner/main.html){ .md-button }

<details markdown="1">
<summary>Will It Fit?</summary>
Type: microsim
**sim-id:** clip-length-planner<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>

**Learning Objective:** The learner will calculate the spoken length of four scripts to within half a second and choose how many words to cut.

**Prerequisites:** speaking rate, clip script beats (defined above).

**Evidence of Mastery:** The learner enters a duration for each script. Correct within 0.5 s. For every script they also enter the words to cut, which is 0 when it fits; correct when it equals the model value. Mastery is 3 of 4.

**Misconceptions:** (1) A higher speed setting is a free way to fit more words. (2) Pauses take no time.

**Instructional Rationale:** Calculating before generating is how a writer avoids producing audio that cannot be used.

**Content:** Scripts in order.

| # | Words | Pauses (s) | Rate (wpm) | Limit (s) | Duration (s) | Words to cut | Feedback |
|---|---|---|---|---|---|---|---|
| 1 | 20 | 0 | 150 | 10 | 8.0 | 0 | 20 x 60 / 150 = 8. |
| 2 | 18 | 0.8 | 150 | 8 | 8.0 | 0 | 7.2 of speech plus 0.8 of pause just fits. |
| 3 | 30 | 1.0 | 150 | 10 | 13.0 | 8 | Nine seconds of speech holds 22 words. |
| 4 | 75 | 0 | 150 | 30 | 30.0 | 0 | This is the length of a promo script. |

**Provenance:** Computed from the chapter's formula.

**Rules:** Duration = words x 60 / rate + pauses. Words to cut = words minus floor((limit - pauses) x rate / 60), never below 0. In free exploration: words min 5, max 90, step 1, default 20; rate min 110, max 190, step 10, default 150; pauses min 0, max 5, step 0.2, default 0.

**Learner Activity:** 1. Read the script facts. 2. Enter the duration. 3. If it is over, enter the cut. 4. Explore how rate and pauses change the result.

**Feedback:** Two attempts each, then the calculation is shown. Score out of 4.

**Starting State:** Script 1 with an empty answer. The question on screen is "How long will Slate talk?"

**Chapter Anchors:** 20 words at 150 wpm last 8 s; 18 words last 7.2 s.
</details>

## Before You Go

### Take Two: Try It Yourself

1. Write a three-beat script of at most 20 words for a tip in your own book. Read it aloud and fix every stumble.
2. Generate it with Kokoro in three voices, and choose one without looking at the names.
3. Print the word times. Check two of them against the waveform.

## Summary

- Text-to-speech cleans the text, finds the sounds, plans the performance, and makes the audio. Each step fails in its own way.
- Local models are free to rerun and stay the same. Hosted ones offer range for a price. In both cases the page plays a saved file.
- A GPU changes the speed, not the quality.
- Direct a voice with words and punctuation first, then settings.
- Write for the ear: one idea, short sentences, and a clear thing to look at.

!!! mascot-celebration "It Speaks!"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You wrote a script for listeners and turned it into speech on your own computer. The voice is borrowed, though. In the next chapter we give your mascot one that belongs to nobody else.

[See Annotated References](./references.md)
