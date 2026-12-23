# Quiz: Timing Speech and Gestures

Test your understanding of word and phoneme times, alignment methods, clip files, and gesture cues with these review questions.

---

#### 1. What does a word timestamp record?

<div class="upper-alpha" markdown>
1. How loud one word is compared with the rest of the clip
2. How many letters one word has and how often it appears
3. When one word starts and ends in a recording
4. Which mouth shape should be drawn for the whole word
</div>

??? question "Show Answer"
    The correct answer is **C**. A word timestamp gives the start and end of one word, usually in milliseconds from the beginning of the file. Loudness (A) comes from measuring the waveform, and letter counts (B) come from the script. Mouth shapes (D) are chosen per sound, not per word, so one shape for all of *shoulder* would look like a very patient ventriloquist.

    **Concept Tested:** Word Timestamps

    **See:** [Word Timestamps](index.md#word-timestamps)

---

#### 2. Why does a talking mouth need phoneme timestamps when gestures can manage with word timestamps?

<div class="upper-alpha" markdown>
1. The mouth changes shape with each sound inside a word
2. The mouth moves more slowly than the arms of a mascot
3. Phoneme times are always more precise than one millisecond
4. Word times are measured from a different audio file
</div>

??? question "Show Answer"
    The correct answer is **A**. A word such as *pivot* passes through several mouth shapes, from closed lips to teeth on the lip to open, so the player needs the time of each sound. Mouths change faster than arms, not slower (B). Kokoro works in 25 ms steps, so millisecond precision is not promised (C). Both kinds of time describe the same recording (D).

    **Concept Tested:** Phoneme Timestamps

    **See:** [Phoneme Timestamps](index.md#phoneme-timestamps)

---

#### 3. What does an acoustic model do?

<div class="upper-alpha" markdown>
1. It writes down the words of a recording as a finished script
2. It turns a line of text into speech in a chosen voice
3. It decides which gesture best matches each important word
4. It estimates how likely a short audio slice is to be each phoneme
</div>

??? question "Show Answer"
    The correct answer is **D**. An acoustic model listens to a very short slice, often 10 ms, and scores how much it sounds like each phoneme. It does not know words, so writing a script (A) is the job of a speech recognizer, which builds on more than this. Producing speech (B) belongs to a speech model, and gestures (C) come from a gesture map.

    **Concept Tested:** Acoustic Models

    **See:** [Acoustic Models](index.md#acoustic-models)

---

#### 4. Why does a clip timing file record when each phoneme happens but never say "mouth closed"?

<div class="upper-alpha" markdown>
1. JSON has no way to store a value that describes a mouth
2. It describes speech, so any mascot can perform the same file
3. The player is not able to read more than two fields per entry
4. Mouth shapes are recorded inside the audio file instead
</div>

??? question "Show Answer"
    The correct answer is **B**. The file says when the *M* happens, and each mascot decides what an *M* looks like, so one clip can drive a beaver, a robot, or a clapperboard. JSON could store a mouth name easily (A). The example entries already hold more than two fields (C). Audio files carry sound, not drawing instructions (D), which is why the list of times exists.

    **Concept Tested:** Clip Timing Format

    **See:** [Clip Timing Format](index.md#clip-timing-format)

---

#### 5. What happens if you give a forced aligner a script that is missing a sentence from the recording?

<div class="upper-alpha" markdown>
1. It stops with an error that names the missing sentence
2. It recognizes the extra speech and adds it to your script
3. It leaves the extra speech untimed and times the rest exactly
4. It stretches your words over the gap and reports no doubt
</div>

??? question "Show Answer"
    The correct answer is **D**. Alignment is forced: the aligner is asked only when your words were said, never whether they are the right words. It will find a place for every one. It does not report the missing text (A) or transcribe it (B), and the other word times do not stay reliable (C). Words lasting over a second or under 30 ms are your warning sign.

    **Concept Tested:** Forced Alignment

    **See:** [Forced Alignment](index.md#forced-alignment)

---

#### 6. You measured that your voice's sound arrives 48 ms after the model-reported times. A word is reported at 600 ms. What time should the clip use?

<div class="upper-alpha" markdown>
1. 552 ms
2. 600 ms
3. 648 ms
4. 696 ms
</div>

??? question "Show Answer"
    The correct answer is **C**. The sound is late compared with the plan, so add the measured shift: 600 plus 48 gives 648 ms. Subtracting (A) moves the time the wrong way, and leaving 600 alone (B) keeps the known error. Adding the shift twice (D) happens when two parts of the code both "help," which is why it belongs in exactly one place.

    **Concept Tested:** Model-Reported Times

    **See:** [Model-Reported Times](index.md#model-reported-times)

---

#### 7. The line is "Here is the pivot, and it is the important part." Which word is the best gesture trigger?

<div class="upper-alpha" markdown>
1. here
2. the
3. is
4. and
</div>

??? question "Show Answer"
    The correct answer is **A**. *Here* has a clear meaning that a point can show, and it directs the reader's eyes. The words *the* (B), *is* (C), and *and* (D) are common words that carry no picture. A mascot that gestures on every *the* would be very busy, and would still have told the reader nothing about the pivot.

    **Concept Tested:** Gesture Trigger Words

    **See:** [Gesture Trigger Words](index.md#gesture-trigger-words)

---

#### 8. Speech runs from 200 to 1,200 ms and says "Clap loudly." Using spelling-based timing, when does "Clap" end?

<div class="upper-alpha" markdown>
1. 400 ms
2. 600 ms
3. 700 ms
4. 800 ms
</div>

??? question "Show Answer"
    The correct answer is **B**. Time is shared by letter count. *Clap* has 4 of the 10 letters, so it gets 400 of the 1,000 ms, starting at 200 and ending at 600. Answering 400 (A) gives the duration and forgets the start. A half-and-half split gives 700 (C), which ignores spelling. Giving *Clap* the larger share, meant for *loudly*, gives 800 (D).

    **Concept Tested:** Spelling-Based Timing

    **See:** [Spelling-Based Timing](index.md#spelling-based-timing)

---

#### 9. You have 60 finished clips and their scripts, and want to find takes with wrong or missing words. Which tool fits, and why?

<div class="upper-alpha" markdown>
1. A forced aligner, because it rejects any word that was never said
2. Spelling-based timing, because it compares the letters with the sound
3. Model-reported times, because they always match the finished audio
4. A speech recognizer, because it can disagree with your script
</div>

??? question "Show Answer"
    The correct answer is **D**. A recognizer writes down what it hears, so comparing its text with each script exposes a mumbled or trimmed word. A forced aligner accepts whatever script it is given (A). Spelling-based timing never listens (B). Model-reported times describe the model's plan and match the script exactly (C), even when the sound does not. Recognizers err too, so check each mismatch.

    **Concept Tested:** Speech Recognition Timing

    **See:** [Speech Recognition Timing](index.md#speech-recognition-timing)

---

#### 10. A tool's word starts differ from your hand-marked times by +60, -55, and +10 ms. What does this pattern tell you?

<div class="upper-alpha" markdown>
1. The errors are consistent, so subtracting one number fixes them
2. The errors nearly cancel, so the tool is accurate enough as is
3. The errors are scattered, so no single correction will help
4. The errors prove that the script does not match the recording
</div>

??? question "Show Answer"
    The correct answer is **C**. Some times are late and one is early by a similar amount, so shifting everything helps one word and hurts another. A consistent lean, such as +48, +50, +46, would justify subtraction (A). Averaging with signs hides real error (B), which is why mean error uses absolute values. Three scattered differences cannot prove a wrong script (D).

    **Concept Tested:** Alignment Accuracy

    **See:** [Alignment Accuracy](index.md#alignment-accuracy)

---
