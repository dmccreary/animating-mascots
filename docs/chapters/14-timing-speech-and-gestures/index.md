---
title: "Timing Speech and Gestures"
description: "Uses timestamps and forced alignment to find when each word and phoneme is spoken, then uses those times to trigger gestures."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 13:02:22"
version: 1.11
---

# Timing Speech and Gestures

## Summary

This chapter uses timestamps and forced alignment to find when each word and phoneme is spoken, then uses those times to trigger gestures. It compares several ways to get timing data and shows how to check their accuracy and store the results in a simple clip format. After this chapter, students will be able to produce a timing file for a clip and place gestures so that they support the words without distracting from them.

## Concepts Covered

This chapter covers the following 17 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Word Timestamps | 80 |
| Phoneme Timestamps | 48 |
| Model-Reported Times | 5 |
| Acoustic Models | 13 |
| Forced Alignment | 7 |
| PocketSphinx Aligner | 1 |
| Montreal Forced Aligner | 1 |
| Speech Recognition Timing | 5 |
| Spelling-Based Timing | 5 |
| Alignment Accuracy | 4 |
| Clip Timing Format | 20 |
| Stress Nods | 1 |
| Gesture Trigger Words | 6 |
| Gesture Map | 3 |
| Gesture Lead Time | 2 |
| Gesture Collision Rules | 2 |
| Gesture Restraint | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 2: Learning Research: When Animation Helps](../02-learning-research/index.md)
- [Chapter 3: Principles of Animation](../03-principles-of-animation/index.md)
- [Chapter 9: Eyes, Hands, and Body Language](../09-eyes-hands-body-language/index.md)
- [Chapter 10: The Sounds of Speech](../10-sounds-of-speech/index.md)
- [Chapter 11: Digital Audio Basics](../11-digital-audio-basics/index.md)
- [Chapter 12: Generating Speech with AI](../12-generating-speech-with-ai/index.md)

---

!!! mascot-welcome "Timing Is My Whole Job"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    I have waited thirteen chapters for this. A clapperboard exists to answer one question: *when?* By the end of this chapter you will know when every word and sound happens, to a small fraction of a second, and your mascot will point at the right moment. Sound and picture, together!

So far you have a recording and a script. Neither one says that "shoulder" begins at 1.05 seconds. This chapter finds those times, stores them in a small file, and uses them to cue gestures. [Chapter 15](../15-lip-syncing/index.md) uses the same file to move the mouth.

## When Did Slate Say That?

### Word Timestamps

A **word timestamp** records when one word starts and ends in a recording. Players usually store milliseconds from the start of the file, because whole numbers are compact and do not collect rounding errors.

Here is real data. Kokoro spoke "Move the pivot to the shoulder." in the voice `am_puck`, and reported these times:

| Word | Start (ms) | End (ms) | Length (ms) |
|---|---|---|---|
| Move | 175 | 350 | 175 |
| the | 375 | 425 | 50 |
| pivot | 475 | 750 | 275 |
| to | 800 | 850 | 50 |
| the | 875 | 925 | 50 |
| shoulder | 1000 | 1775 | 775 |

**Worked example: read the rhythm.** The important words are long, and *the* and *to* are 50 ms flickers. An evenly spaced guess would give each word about 270 ms and be wrong about all of them. With these times you can highlight a caption word as it is spoken, start a gesture, or show a label. At time 600 ms, search for the word where `startMs <= 600` and `600 < endMs`: it is *pivot*.

Be suspicious of the edges. The table says that *shoulder* lasts until 1775 ms. Measuring the sound itself shows that the voice has faded to silence at about 1490. The model counted the quiet tail as part of the last word. Always compare the first and last times with the waveform.

### Phoneme Timestamps

A **phoneme timestamp** does the same for each sound inside a word. Words are enough for gestures. Mouths need phonemes. In the same clip, *pivot* breaks down like this:

| Phoneme | Start (ms) | End (ms) | Mouth |
|---|---|---|---|
| P | 475 | 525 | Closed |
| IH | 575 | 625 | Slightly open |
| V | 625 | 675 | Teeth on lip |
| AH | 675 | 725 | Open |
| T | 725 | 750 | Teeth together |

**Worked example: how many frames does each sound get?** At 30 frames a second a frame lasts 33 ms. The *P* gets \(50/33 \approx 1.5\) frames, and the *T* gets less than one. So a mouth cannot simply display each phoneme for its measured time, or some shapes would never appear. Chapter 15 deals with that.

