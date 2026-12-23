# Quiz: Giving Each Mascot Its Own Voice

Test your understanding of voice design, cloning, consent, disclosure, and choosing takes with these review questions.

---

#### 1. According to the chapter, what kind of speech model is Chatterbox Turbo?

<div class="upper-alpha" markdown>
1. A paid hosted service that returns word times with every line
2. An open MIT-licensed model that can speak in a sample's voice
3. A preset-only model that readers download in their browsers
4. An image-to-video model that draws a character while it talks
</div>

??? question "Show Answer"
    The correct answer is **B**. Chatterbox Turbo is an open model from Resemble AI, released under an MIT license, that speaks a line of text in the voice of a reference sample. It reports no word times (A), so an aligner supplies them. It runs on the author's computer, so readers download none of it (C). Drawing a talking character (D) describes Seedance.

    **Concept Tested:** Chatterbox Turbo Model

    **See:** [Chatterbox Turbo Model](index.md#chatterbox-turbo-model)

---

#### 2. What is an audio watermark?

<div class="upper-alpha" markdown>
1. A spoken notice at the start of a clip saying it was made by AI
2. A line of metadata that lists the model and the voice settings
3. A faint tone that listeners learn to recognize as synthetic
4. A hidden signal that software can detect and people cannot hear
</div>

??? question "Show Answer"
    The correct answer is **D**. An audio watermark is hidden in the sound itself, marking it as made by a particular system. Chatterbox adds one called PerTh. A spoken notice (A) is a form of disclosure, and listeners can hear it. A metadata line (B) sits beside the sound, not inside it. A tone people learn to recognize (C) would be audible, which defeats the point.

    **Concept Tested:** Audio Watermarks

    **See:** [Audio Watermarks](index.md#audio-watermarks)

---

#### 3. A cloned voice says the word "pivot," which was never spoken in the reference sample. How is that possible?

<div class="upper-alpha" markdown>
1. The model combines the voice from the sample with its general speech training
2. The model splices together pieces of the sample until they sound like the word
3. The model retrains itself on the sample before it can say any new word
4. The model asks the speaker to record each missing word before it continues
</div>

??? question "Show Answer"
    The correct answer is **A**. The model condenses the sample into numbers describing the voice, often called a speaker embedding, and uses them to color speech it already knows how to produce. It does not cut and paste recordings (B). Zero-shot cloning needs no retraining (C). No extra recordings are requested (D), which is convenient and also why consent matters so much.

    **Concept Tested:** Voice Cloning

    **See:** [Voice Cloning](index.md#voice-cloning)

---

#### 4. A book's voice was made with a model that watermarks its audio. Why should the book still disclose that the voice is synthetic?

<div class="upper-alpha" markdown>
1. The watermark is removed as soon as the file is trimmed or exported
2. The disclosure lets the browser choose the right audio format
3. The watermark helps a detector but tells a listener nothing
4. The disclosure replaces the need for consent from a cloned speaker
</div>

??? question "Show Answer"
    The correct answer is **C**. A watermark helps someone who already suspects a file and owns the right detector. A reader only hears a voice, so disclosure has to say it in words. The mark is designed to survive ordinary editing, so A is false. Disclosure has nothing to do with audio formats (B), and it never substitutes for permission from a real speaker (D).

    **Concept Tested:** Synthetic Voice Disclosure

    **See:** [Synthetic Voice Disclosure](index.md#synthetic-voice-disclosure)

---

#### 5. A mascot is described as "precise, upbeat, and patient." Which voice fits best?

<div class="upper-alpha" markdown>
1. A rumbling movie-trailer voice with slow, dramatic pauses
2. A bright voice with crisp consonants and a steady pace
3. A rapid, squealing voice that stays excited in every line
4. A soft, mumbled voice that trails off at the end of lines
</div>

??? question "Show Answer"
    The correct answer is **B**. Precise suggests crisp consonants and a steady pace, upbeat suggests a bright tone, and patient rules out rushing. A trailer rumble (A) is funny once and then distracts. A constant squeal (C) is neither patient nor restful. A mumble (D) loses precision, which is awkward for a character whose whole job is being understood.

    **Concept Tested:** Voice and Character Matching

    **See:** [Voice and Character Matching](index.md#voice-and-character-matching)

---

#### 6. You are writing a voice description for a tortoise mascot. Which entry is strongest?

<div class="upper-alpha" markdown>
1. Low and unhurried, calm, with a dry sense of humor
2. A fun and interesting voice that readers will enjoy
3. Just like the narrator from a well-known nature series
4. Not annoying, not boring, and not too much of anything
</div>

??? question "Show Answer"
    The correct answer is **A**. It names qualities a model can act on and a listener can check, and it copies nobody. "Fun and interesting" (B) could mean almost anything. Asking for a well-known narrator (C) requests a real person's voice, which the chapter rules out. A list of things to avoid (D) never says what to make, leaving the tortoise speechless in principle.

    **Concept Tested:** Voice Description

    **See:** [Voice Description](index.md#voice-description)

---

#### 7. A candidate reference clip is 10 seconds of one cheerful voice, with soft music underneath. What should you conclude?

<div class="upper-alpha" markdown>
1. Accept it, because the model ignores everything except speech
2. Accept it, because 10 seconds is the recommended length
3. Reject it, because a sample must run for at least a minute
4. Reject it, because the model may copy the music as well
</div>

??? question "Show Answer"
    The correct answer is **D**. A good sample holds one voice with no music, effects, or second speaker, since whatever is wrong with the master copy gets copied too. A model cannot be trusted to ignore background sound (A). The length is fine (B), but length alone does not make a sample clean. No minute is required (C): more than 5 seconds is enough, and about 10 is recommended.

    **Concept Tested:** Reference Voice Sample

    **See:** [Reference Voice Sample](index.md#reference-voice-sample)

---

#### 8. A colleague says, "Sure, use my voice" for your beaver mascot. What is the main gap in this permission?

<div class="upper-alpha" markdown>
1. A spoken yes is enough, but only if the clips are less than a minute
2. Permission is needed only when the colleague's name appears in the book
3. It does not say what the model may say, where, or for how long
4. It covers any new line in any project, so nothing further is needed
</div>

??? question "Show Answer"
    The correct answer is **C**. "Use my voice" may cover one recording, but not a model that can say anything in that voice for years. Written consent should name the projects, duration, new lines, how to withdraw, and pay or credit. Clip length (A) changes nothing. A voice identifies someone even without a name (B). Reading the remark as unlimited permission (D) is exactly the mistake.

    **Concept Tested:** Voice Cloning Consent

    **See:** [Voice Cloning Consent](index.md#voice-cloning-consent)

---

#### 9. Four takes of one line are ready. Which one do you keep?

<div class="upper-alpha" markdown>
1. All words correct and clearly said, stress on the key word, warm mood
2. Wonderfully warm mood, but the last word is cut off partway
3. All words correct, but one of them is mispronounced
4. All words correct and clearly said, but stress on an unimportant word
</div>

??? question "Show Answer"
    The correct answer is **A**. Listen in order, checking words, pronunciation, stress, mood, and consistency of character, and reject at the first failure. A clipped word (B) fails the very first test, however lovely the mood. A mispronunciation (C) fails the second, and misplaced stress (D) fails the third. Save the winner and run every later step on that exact file.

    **Concept Tested:** Multiple Voice Takes

    **See:** [Multiple Voice Takes](index.md#multiple-voice-takes)

---

#### 10. You find a speech model whose weights you can download for free. What must you check before publishing its audio?

<div class="upper-alpha" markdown>
1. Only the code license, since it automatically covers the weights and voices
2. The licenses of the code, the weights, and the voices, one by one
3. Nothing more, since a free download always permits commercial use
4. Only the file size, since smaller models carry fewer restrictions
</div>

??? question "Show Answer"
    The correct answer is **B**. Code, trained weights, and individual voices can carry different licenses, so each needs a look. A code license does not automatically reach the weights (A). Some downloadable weights allow only research or non-commercial use (C), so "I could download it" is not "I may publish with it." Size says nothing about legal terms (D).

    **Concept Tested:** AI Model Licenses

    **See:** [AI Model Licenses](index.md#ai-model-licenses)

---
