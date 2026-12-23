# Quiz: Generating Speech with AI

Test your understanding of text-to-speech models, voices, and scripts written for the ear with these review questions.

---

#### 1. A clip reads "1080p" as "one zero eight zero p." Which step failed, and what is the fix?

<div class="upper-alpha" markdown>
1. Cleaning the text; write "ten eighty p" in the spoken text
2. Planning the performance; add commas around the number
3. Making the sound; switch to a voice with a higher pitch
4. Finding the sounds; increase the sample rate of the audio
</div>

??? question "Show Answer"
    The correct answer is **A**. Text normalization, the cleaning step, turns numbers and symbols into words, so writing them out yourself removes the guesswork. Commas (B) shape pauses, not how digits are read. A different voice (C) will cheerfully recite the same digits. Sample rate (D) affects which frequencies are stored and has nothing to do with choosing words.

    **Concept Tested:** Text-to-Speech

    **See:** [Text-to-Speech](index.md#text-to-speech)

---

#### 2. In the common two-part design of a neural speech model, what does the vocoder do?

<div class="upper-alpha" markdown>
1. It turns written words into a list of phonemes
2. It decides how long each phoneme should last
3. It turns a spectrogram into a sound waveform
4. It turns phonemes into a picture of frequencies
</div>

??? question "Show Answer"
    The correct answer is **C**. The acoustic model turns phonemes into a spectrogram, and the vocoder turns that picture into a waveform. Converting words to phonemes (A) uses a dictionary and grapheme-to-phoneme rules. Sound lengths (B) come from a duration predictor, handy for lip sync. D describes the acoustic model, which is the other half of the pair.

    **Concept Tested:** Neural Speech Models

    **See:** [Neural Speech Models](index.md#neural-speech-models)

---

#### 3. A textbook with 60 short lines will be revised for years, and some practice lines name students. Which choice fits best, and why?

<div class="upper-alpha" markdown>
1. Hosted, because a company can never withdraw or change a voice
2. Local, because the voice stays the same and the text stays with you
3. Hosted, because the published page must call the service to play
4. Local, because a local model always sounds better than a hosted one
</div>

??? question "Show Answer"
    The correct answer is **B**. Saved model files keep the same voice year after year, and text containing names never leaves your computer. Hosted voices may change or be withdrawn (A). The published page only plays a saved audio file, never a speech service (C). Local quality is good and improving, but not always better (D).

    **Concept Tested:** Local and Hosted Models

    **See:** [Local and Hosted Models](index.md#local-and-hosted-models)

---

#### 4. What is the purpose of a Python virtual environment?

<div class="upper-alpha" markdown>
1. It runs a script on a hosted server in place of your computer
2. It translates a Python script so that a browser can run it
3. It makes a neural model generate speech on the GPU
4. It keeps each project's packages in their own separate folder
</div>

??? question "Show Answer"
    The correct answer is **D**. Speech tools often need different versions of the same package, so a virtual environment gives each project its own folder, much as node_modules does in JavaScript. It does not send code to a server (A), convert Python for the browser (B), or choose a processor (C). It mainly keeps one project's upgrade from toppling another.

    **Concept Tested:** Python Script Basics

    **See:** [Python Script Basics](index.md#python-script-basics)

---

#### 5. A laptop takes 10 seconds to generate a 5-second line. What is its real-time factor, and what does it mean?

<div class="upper-alpha" markdown>
1. 2, which means generation is slower than speaking
2. 0.5, which means generation is faster than speaking
3. 2, which means the voice will play at double speed
4. 50, which means readers wait 50 seconds to listen
</div>

??? question "Show Answer"
    The correct answer is **A**. Real-time factor is processing time divided by audio length, so 10 / 5 = 2, and anything above 1 is slower than speaking. B divides the wrong way round. The factor describes generation, not playback speed (C). D multiplies the two numbers, and readers never wait anyway, since the audio is made while building the book.

    **Concept Tested:** CPU and GPU Processing

    **See:** [CPU and GPU Processing](index.md#cpu-and-gpu-processing)

---

#### 6. Why does writing for the ear favor one idea per sentence?

<div class="upper-alpha" markdown>
1. Speech models cannot read any sentence longer than 14 words
2. Short sentences make the audio file use a lower sample rate
3. Long sentences force the mascot to use a different preset voice
4. A listener cannot look back and must hold the words in memory
</div>

??? question "Show Answer"
    The correct answer is **D**. A reader can reread a tangled sentence, but a listener hears it once, in order, and has to keep it in mind, which adds cognitive load. The 8 to 14 word range is advice for listeners, not a model limit (A). Sentence length changes neither the sample rate (B) nor the voice (C).

    **Concept Tested:** Writing for the Ear

    **See:** [Writing for the Ear](index.md#writing-for-the-ear)

---

#### 7. A small model offers no emotion settings. Which text is most likely to give a warning clip a careful, not cheerful, reading?

<div class="upper-alpha" markdown>
1. "Ooh, you get to check the pivot first!"
2. "Great news! Check out that amazing pivot!"
3. "Wait. Check the pivot first."
4. "Hooray! Now you can check the pivot!"
</div>

??? question "Show Answer"
    The correct answer is **C**. With such a model, words and punctuation are the controls. The one-word opening creates a pause, and the plain verb keeps the energy low. The exclamation marks and party words in A, B, and D invite an excited reading, so Slate would sound as if the loose pivot had just won a prize.

    **Concept Tested:** Voice Emotion

    **See:** [Voice Emotion](index.md#voice-emotion)

---

#### 8. What is the main drawback of choosing a preset voice for your mascot?

<div class="upper-alpha" markdown>
1. It changes its sound every time you generate a line
2. Other people can choose it, so it is not uniquely yours
3. It works only if you record a sample of your own voice
4. It can speak only the lines that came with the model
</div>

??? question "Show Answer"
    The correct answer is **B**. Preset voices are ready-made, chosen by name, quick to start with, and consistent. Because anyone can pick them, your mascot may share a voice with a stranger's beaver. Consistency is a strength, so A is wrong. No recording of yourself is needed (C), and a preset voice reads whatever text you give it (D).

    **Concept Tested:** Preset Voices

    **See:** [Preset Voices](index.md#preset-voices)

---

#### 9. A tip clip beside a pivot diagram simply reads the paragraph above it aloud. Which revision best follows the three-beat shape?

<div class="upper-alpha" markdown>
1. Read the paragraph at a faster rate so that the clip is shorter
2. Add the figure number, the definition, and two related warnings
3. Ask if the arm spins, say to move the pivot, then point to the diagram
4. Open with a greeting, tell a short story, and end with a second story
</div>

??? question "Show Answer"
    The correct answer is **C**. A clip script has a hook, one point, and a handoff back to the page, so it adds a diagnosis and an action instead of repeating the text. Faster reading (A) keeps the redundancy. Extra items (B) pile several ideas into seconds. Stories (D) supply no point, and Slate would still be talking when the reader has moved on.

    **Concept Tested:** Mascot Clip Scripts

    **See:** [Mascot Clip Scripts](index.md#mascot-clip-scripts)

---

#### 10. Which feature makes the Kokoro speech model especially useful for this book's mascot clips?

<div class="upper-alpha" markdown>
1. It reports when each word starts and ends
2. It can clone any new voice from a sample
3. It runs only on a company's hosted servers
4. It returns mouth drawings for each phoneme
</div>

??? question "Show Answer"
    The correct answer is **A**. Kokoro chooses the sound durations itself, so it can report word start and end times with no extra tool. It cannot clone a new voice (B). It is a small open model that runs on an ordinary laptop without a GPU (C). It produces audio and timing, not artwork (D); drawing the mouth remains your job.

    **Concept Tested:** Kokoro Speech Model

    **See:** [Kokoro Speech Model](index.md#kokoro-speech-model)

---