Notice the gap from 525 to 575 ms. It belongs to a stress mark, which takes time in the model's output but is not a sound. Real timing data is full of such small holes, and your code must accept them. Notice also the round numbers. This model works in steps of 25 ms, so no time in its output can be more precise than that.

!!! mascot-thinking "A Timestamp Is a Measurement, Not a Fact"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Every number in these tables came from some method with its own habits. Ask of any time: who measured this, how finely, and against which file? A mouth that is always 50 ms off usually has a perfectly consistent, slightly wrong ruler.

## Four Ways to Get the Times

### Model-Reported Times

**Model-reported times** come from the speech model itself. A model with a duration predictor decided how long each sound should be, so it can simply tell you. They are free, instant, and match the script exactly. Kokoro gives them, and Chatterbox Turbo does not.

They describe the model's *plan*. The finished sound can be shifted slightly. This book's promo tools measured four Kokoro voices and found that the sound arrives about 48 ms after the reported times, so they add 48 to every time.

**Worked example.** The first sound, *M*, is reported at 175 ms, so the shifted time is \(175 + 48 = 223\) ms. In the file, the level first rises above silence at about 248 ms. An *m* starts softly, so 223 is believable and 175 is clearly too early. Measure the shift once for your model and voice, write it down with the date, and apply it in a single place in your code.

### Acoustic Models

If the model reports nothing, you have to find the times by listening. An **acoustic model** is trained software that takes a very short slice of audio, often 10 ms, and estimates how likely it is to be each phoneme. It answers "how much does this slice sound like an *M*?" It does not know words.

**Worked example.** Three slices might score like this:

| Slice (ms) | M | UW | V | Most likely |
|---|---|---|---|---|
| 230 | 0.81 | 0.12 | 0.07 | M |
| 300 | 0.10 | 0.78 | 0.12 | UW |
| 360 | 0.05 | 0.38 | 0.57 | V, but not certain |

The scores are illustrative. The last slice is where one sound melts into the next, the [coarticulation](../10-sounds-of-speech/index.md) of Chapter 10. No single slice settles where the boundary is. You need the neighbors, and it helps enormously to know what was supposed to be said.

Acoustic models are trained on particular languages and kinds of speaker. A model trained on adult American English will be less certain about other accents, children, or a squeaky cartoon frog.

### Forced Alignment

**Forced alignment** finds the times when you already have the exact words. It turns the script into a list of phonemes, then finds the best way to stretch that list along the recording. It is *forced* because it must use your words in your order. It is not asked what was said, only when.

The steps are:

1. Look up each word's phonemes in a pronunciation dictionary.
2. Score every slice of the audio with an acoustic model.
3. Find the set of boundaries with the highest total score, keeping the phonemes in order.
4. Report the start and end of each phoneme and word.

**Worked example.** Take three slices and two phonemes, M then UW. The first must be M and the last must be UW, so the only question is the middle slice. If the middle scores 0.3 for M and 0.6 for UW, the boundary goes after the first slice, since \(0.6 > 0.3\). A real aligner does the same comparison over hundreds of slices at once.

Because it is forced, an aligner never says "that is the wrong script." Give it the wrong words, and it will calmly find a place for every one. This is why the text must match the recording *exactly*: no `[chuckle]` tags, numbers written as words, and the spoken version, not the caption.

!!! mascot-warning "The Aligner Will Believe Anything"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Give an aligner a script with a missing sentence and it will stretch the rest to cover the gap, with total confidence. Before trusting the output, look for words lasting over a second or under 30 ms. They are where the script and the recording disagree.

### PocketSphinx Aligner

