# Quiz: Lip Syncing

Test your understanding of visemes, mouth shapes, blending, and the rules that make a talking mouth believable with these review questions.

---

#### 1. Every mouth drawing looks right when viewed alone, but each shape appears about a quarter second after its sound. Which part of the lip-sync chain is the likeliest fault?

<div class="upper-alpha" markdown>
1. The artwork for the nine mouth shapes
2. The table that maps phonemes to shapes
3. The wording of the script that was spoken
4. The times used to build the mouth timeline
</div>

??? question "Show Answer"
    The correct answer is **D**. The chapter's chain runs from recording to phoneme times, shapes, timeline, and drawing. A steady delay points at timing: the measured times, or how the timeline applies them. Bad artwork (A) would look wrong however punctual it was. A mapping error (B) shows the wrong shape, not a late one. The script's wording (C) cannot delay every shape equally.

    **Concept Tested:** Lip Sync

    **See:** [Lip Sync](index.md#lip-sync)

---

#### 2. Why do *P*, *B*, and *M* share a single viseme?

<div class="upper-alpha" markdown>
1. They are spelled with letters that have similar rounded outlines
2. They look alike, with lips closed, though they sound different
3. They last exactly the same number of milliseconds in speech
4. They sound identical, so listeners cannot tell them apart
</div>

??? question "Show Answer"
    The correct answer is **B**. A viseme is what viewers see. All three start with the same closed lips, while breath, buzz, and nasal airflow stay invisible. Letter outlines (A) have nothing to do with mouths, and their lengths vary (C). They do sound different (D), which is why *pat*, *bat*, and *mat* are three words even though a silent mirror cannot tell.

    **Concept Tested:** Visemes

    **See:** [Visemes](index.md#visemes)

---

#### 3. Why should you draw one mouth and edit it into the others, instead of drawing nine separate mouths?

<div class="upper-alpha" markdown>
1. Separate drawings would make the voice file much larger to download
2. Edited mouths need no phoneme times to know when to appear
3. Matching paths with the same commands and points can blend smoothly
4. A single drawing lets one mouth shape stand for every phoneme
</div>

??? question "Show Answer"
    The correct answer is **C**. Blending works by averaging matching numbers, so each path needs the same commands and the same number of points in the same order. Drawings have no effect on audio size (A), and every shape still needs a time (B). Editing a master still produces several distinct shapes (D); one shape for every sound would be a very dull conversation.

    **Concept Tested:** Mouth Shapes

    **See:** [Mouth Shapes](index.md#mouth-shapes)

---

#### 4. Using the nine-shape chart and the chapter's mapping, which shapes does the word *move* (M UW1 V) produce?

<div class="upper-alpha" markdown>
1. A, F, G
2. A, E, G
3. X, F, B
4. A, F, B
</div>

??? question "Show Answer"
    The correct answer is **A**. *M* maps to A, closed lips. The stress digit is removed from UW1, and UW maps to F, the pucker. *V* maps to G, upper teeth on lower lip. E (B) is the slightly rounded shape for sounds such as AO and ER. X (C) is for silence, not *M*. B (D) is the fallback, but *V* has its own entry.

    **Concept Tested:** Phoneme-to-Viseme Mapping

    **See:** [Phoneme-to-Viseme Mapping](index.md#phoneme-to-viseme-mapping)

---

#### 5. In the nine-shape mouth chart, which sounds use shape G, upper teeth on lower lip?

<div class="upper-alpha" markdown>
1. F and V
2. M, B, and P
3. UW and W
4. AA
</div>

??? question "Show Answer"
    The correct answer is **A**. Shape G puts the upper teeth on the lower lip, as in *fan*. *M*, *B*, and *P* (B) use A, with lips pressed closed. UW and W (C) use F, the pucker, which has nothing to do with the sound *F*. AA (D) uses D, the wide-open shape. The chart letters are only labels, and everyone is caught by that once.

    **Concept Tested:** Nine-Shape Mouth Chart

    **See:** [Nine-Shape Mouth Chart](index.md#nine-shape-mouth-chart)

---

#### 6. What is the rest mouth, shape X?

<div class="upper-alpha" markdown>
1. The pressed closed lips used for M, B, and P
2. The wide opening used for the loudest vowel
3. The slightly open shape used for most consonants
4. The relaxed closed face shown during silence
</div>

??? question "Show Answer"
    The correct answer is **D**. Shape X is what the character shows when silent, including before Play is pressed, so it carries personality. The pressed lips (A) are shape A, which looks like effort. The wide opening (B) is shape D, and the slightly open consonant shape (C) is B. A clip that ends on A looks as though Slate is holding back one more word.

    **Concept Tested:** Rest Mouth

    **See:** [Rest Mouth](index.md#rest-mouth)

---

#### 7. How does mouth shape blending, as described in the chapter, move from one shape to the next?

<div class="upper-alpha" markdown>
1. It averages all nine shapes, weighted by how loud the voice is
2. It holds a shape, then travels to the next just before it is due
3. It switches instantly at the moment each sound starts to be heard
4. It starts moving toward the next shape as soon as one appears
</div>

??? question "Show Answer"
    The correct answer is **B**. The current shape is held, then the mouth travels to the next during a short window of about 75 ms, ending when that shape should arrive. Averaging many shapes (A) gives a permanent soft oval. Instant switching (C) is not blending. Drifting from the start (D) would rarely let a shape be seen clearly, and closures would suffer most.

    **Concept Tested:** Mouth Shape Blending

    **See:** [Mouth Shape Blending](index.md#mouth-shape-blending)

---

#### 8. Stepping through "Big bubbles move very fast" frame by frame, you count three groups of fully closed frames. What is the most likely problem?

<div class="upper-alpha" markdown>
1. The sentence has three closing sounds, so the animation is correct
2. The mouth lead is too long, so every shape arrives a little early
3. One short closure in the line was smoothed away or merged
4. The rest mouth differs from the mouth painted on the still picture
</div>

??? question "Show Answer"
    The correct answer is **C**. The line needs four closures: *Big*, two in *bubbles*, and *move*. Three means one vanished, probably the second *b* in *bubbles*, squeezed between vowels. So A miscounts. A long lead (B) shifts shapes without removing one. A mismatched rest mouth (D) causes a twitch when Play is pressed, not a missing closure in mid-sentence.

    **Concept Tested:** Lip Closure Rule

    **See:** [Lip Closure Rule](index.md#lip-closure-rule)

---

#### 9. A vowel (shape C) starts only 50 ms before a *V* (shape G), and the minimum shape duration is 70 ms. What should the timeline do?

<div class="upper-alpha" markdown>
1. Show both shapes for 25 ms each, so that nothing is left out
2. Keep the vowel and drop the V, since vowels are louder
3. Delay the audio until both shapes have had 70 ms each
4. Give the space to G, since lip shapes outrank vowel shapes
</div>

??? question "Show Answer"
    The correct answer is **D**. Lip shapes (A, F, G) win over vowels, and vowels win over teeth (B). G takes the space, and nobody misses the vowel because the ear supplies it. Two 25 ms flashes (A) would flicker. Dropping the *V* (B) removes a landmark that viewers check. The audio is never shifted to suit the mouth (C).

    **Concept Tested:** Minimum Shape Duration

    **See:** [Minimum Shape Duration](index.md#minimum-shape-duration)

---

#### 10. A clip has a 300 ms silence after "Now," and a 50 ms gap between "press" and "play." What should the mouth do?

<div class="upper-alpha" markdown>
1. Close to X after "Now," and go straight from "press" to "play"
2. Close to X in both places, since each one is a gap in the sound
3. Hold the last shape in both places until the next sound begins
4. Stay open after "Now," and close to X between "press" and "play"
</div>

??? question "Show Answer"
    The correct answer is **A**. A silence of 180 ms or more is a real pause, so the mouth relaxes to X. A gap under about 120 ms is ignored. Closing for every tiny gap (B) makes the mouth chatter. Holding through 300 ms (C) leaves Slate hanging open as if interrupted. D gets both backwards, which takes real commitment.

    **Concept Tested:** Silence Mouth Closing

    **See:** [Silence Mouth Closing](index.md#silence-mouth-closing)

---
