# Quiz: Digital Audio Basics

Test your understanding of sound waves, sampling, loudness, and small speech files with these review questions.

---

#### 1. Why does the s in Slate disappear first when a system is too slow to follow fast changes?

<div class="upper-alpha" markdown>
1. An s is far louder than any vowel, so it overloads the system
2. An s is made by the lips, which a microphone cannot detect
3. An s buzzes at a lower frequency than the voice itself does
4. An s has far higher frequencies, so its cycles are very short
</div>

??? question "Show Answer"
    The correct answer is **D**. Vowels and the voice's buzz sit low, while s sits high, roughly 3,000 to 10,000 Hz, with cycles that are a fraction of a millisecond long. A system that cannot follow them loses the s, and "Slate" becomes "late." The s is quiet, not loud (A), it is not a lip sound (B), and C has the frequencies backward.

    **Concept Tested:** Sound Waves

    **See:** [Sound Waves](index.md#sound-waves)

---

#### 2. Two vowels, as in see and saw, produce almost identical outlines on a waveform. What does this tell you about driving a mouth from it?

<div class="upper-alpha" markdown>
1. The recording is clipped, so both vowels were flattened
2. It can time the mouth, but it cannot choose the right shape
3. The two vowels are the same phoneme and need one shape
4. It can choose shapes, but it cannot show when pauses occur
</div>

??? question "Show Answer"
    The correct answer is **B**. A waveform shows how much sound there is and when, not which sound it is. A loudness-driven mouth therefore opens at sensible times with wrong shapes. Matching outlines do not imply clipping (A), which looks like trimmed flat tops, or a shared phoneme (C). Pauses show clearly as flat lines, so D has it backward.

    **Concept Tested:** Waveforms

    **See:** [Waveforms](index.md#waveforms)

---

#### 3. Speech has useful sound up to about 10 kHz. Which sample rate is the smallest in this list that keeps it all?

<div class="upper-alpha" markdown>
1. 8 kHz
2. 16 kHz
3. 24 kHz
4. 48 kHz
</div>

??? question "Show Answer"
    The correct answer is **C**. A sample rate stores frequencies only up to half its value, so 10 kHz needs more than 20 kHz of sampling. At 24 kHz the limit is 12 kHz. The 8 kHz and 16 kHz rates stop at 4 kHz and 8 kHz. A 48 kHz rate works but is not the smallest, and it doubles the numbers for detail the voice barely contains.

    **Concept Tested:** Sample Rate

    **See:** [Sample Rate](index.md#sample-rate)

---

#### 4. Why does a very low bit depth hurt quiet sounds most?

<div class="upper-alpha" markdown>
1. They use only a few levels, so rounding error swamps them
2. They contain higher frequencies than loud sounds do
3. They are sampled less often than loud sounds are
4. They are pushed past the ceiling and are clipped flat
</div>

??? question "Show Answer"
    The correct answer is **A**. Bit depth sets how many heights can be stored. A quiet wave moves across only the bottom few levels, so rounding distorts it badly, and it may round to zero and vanish. Frequency content (B) and sampling frequency (C) depend on other things. Clipping (D) is what happens to sounds that are too loud, not too quiet.

    **Concept Tested:** Bit Depth

    **See:** [Bit Depth](index.md#bit-depth)

---

#### 5. How large is 10 seconds of uncompressed mono audio at 24 kHz and 16 bits?

<div class="upper-alpha" markdown>
1. 240,000 bytes, or about 240 KB
2. 3,840,000 bytes, or about 3.84 MB
3. 480,000 bytes, or about 480 KB
4. 960,000 bytes, or about 960 KB
</div>

??? question "Show Answer"
    The correct answer is **C**. Multiply sample rate by bytes per sample, channels, and seconds: 24,000 x 2 x 1 x 10 = 480,000 bytes. A forgets that 16 bits are two bytes. B uses 16 bytes per sample, treating bits as bytes. D doubles the result, as if the file were stereo. One clapperboard needs only one channel.

    **Concept Tested:** Uncompressed Audio

    **See:** [Uncompressed Audio](index.md#uncompressed-audio)

---

#### 6. How does lossy audio compression make a speech file so much smaller?

<div class="upper-alpha" markdown>
1. It discards detail that listeners are unlikely to hear
2. It packs every sample so that all of them can be restored
3. It plays the file faster so that it lasts fewer seconds
4. It removes every consonant and keeps only the vowels
</div>

??? question "Show Answer"
    The correct answer is **A**. A lossy encoder uses facts about hearing, such as masking, in which a loud sound hides quieter ones nearby, and spends its bits on what is audible. Restoring every sample (B) is lossless compression. The clip keeps its duration (C). Consonants suffer first under heavy compression but are not deliberately removed (D), which would leave Slate sounding rather gooey.

    **Concept Tested:** Lossy Audio Compression

    **See:** [Lossy Audio Compression](index.md#lossy-audio-compression)

---

#### 7. A mascot line lasts 20 seconds and is encoded at 24 kbps. About how large is the file?

<div class="upper-alpha" markdown>
1. 480 KB
2. 6 KB
3. 160 KB
4. 60 KB
</div>

??? question "Show Answer"
    The correct answer is **D**. Kilobytes equal kbps times seconds divided by 8, so 24 x 20 / 8 = 60 KB. A forgets to divide by 8, treating kilobits as kilobytes. B slips a decimal place. C is the size you would get at 64 kbps, not 24. Sample rate does not enter this calculation once the bit rate is fixed.

    **Concept Tested:** Audio Bit Rate

    **See:** [Audio Bit Rate](index.md#audio-bit-rate)

---

#### 8. Which format does the chapter name as the normal choice for sound inside an MP4 video?

<div class="upper-alpha" markdown>
1. MP3
2. AAC
3. FLAC
4. PCM
</div>

??? question "Show Answer"
    The correct answer is **B**. AAC came after MP3, usually sounds better at the same bit rate, and is the normal choice for audio in MP4 video. MP3 (A) is the older format that plays practically everywhere. FLAC (C) is lossless compression suited to archiving masters. PCM (D) is uncompressed audio, usually stored in a WAV file and far bulkier.

    **Concept Tested:** MP3 and AAC Formats

    **See:** [MP3 and AAC Formats](index.md#mp3-and-aac-formats)

---

#### 9. Two takes both peak at -3 dBFS, yet listeners say the second is too quiet except for one shout. What explains this?

<div class="upper-alpha" markdown>
1. The second take has a lower sample rate than the first
2. The peak meter is broken, since equal peaks mean equal loudness
3. The second take clipped, which always makes a voice sound quieter
4. Loudness reflects average energy, which one tall peak does not raise
</div>

??? question "Show Answer"
    The correct answer is **D**. Peak level is only the highest point of the waveform, while loudness reflects energy averaged over time. One loud "Action!" can set the peak while the rest is a murmur. Sample rate (A) limits frequencies, not level. B is the very assumption the example disproves. Clipping (C) is harsh crackle at the ceiling, and -3 dBFS is below it.

    **Concept Tested:** Loudness

    **See:** [Loudness](index.md#loudness)

---

#### 10. What order does the chapter recommend for fixing background noise?

<div class="upper-alpha" markdown>
1. Use software first, then move the microphone, then remove the cause
2. Raise the volume, then trim the silence, then compress the file
3. Remove the cause, then move closer to the microphone, then use software
4. Move farther from the microphone, then clip the peaks, then re-record
</div>

??? question "Show Answer"
    The correct answer is **C**. Start by removing the noise source, then get closer to the microphone, and only then reach for software filters, using the lightest setting that helps. A reverses the order and risks a watery, robotic sound. Raising volume (B) raises the noise too. Moving farther away (D) weakens the voice against the refrigerator, which then gets top billing.

    **Concept Tested:** Background Noise

    **See:** [Background Noise](index.md#background-noise)

---