[PocketSphinx](https://github.com/cmusphinx/pocketsphinx) is a small, free speech tool with an `align` command. It needs mono, 16-bit audio at the rate its model expects, which is 16 kHz for the usual English model. The text must be lowercase with no punctuation. This converts the audio, then asks for phonemes as well as words:

```bash
ffmpeg -i clip.wav -ac 1 -ar 16000 -c:a pcm_s16le clip16.wav
```

```bash
pocketsphinx -phone_align yes align clip16.wav "move the pivot to the shoulder" > align.json
```

It is light, runs offline, and is what the Bounce and Bailey project uses. A word that is missing from its dictionary must be added first.

### Montreal Forced Aligner

The [Montreal Forced Aligner](https://github.com/MontrealCorpusTools/Montreal-Forced-Aligner), or **MFA**, is a heavier free tool from speech researchers, with ready-made models for many languages. You install it with conda and give it a folder of recordings and matching text files:

```bash
mfa align my_clips english_us_arpa english_us_arpa aligned
```

The two middle names are the dictionary and the acoustic model, which you download once with `mfa model download`. It writes **TextGrid** files, a format used in phonetics. Choose it for a large batch, for a language PocketSphinx lacks, or when small timing errors matter.

### Speech Recognition Timing

**Speech recognition timing** works the other way around. A recognizer listens, writes down what it hears, and gives times for its own words. [WhisperX](https://github.com/m-bain/whisperX) is a well-known example that adds an alignment step to improve its word times.

Use it when you have a recording and no script, such as an interview. For a mascot you already know the script, so a recognizer adds a new way to be wrong: it may hear "the pivot" as "the pilot." It is still useful as a *checker*.

**Worked example.** Run a recognizer over all 60 finished clips and compare its text with your scripts. Fifty-eight match. One says "pilot," and you find a mumbled take. One is missing a final word, because the audio was trimmed too tightly. Two real faults have been found while you were having lunch. Numbers need care: WhisperX's own documentation notes that words such as "2014" may get no time at all, which is another reason to write them out.

### Spelling-Based Timing

**Spelling-based timing** is a fallback that guesses. It shares out the clip's duration by the length of each word. You need only the text and the moments when speech starts and ends.

The function below adds up the letters, then gives each word its share of the time:

```javascript
function guessTimes(words, startMs, endMs) {
  const total = words.reduce((n, w) => n + w.length, 0);
  let t = startMs;
  return words.map(text => {
    const from = t;
    t += (endMs - startMs) * text.length / total;
    return { text, startMs: Math.round(from), endMs: Math.round(t) };
  });
}
```

**Worked example.** For our clip, speech runs from 248 to 1490 ms, and the six words have 25 letters. *Move* gets \(1242 \times 4/25 = 199\) ms, ending at 447. The table compares the guessed starts with Kokoro's shifted times:

| Word | Guess (ms) | Kokoro + 48 (ms) | Difference (ms) |
|---|---|---|---|
| Move | 248 | 223 | +25 |
| the | 447 | 423 | +24 |
| pivot | 596 | 523 | +73 |
| to | 844 | 848 | −4 |
| the | 944 | 923 | +21 |
| shoulder | 1093 | 1048 | +45 |

The average size of the difference is 32 ms, which is surprisingly good. Do not be charmed. The same method on "Big bubbles move very fast." misses by 90 ms on average, and is 174 ms late for *very*. Errors pile up in longer sentences, and one pause at a comma ruins everything after it. Use it for a draft or an emergency, never for a finished mouth.

### Alignment Accuracy

**Alignment accuracy** is how close the times are to the truth. To measure it, mark the start of about 20 words by hand in an audio editor, then average the absolute differences:

\[ \text{mean error} = \frac{1}{n}\sum_{i=1}^{n} \left| t_i^{\text{tool}} - t_i^{\text{hand}} \right| \]

Look at two things: the average *size* of the errors, and whether they all lean the same way. If the differences are +48, +50, and +46, the tool is consistently off and one subtraction fixes it. If they are +60, −55, and +10, the tool is scattered and no single correction helps.

| Method | Needs a script? | Gives phonemes? | Typical use |
|---|---|---|---|
| Model-reported | Yes | Yes, from some models | Kokoro clips |
| Forced alignment | Yes, exact | Yes | Cloned voices, human recordings |
| Speech recognition | No | Usually not | Interviews, checking takes |
| Spelling-based | Yes | No | Drafts and emergencies |

#### Diagram: You Are the Aligner

<iframe src="../../sims/word-alignment-bench/main.html" width="100%" height="852px" scrolling="no" title="Interactive MicroSim: You Are the Aligner"></iframe>

[Run You Are the Aligner Fullscreen](../../sims/word-alignment-bench/main.html){ .md-button }

<details markdown="1">
<summary>You Are the Aligner</summary>
Type: microsim
**sim-id:** word-alignment-bench<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** execute<br/>

**Learning Objective:** The learner will execute a forced alignment by hand, placing six word starts on a waveform with a mean error of 40 ms or less.

**Prerequisites:** word timestamp, forced alignment, waveform, mean error (defined above and in Chapter 11).

**Evidence of Mastery:** The learner places six markers and submits. The mean absolute error is calculated. Mastery is <= 40 ms.

**Misconceptions:** (1) Words are separated by visible gaps. (2) Every word lasts about the same time. (3) The aligner checks whether the words are right.

**Instructional Rationale:** Doing the task by hand makes the tool's job, and its likely mistakes, concrete.

**Content:** The sentence "Move the pivot to the shoulder." with its envelope.

| Word | Reference start (ms) | Clue shown after submitting |
|---|---|---|
| Move | 223 | The first rise from silence. |
| the | 423 | A short bump, over in about 60 ms. |
| pivot | 523 | A dip for the closed lips of p. |
| to | 848 | A tiny gap before the t. The model time sits just after the t. |
| the | 923 | Runs into the next word. |
| shoulder | 1048 | A low fuzzy band for sh. The model time sits near the end of the band. |

A second round removes "to" from the script and shows how the remaining five words are stretched to fill the same speech.

**Provenance:** Reference times are Kokoro's reported times for voice am_puck plus 48 ms, measured for this book on 2026-12-23. The sim labels them "model times", not ground truth. The envelope is drawn from the same clip and stored with the sim.

**Rules:** Range 0 to 2075 ms; marker step 5 ms; markers must stay in order. Default positions divide the time from 248 to 1490 ms equally. Error = |placed - reference|. Speech ends at 1490 ms.

**Learner Activity:** 1. View the envelope and optionally play the clip. 2. Place the markers. 3. Submit. 4. See each error and its clue. 5. Adjust once. 6. See the wrong-script round.

**Feedback:** Two submissions. The mean error and the word with the largest error are named. Reference markers appear after the second.

**Starting State:** Six evenly spaced markers. The question on screen is "Where does each word really begin?"

**Chapter Anchors:** Speech runs from 248 to 1490 ms; the spelling-based guess had a mean error of 32 ms on this clip.
</details>

#### Diagram: Pick Your Stopwatch

<iframe src="../../sims/timing-method-chooser/main.html" width="100%" height="620px" scrolling="no" title="Interactive MicroSim: Pick Your Stopwatch"></iframe>

[Run Pick Your Stopwatch Fullscreen](../../sims/timing-method-chooser/main.html){ .md-button }

<details markdown="1">
<summary>Pick Your Stopwatch</summary>
Type: infographic
**sim-id:** timing-method-chooser<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** recommend<br/>

**Learning Objective:** The learner will recommend the most suitable timing method for six clips.

**Prerequisites:** the four timing methods and their needs (defined above).

**Evidence of Mastery:** The learner chooses one of four methods for each clip. Mastery is 5 of 6.

**Misconceptions:** (1) Speech recognition is always the most modern choice. (2) Every speech model reports times.

**Instructional Rationale:** Matching a clip's facts to each method's needs is a judgment made once per voice pipeline.

**Content:** 

| Clip | Best method | Why (feedback) |
|---|---|---|
| Kokoro speaks a tip in a preset voice | Model-reported | The model already knows the times. |
| Chatterbox Turbo speaks in Slate's cloned voice | Forced alignment | The model reports no times, and you have the script. |
| A teacher records a script exactly | Forced alignment | Human voice, exact words. |
| An old interview with no transcript | Speech recognition | There is no script to align. |
| A silent rough cut, tested before the voice exists | Spelling-based | Only the text is available. |
| Sixty finished clips to check for wrong words | Speech recognition | It can disagree with the script, and an aligner cannot. |

**Provenance:** From the section "Four Ways to Get the Times".

**Rules:** One best answer for each.

**Learner Activity:** 1. Read a clip. 2. Choose a method. 3. Read the reason. 4. Open any method for its needs and limits.

**Feedback:** One attempt each. Score out of 6.

**Starting State:** The four methods with short descriptions, and the first clip. The question on screen is "Do you have the script, and does the model know?"

**Chapter Anchors:** Chatterbox Turbo reports no times; Kokoro does.
</details>

## Writing the Times Down

### Clip Timing Format

A **clip timing format** is the agreed structure of the file that holds a clip's text and times. Settling it means that any tool can produce a clip and one player can perform it. This book uses the open format from the Bounce project, named `bounce-clip/1`. This is the start of our real clip:

```json
{
  "format": "bounce-clip/1",
  "text": "Move the pivot to the shoulder.",
  "audio": "pivot.mp3",
  "durationMs": 2075,
  "voice": "kokoro/am_puck",
  "segments": [{
    "text": "Move the pivot to the shoulder.",
    "startMs": 175,
    "pieces": [{
      "text": "Move", "startMs": 175, "endMs": 350,
      "phonemes": [
        { "p": "M",  "startMs": 175, "endMs": 225 },
        { "p": "UW", "startMs": 275, "endMs": 325 },
        { "p": "V",  "startMs": 325, "endMs": 350 }
      ]
    }]
  }]
}
```

`format` lets a player refuse a file it does not understand. A `segment` is a caption line, a `piece` is a word, and `p` is an ARPAbet label. The file describes *speech*, not animation. It says when the *M* happens, and never says "mouth closed," so the same clip can drive a beaver, a robot, or a clapperboard.

**Worked example: convert an aligner's output.** PocketSphinx writes seconds with short names: `b` for begin, `d` for duration, `t` for text, and `w` for a list of parts. This function changes one entry into our form, skipping silences, which it writes in angle brackets or as `SIL`:

```python
import re

def ms(entry):
    start = round(entry["b"] * 1000)
    return {"startMs": start, "endMs": start + round(entry["d"] * 1000)}

def pieces(align):
    out = []
    for word in align["w"]:
        text = re.sub(r"\(\d+\)$", "", word["t"])     # "the(2)" is a second pronunciation
        if not re.match(r"[a-z']", text):
            continue
        phones = [{"p": p["t"], **ms(p)} for p in word.get("w", []) if p["t"] != "SIL"]
        out.append({"text": text, **ms(word), "phonemes": phones})
    return out
```

An entry `{"b": 0.23, "d": 0.19, "t": "move"}` becomes `startMs` 230 and `endMs` 420. Check every new file for three things: times never go backward, no word is empty, and the last word ends before `durationMs`.

#### Diagram: Spot the Broken Clip

<iframe src="../../sims/clip-file-inspector/main.html" width="100%" height="626px" scrolling="no" title="Interactive MicroSim: Spot the Broken Clip"></iframe>

[Run Spot the Broken Clip Fullscreen](../../sims/clip-file-inspector/main.html){ .md-button }

<details markdown="1">
<summary>Spot the Broken Clip</summary>
Type: microsim
**sim-id:** clip-file-inspector<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>

**Learning Objective:** The learner will examine five clip files and locate the entry that would break playback in each one.

**Prerequisites:** clip timing format, word and phoneme timestamps, forced alignment (defined above).

**Evidence of Mastery:** The learner selects the faulty entry and names the fault. Correct when both match. Mastery is 4 of 5.

**Misconceptions:** (1) Valid JSON is a valid clip. (2) A wrong time would be obvious at once when played.

**Instructional Rationale:** Inspecting data for broken rules is the analysis that saves an hour of staring at a mouth.

**Content:** Faults offered: Times go backward, Word is far too long, Runs past the end, Wrong unit, Tag treated as a word, No fault.

| File | Entries shown (start-end, ms) | Faulty entry | Fault | Feedback |
|---|---|---|---|---|
| 1 | Move 175-350, the 375-425, pivot 475-750; duration 2075 | none | No fault | Small gaps between words are normal. |
| 2 | Move 175-350, the 340-425, pivot 300-750; duration 2075 | pivot | Times go backward | It starts before the word that precedes it. |
| 3 | Move 0.175-0.350, the 375-425; duration 2075 | Move | Wrong unit | Seconds were mixed with milliseconds. |
| 4 | Take 200-420, chuckle 430-1280, two 1330-1580; duration 1800 | chuckle | Tag treated as a word | Remove tags before aligning. |
| 5 | Watch 980-1200, the 1210-1250, hinge 1300-2250; duration 2075 | hinge | Runs past the end | It ends after the audio does. |

**Provenance:** File 1 uses the chapter's measured times. Files 2 to 5 are faults made for this sim, and labeled so.

**Rules:** In file 2 the small overlap of "the" (340 before 350) is tolerated because it is <= 20 ms; "pivot" starts before "the" starts. Durations are in ms. Each file shows its script, such as "Take [chuckle] two", so the learner can tell that "chuckle" is a tag.

**Learner Activity:** 1. View the entries as a table and as bars on a timeline. 2. Select the faulty one, or none. 3. Name the fault. 4. See the repair.

**Feedback:** Two attempts per file. The Feedback column follows. Score out of 5.

**Starting State:** File 1. The question on screen is "Would you ship this clip?"

**Chapter Anchors:** Move 175-350, the 375-425, pivot 475-750, duration 2075.
</details>

## Hanging Gestures on Words

[Chapter 9](../09-eyes-hands-body-language/index.md) built the gestures and showed that a gesture's **stroke** should land on its word. Now the word times are real.

### Stress Nods

A **stress nod** is a tiny dip of the head on a stressed syllable, down and back in about 0.3 seconds. It makes the body seem to feel the rhythm. Speech models and aligners often leave stress marks out, so look up the word in a [pronunciation dictionary](../10-sounds-of-speech/index.md) and use the time of the vowel marked 1. Nod on one or two important words in a sentence. Nodding on every stress is what a dashboard toy does.

### Gesture Trigger Words

A **gesture trigger word** is a word in the script that starts a gesture. Good triggers have a clear meaning that the movement can show.

| Trigger | Gesture | Why it works |
|---|---|---|
| hello, hi | wave | A greeting |
| here, look | point | Directs the eyes |
| big, together | open arms | Shows size or joining |
| great, done | thumbs up | Approval |
| think, wonder | hand to chin | Matches the thought |

Poor triggers are common words that carry no picture, such as *the*, *is*, and *it*.

**Worked example.** The line is "Look at the shoulder. That's the pivot." The candidates are *look*, *shoulder*, and *pivot*. A point suits *look*. A second point on *pivot* repeats the first, so leave it out. One gesture, on the word that needs the reader's eyes, is enough for a four-second clip. Compare whole words in lowercase, so that *here* does not fire inside *there*.

### Gesture Map

A **gesture map** is the list that connects trigger words to gesture names. Keeping it as data means that an author can change the acting without touching the code. The Bounce project's form uses `|` between alternatives:

```json
[
  { "name": "wave",  "words": "hello|hi" },
  { "name": "point", "words": "look|here" }
]
```

A default map gives a mascot its habits. A clip may supply its own map, and an empty list `[]` turns word gestures off, which is right for a serious warning. The names must exist in that mascot's [gesture library](../09-eyes-hands-body-language/index.md).

### Gesture Lead Time

**Gesture lead time** is how long before its word a gesture must start, so that the stroke lands on the word. It equals the gesture's stroke time. In Chapter 9 the pointing gesture reaches its target 0.45 seconds after it begins, so to land on *here* at 3,200 ms it starts at \(3200 - 450 = 2750\) ms. In natural conversation, gestures often begin a little before the word, and a slightly early point looks fine. A late one looks like an afterthought.

### Gesture Collision Rules

**Gesture collision rules** decide what happens when two gestures want the same arm at the same time. A simple rule works well: the first one wins, and any gesture that would start before the arm has finished and rested is dropped.

This function walks through the words in order. `library` holds each gesture's `stroke` and total `length` in milliseconds, and `rest` is the quiet time required between gestures:

```javascript
function scheduleGestures(words, map, library, rest = 300) {
  const plan = [];
  let freeAt = 0;
  for (const word of words) {
    const key = word.text.toLowerCase().replace(/[^a-z']/g, '');
    const rule = map.find(r => r.words.split('|').includes(key));
    if (!rule) continue;
    const { stroke, length } = library[rule.name];
    const start = Math.max(0, word.startMs - stroke);
    if (start < freeAt) continue;
    plan.push({ name: rule.name, start, end: start + length });
    freeAt = start + length + rest;
  }
  return plan;
}
```

**Worked example.** The words are *Hello* at 400 ms, *look* at 900, and *here* at 3,200. Both gestures have a stroke of 450 and a length of 1,950. The wave would need to start at −50, so it starts at 0 and lands slightly late. It holds the arm until 1,950, and with the rest, until 2,250. *Look* wants to start at 450, so it is dropped. *Here* wants 2,750, and the arm is free, so the point plays from 2,750 to 4,700. If the dropped one mattered more, change the script or the map. Do not squeeze in both.

### Gesture Restraint

**Gesture restraint** is leaving most words alone. Movement attracts the eye whether or not it helps, and the research in [Chapter 2](../02-learning-research/index.md) links useful gestures with *purpose*, not quantity. Start with one gesture per clip, add a second only if it points at something new, and delete any that you cannot explain in one sentence.

!!! mascot-tip "Play It Muted"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Watch your clip once with the sound off. Every gesture should still look as though it means something. If you cannot say what a movement is for without the words, it is decoration, and it goes.

#### Diagram: One Arm, Many Ideas

<iframe src="../../sims/gesture-collision-lab/main.html" width="100%" height="963px" scrolling="no" title="Interactive MicroSim: One Arm, Many Ideas"></iframe>

[Run One Arm, Many Ideas Fullscreen](../../sims/gesture-collision-lab/main.html){ .md-button }

<details markdown="1">
<summary>One Arm, Many Ideas</summary>
Type: microsim
**sim-id:** gesture-collision-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** implement<br/>

**Learning Objective:** The learner will implement a gesture map for a short script so that every gesture lands on its word and none collide.

**Prerequisites:** gesture map, stroke, lead time, collision rule, restraint (defined above and in Chapter 9).

**Evidence of Mastery:** The learner assigns gestures to words. A map passes when it has 1 to 3 gestures, none are dropped, and the point lands on "here". Mastery is a passing map within three plays.

**Misconceptions:** (1) More gestures look more natural. (2) A gesture should start when its word starts. (3) Colliding gestures both play.

**Instructional Rationale:** The learner's own map is run by the same rules as real code, so the consequences are immediate.

**Content:** Script with synthetic times: "Hello, builders! Look at the hinge. The whole stick turns right here."

| Word | Start (ms) | Word | Start (ms) |
|---|---|---|---|
| Hello | 400 | The | 3000 |
| builders | 800 | whole | 3150 |
| Look | 1900 | stick | 3450 |
| at | 2150 | turns | 3800 |
| the | 2250 | right | 4200 |
| hinge | 2350 | here | 4500 |

Gestures: wave (stroke 450, length 1950), point (stroke 450, length 1950), nod (stroke 150, length 300), open arms (stroke 400, length 1700). All use the same collision rule in this sim.

**Provenance:** Synthetic times written for this sim and labeled so. Gesture rules are from the section above.

**Rules:** start = max(0, word start - stroke). A gesture is dropped when start < freeAt. freeAt = end + rest. Rest: min 0, max 600, step 100, default 300, unit ms.

**Learner Activity:** 1. Assign gestures to words. 2. Play. 3. Each gesture shows as a bar with its stroke marked, and dropped ones are named with the reason. 4. Revise.

**Feedback:** Three plays, then an example answer: wave on "Hello" (0 to 1950) and point on "here" (4050 to 6000). Messages: "Dropped: the arm is busy until 2250 ms." and "Passed: every stroke has a reason." A passing map with a gesture on "the" or "at" gets "Passed." and a nudge to choose a stronger word.

**Starting State:** The script with no gestures. The question on screen is "Which words deserve an arm?"

**Chapter Anchors:** A stroke of 450 ms; a rest of 300 ms; the first gesture wins.
</details>

!!! mascot-encourage "Off by a Little Is Where Everyone Starts"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Your first aligned clip will probably look slightly wrong, and you may not be able to say why. Check one thing at a time: the file, then the first word, then the last word. If the first is right and the last is wrong, something is stretching. If both are off by the same amount, something is shifted.

## Before You Go

### Take Two: Try It Yourself

1. Get word and phoneme times for one of your clips, using the method that suits its voice.
2. Mark five word starts by hand and calculate the mean error. Do the errors lean one way?
3. Write a gesture map with one trigger, run the scheduler, and watch it with the sound off.

## Summary

- Words are enough for gestures; phonemes are needed for mouths.
- Use the model's own times when it has them, and forced alignment when it does not. Recognition suits missing scripts and checking. Spelling is a last resort.
- An aligner never doubts your script, so make the script exact.
- One clip file describes the speech, and any mascot can perform it.
- Start each gesture early by its stroke time, let the first one win, and use few.

!!! mascot-celebration "Right on Cue"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now say when any word begins, prove how accurate that is, and land a gesture on it. There is only one thing left standing still while I talk, and it's my mouth.

[See Annotated References](./references.md)
