---
title: "Digital Audio Basics"
description: "Explains how sound becomes digital data, how to measure loudness, and how to compress speech into small files that still sound clear."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 13:02:22"
version: 1.11
---

# Digital Audio Basics

## Summary

This chapter explains how sound becomes digital data, how to measure loudness, and how to compress speech into small files that still sound clear. It covers waveforms, sample rate, bit depth, background noise, and common audio formats, using FFmpeg for conversion. After this chapter, students will be able to prepare a clean, evenly loud speech recording and choose a format and bit rate that suit a school network.

## Concepts Covered

This chapter covers the following 17 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Sound Waves | 461 |
| Waveforms | 460 |
| Sample Rate | 97 |
| Bit Depth | 107 |
| Audio Channels | 4 |
| Audio Peaks and Clipping | 10 |
| Loudness | 31 |
| Loudness Units | 9 |
| Background Noise | 26 |
| Silence Trimming | 16 |
| Uncompressed Audio | 96 |
| Lossy Audio Compression | 70 |
| Audio Bit Rate | 69 |
| Opus Audio Format | 4 |
| MP3 and AAC Formats | 64 |
| Speech Bit Rate Selection | 3 |
| FFmpeg Audio Conversion | 6 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)

---

!!! mascot-welcome "Now Hear This"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    You have done the picture. Now comes the half of me that goes *clap*. By the end of this chapter you can take a raw recording, clean it up, and shrink it to a file that a slow school network barely notices. Sound and picture, together!

A mascot's voice is usually the largest thing in a clip. The rig is downloaded once, but every new line needs new audio. Knowing what is inside a sound file tells you what you can throw away without anyone hearing it leave.

## Sound You Can Draw

### Sound Waves

A **sound wave** is a pattern of pressure changes traveling through air. Something vibrates, such as a vocal fold or a loudspeaker cone. It pushes nearby air together, then lets it spread apart, and that disturbance passes outward. The air itself mostly stays put. When the pattern reaches an ear, it moves the eardrum the same way.

Two properties describe a simple wave:

- **Frequency** is how many cycles happen each second, measured in **hertz** (Hz). We hear higher frequency as higher pitch.
- **Amplitude** is how large the pressure change is. We hear larger amplitude as louder.

| Sound | Main frequencies, roughly | What it does |
|---|---|---|
| Buzz of an adult voice | 80 to 250 Hz | Gives the voice its pitch |
| Vowels | up to about 3,000 Hz | Makes *ee* differ from *ah* |
| *s*, *f*, and *sh* | about 3,000 to 10,000 Hz | Makes speech crisp |
| Limit of young human hearing | about 20,000 Hz | Nothing above this is audible |

These ranges vary between speakers. The pattern is what matters: vowels sit low and carry most of the energy, while consonants such as *s* sit high and are quiet.

**Worked example: how long is one cycle?** The time for one cycle, the **period**, is one divided by the frequency:

\[ T = \frac{1}{f} \]

A voice buzzing at 200 Hz has a period of \(1/200 = 0.005\) seconds, or 5 milliseconds. An *s* with energy at 8,000 Hz has cycles of 0.125 milliseconds. So a recording must track changes that happen 40 times faster for the *s* than for the buzz. If a system is too slow to follow the fast ones, the *s* disappears first and "Slate" becomes "late."

**Worked example: sound takes time to arrive.** Sound travels about 343 meters a second in air at room temperature. A student 7 meters from the classroom speaker hears it about \(7/343 = 0.020\) seconds late, while the light from the screen arrives at once. That is a 20 millisecond lip-sync error made by the room, before your software has done anything. Remember it when someone at the back says the mouth is early. They may be right, and it may not be your fault.

A pure tone has a single frequency. Speech never does. A sung *ah* contains the buzz of the vocal folds plus many higher frequencies called **overtones**, and the shape of the mouth decides which are strong. That is the link between this chapter and [Chapter 10](../10-sounds-of-speech/index.md): the mouth shape you draw is the reason the vowel sounds as it does.

### Waveforms

A **waveform** is a graph of sound over time. Time runs left to right. The height shows the air pressure at that instant, above or below a center line that stands for silence. Every audio editor shows one, and you will learn to read words from it.

A single cycle is far too narrow to see when a whole sentence fits on the screen. What you see instead is an outline, called the **envelope**, showing where the sound is loud or quiet.

| What you see | What it usually is |
|---|---|
| Flat line | Silence |
| Tall, wide block | A vowel |
| Low, fuzzy band | *s*, *f*, or *sh* |
| Tiny gap, then a sharp spike | *p*, *t*, or *k*: lips or tongue block the air, then release it |
| Flat top and bottom, as if trimmed | Damage from recording too loudly |

**Worked example: read "Hi, Slate" from its picture.** The times below are illustrative, and match the example in [Chapter 10](../10-sounds-of-speech/index.md).

```text
         hhIIIIiii             sss l EEEEE  t
 0.0 ____/███████\_____________░░░/███████\_|__  1.0 s
      ↑ vowel of "hi"    ↑ pause ↑ s  ↑ vowel  ↑ t
```

The tallest blocks are the two vowels. The low fuzz before the second is the *s*. The gap from 0.30 to 0.45 seconds is the pause at the comma. You can already tell where the mouth should close: in the gap, and briefly at the end.

**Worked example: find the closed lips.** In a recording of "big bubbles," each *b* appears as a dip just before a vowel, because closed lips block the sound. Three *b* sounds give three dips. If your mouth timeline shows closures somewhere else, trust the waveform and look for the mistake in the timeline.

A waveform does not show everything. It shows *how much* sound there is, not *which* sound. A vowel of *see* and a vowel of *saw* can have the same outline. This is why a mouth driven only by loudness opens at sensible times with the wrong shapes. Finding which sound happens when takes alignment, in [Chapter 14](../14-timing-speech-and-gestures/index.md).

!!! mascot-thinking "A Map of Loudness, Not of Letters"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Think of a waveform as a skyline seen from far away. You can count the buildings and see the gaps between them, but you cannot read the signs on the doors. Use it to check timing. Use phonemes to choose mouth shapes.

#### Diagram: Read the Skyline

<iframe src="../../sims/waveform-reader/main.html" width="100%" height="702px" scrolling="no" title="Interactive MicroSim: Read the Skyline"></iframe>

[Run Read the Skyline Fullscreen](../../sims/waveform-reader/main.html){ .md-button }

<details markdown="1">
<summary>Read the Skyline</summary>
Type: microsim
**sim-id:** waveform-reader<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/spectrum-analyzer/tree/main/docs/sims/waveform-types<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** interpret<br/>

**Learning Objective:** The learner will interpret five regions of a speech waveform by naming the kind of sound each one shows.

**Prerequisites:** waveform, envelope, vowel, stop consonant, silence (defined above and in Chapter 10).

**Evidence of Mastery:** The learner labels each region before its name is revealed. A label is correct when it matches the table. Mastery is 4 of 5 on the first attempt.

**Misconceptions:** (1) The tallest part is the most important word. (2) A waveform shows which vowel is spoken. (3) A gap always means the end of a word.

**Instructional Rationale:** Naming a region from its shape alone is interpretation, and committing before the reveal separates reading from recognizing.

**Content:** One drawn waveform of the phrase "Hi, Slate. Stop!" with five marked regions.

| Region | Shape | Correct label | Why (feedback) |
|---|---|---|---|
| 1 | Tall, wide block | Vowel | The open mouth lets the most sound out. |
| 2 | Flat line between "Hi" and "Slate" | Pause | A comma gives real silence. |
| 3 | Low, fuzzy band | Hiss, like s | Air hissing through a gap is quiet and fast. |
| 4 | Tiny gap inside "Stop", after the s | Closed for a stop | The tongue blocks the air for t before releasing it. |
| 5 | Final sharp spike after a tiny gap | Release of a stop | The lips let go of p. |

Label choices, always the same five: Vowel, Pause, Hiss, like s, Closed for a stop, Release of a stop.

**Provenance:** Illustrative waveform drawn from rules, labeled "illustrative" on screen.

**Rules:** Each region has exactly one label, and each label is used once.

**Learner Activity:** 1. The learner selects a region. 2. They choose a label. 3. The region is explained. 4. After all five, they can play the matching mouth silhouette for each region, silently.

**Feedback:** One attempt per region counts toward the score out of 5. The Why text follows each choice.

**Starting State:** The unlabeled waveform with region 1 selected. The question on screen is "What was the mouth doing here?"

**Chapter Anchors:** Vowels are the tallest blocks; s is a low fuzzy band; a stop is a gap then a spike.
</details>

## Turning Sound into Numbers

A computer stores a list of numbers, not a wave. Two choices decide how good that list is: how *often* you measure and how *finely* you measure.

### Sample Rate

A **sample** is one measurement of the wave's height at one instant. The **sample rate** is how many samples are taken each second. At 24,000 Hz, usually written 24 kHz, one second of sound becomes 24,000 numbers. It is the audio version of frame rate, only a thousand times faster.

The key rule is that to capture a frequency, you must sample more than twice as fast. Half the sample rate is called the **Nyquist frequency**, and nothing above it can be stored:

\[ f_{max} = \frac{f_{sample}}{2} \]

| Sample rate | Highest frequency kept | Typical use |
|---|---|---|
| 8 kHz | 4 kHz | Old telephone calls; *s* and *f* are hard to tell apart |
| 16 kHz | 8 kHz | Speech recognition and many aligners |
| 24 kHz | 12 kHz | Many speech models, including Kokoro |
| 44.1 kHz | 22.05 kHz | Music on CD |
| 48 kHz | 24 kHz | Video |

**Worked example: choose a rate for a mascot.** Speech has useful sound up to about 10 kHz. The rule asks for more than \(2 \times 10 = 20\) kHz, so 24 kHz is enough, and 48 kHz would double the numbers for frequencies the voice barely contains. If your speech model outputs 24 kHz, keep it. Converting up to 48 kHz makes a larger file and adds no detail, just as [enlarging a small picture](../06-tracing-pictures-to-paths/index.md) adds none.

**Worked example: what too few samples does.** Suppose a wave of 7,000 Hz is sampled at 8,000 Hz. The samples land on the wave at places that look exactly like a 1,000 Hz wave, because \(8000 - 7000 = 1000\). The high sound comes back disguised as a low one. This is called **aliasing**, and film has it too: it is why wagon wheels seem to turn backward. Good conversion tools remove the high frequencies first, so use a real converter instead of keeping every third number yourself.

Sample rate also sets your clock. The time of any sample is its index divided by the rate, so sample 36,000 at 24 kHz is exactly \(36000/24000 = 1.5\) seconds. If a program assumes the wrong rate, everything shifts. Audio made at 24 kHz and played as if it were 48 kHz finishes in half the time, an octave higher, and turns a dignified clapperboard into a chipmunk.

### Bit Depth

**Bit depth** is how many bits store each sample, and so how many different heights are possible. With \(n\) bits there are \(2^n\) levels. Rounding each sample to the nearest level adds a small error, heard as faint hiss called **quantization noise**.

| Bit depth | Levels | Range from noise to loudest, about | Sounds like |
|---|---|---|---|
| 8 | 256 | 48 dB | Audible hiss behind speech |
| 16 | 65,536 | 96 dB | Clean |
| 24 | 16,777,216 | 144 dB | Clean, with room for editing |

The range uses the **decibel** (dB), a way of comparing sizes by ratio. Each extra bit adds about 6 dB, because it doubles the number of levels, and doubling amplitude is about 6 dB:

\[ \text{dB} = 20 \log_{10}\left(\frac{A_1}{A_2}\right) \]

**Worked example: check the 6 dB rule.** With \(A_1/A_2 = 2\), \(20 \log_{10} 2 = 6.02\) dB. For 16 bits, \(16 \times 6.02 = 96.3\) dB. That is more than the difference between a quiet room and a loud shout, so 16 bits is enough to deliver any mascot's voice.

**Worked example: round a quiet sound.** Use a tiny system of 3 bits, giving 8 levels from −4 to 3. A loud wave visits all of them and is recognizable. A whisper that only moves between −0.4 and 0.4 rounds to 0 every time and vanishes. Low bit depth hurts quiet sounds most. This is also why recording too softly is a problem: you use only the bottom few levels, and turning it up later turns up the hiss as well.

Many tools hold samples as **32-bit floating point** numbers between −1.0 and 1.0 while they work. Values may briefly go past 1.0 without damage, as long as you bring them back before saving to 16 bits. That is why speech models hand Python an array of small decimals and not whole numbers.

#### Diagram: The Staircase Lab

<iframe src="../../sims/sampling-and-bit-depth-lab/main.html" width="100%" height="654px" scrolling="no" title="Interactive MicroSim: The Staircase Lab"></iframe>

[Run The Staircase Lab Fullscreen](../../sims/sampling-and-bit-depth-lab/main.html){ .md-button }

<details markdown="1">
<summary>The Staircase Lab</summary>
Type: microsim
**sim-id:** sampling-and-bit-depth-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>

**Learning Objective:** The learner will examine how sample rate and bit depth each distort a wave by predicting which setting causes three stated defects.

**Prerequisites:** sample, sample rate, Nyquist frequency, aliasing, bit depth, quantization noise (defined above).

**Evidence of Mastery:** For each of three defects the learner names the setting responsible before testing it. Mastery is 3 of 3 on the first attempt.

**Misconceptions:** (1) More bits capture higher frequencies. (2) A higher sample rate removes hiss. (3) Aliasing sounds like missing sound, not a wrong sound.

**Instructional Rationale:** Changing one setting while the other is fixed isolates each cause, which is the analysis the objective names.

**Content:** A smooth wave with its sample points and the rebuilt staircase drawn over it.

| Defect shown | Cause | Why (feedback) |
|---|---|---|
| The rebuilt wave is slower than the original | Sample rate too low | The wave is above half the sample rate, so it aliases. |
| The rebuilt wave has the right timing but blocky heights | Bit depth too low | There are too few levels to round to. |
| A quiet wave becomes a flat line | Bit depth too low | Every sample rounds to zero. |

**Provenance:** Computed by the Rules. The scale is reduced so that individual samples are visible, and the sim says so.

**Rules:** Wave frequency: min 1, max 15, step 1, default 3, unit cycles per window. Samples: min 4, max 64, step 1, default 32, unit samples per window. Bits: min 2, max 8, step 1, default 4. Amplitude: min 0.1, max 1.0, step 0.1, default 1.0. Aliasing is flagged when frequency >= samples / 2. Rounding is to the nearest of 2^bits levels, which run from -1 to one step below 1, so zero is always a level.

**Learner Activity:** 1. The learner sees a defect and picks a cause. 2. They set the controls to repair it. 3. The defect clears when the cause is fixed. 4. Free exploration follows.

**Feedback:** One attempt per defect. The Why text follows. Score out of 3.

**Starting State:** Defect 1 with frequency 15 and 20 samples. The question on screen is "Too few samples, or too few levels?"

**Chapter Anchors:** Aliasing happens above half the sample rate; low bit depth hurts quiet sounds most.
</details>

### Audio Channels

An **audio channel** is one independent stream of samples. **Mono** has one, and **stereo** has two, left and right. A single speaking character needs only mono. Stereo doubles the raw data to store the same voice twice. Browsers play a mono file through both speakers, so nothing sounds lopsided. Save stereo for the music and effects in promotional videos.

## Loud Enough, Never Too Loud

### Audio Peaks and Clipping

A **peak** is the highest point a waveform reaches. Digital audio has a hard ceiling, called **0 dBFS** (decibels relative to full scale), so peaks are written as negative numbers. **Clipping** happens when the sound would go past the ceiling. The tops are cut off flat, and you hear a harsh crackle. The missing shape is gone, and turning the volume down afterward only gives you quieter crackle.

Leave **headroom**, a gap between the loudest peak and the ceiling. For a finished clip, keep peaks at or below about −1.5 dBFS, which also leaves room for the small overshoots that compression adds.

**Worked example.** A recording peaks at −9 dBFS and you want −1.5. You may raise it by \(-1.5 - (-9) = 7.5\) dB. As a multiplier, that is \(10^{7.5/20} = 2.37\). Raise it by 12 dB instead and the peaks would need to reach +3, so everything above the ceiling is flattened. The voice gets louder, and so does the complaint box.

### Loudness

**Loudness** is how strong a sound seems to a listener. It is not the same as peak level. A single click can have a very high peak and hardly seem loud, while a steady voice with lower peaks fills the room. Ears respond to average energy over time, and they are more sensitive to the middle frequencies where speech sits.

This matters because mascots appear in sequence. If Chapter 3's clip is much louder than Chapter 2's, a student with headphones gets a surprise. Matching the peaks does not fix it. Matching the loudness does.

**Worked example.** Two takes both peak at −3 dBFS. In the first, Slate speaks evenly. In the second, Slate says one loud "Action!" and murmurs the rest. The peak meter says they match. Listeners say the second is too quiet, except for the bit that made them jump. A loudness measurement agrees with the listeners.

### Loudness Units

Loudness is measured in **LUFS**, *loudness units relative to full scale*. The method, from an international broadcasting standard, filters the sound to match human hearing, averages its energy, and ignores the silent parts. As with peaks, 0 is the top and real sounds are negative. A difference of 1 **LU** equals 1 dB.

| Target | Where it is common |
|---|---|
| about −16 LUFS | Spoken audio for headphones and small speakers |
| about −14 LUFS | Online video, including this book's promos |
| −23 LUFS | European broadcast |

Choose one target for all the clips inside your book and write it down. This book uses −16 LUFS with peaks no higher than −1.5 dBFS.

**Worked example.** A clip measures −22 LUFS with peaks at −8 dBFS. Reaching −16 needs +6 dB, which moves the peaks to −2 dBFS. That is below the −1.5 limit, so a simple volume change is enough. If the peaks had been at −4, they would land at +2 and clip, so you would need a **limiter**, a tool that turns down only the brief tallest peaks.

#### Diagram: Peak or Loudness?

<iframe src="../../sims/headroom-and-loudness-bench/main.html" width="100%" height="693px" scrolling="no" title="Interactive MicroSim: Peak or Loudness?"></iframe>

[Run Peak or Loudness? Fullscreen](../../sims/headroom-and-loudness-bench/main.html){ .md-button }

<details markdown="1">
<summary>Peak or Loudness?</summary>
Type: microsim
**sim-id:** headroom-and-loudness-bench<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>

**Learning Objective:** The learner will assess whether each of five voice takes can be brought to -16 LUFS by gain alone, using its loudness and peak.

**Prerequisites:** peak, clipping, headroom, loudness, LUFS, limiter (defined above).

**Evidence of Mastery:** For each take the learner chooses "Gain only", "Needs a limiter", or "Record again". Correct when it matches the table. Mastery is 4 of 5.

**Misconceptions:** (1) Equal peaks mean equal loudness. (2) Lowering the volume repairs clipping.

**Instructional Rationale:** Judging against two limits at once is the decision an editor makes for each file.

**Content:** Target -16 LUFS; peak limit -1.5 dBFS.

| Take | Loudness (LUFS) | Peak (dBFS) | Gain needed (dB) | New peak (dBFS) | Answer | Why (feedback) |
|---|---|---|---|---|---|---|
| Steady Slate | -22 | -8 | +6 | -2 | Gain only | The new peak is below the limit. |
| Sudden "Action!" | -24 | -3 | +8 | +5 | Needs a limiter | One tall peak would clip. |
| Too close to the microphone | -12 | 0, with flat tops | -4 | -4 | Record again | The tops are already cut off. |
| Already loud | -14 | -2 | -2 | -4 | Gain only | Turning down is always safe for peaks. |
| Whisper | -30 | -16 | +14 | -2 | Gain only | It fits, but the background noise rises by 14 dB too. |

**Provenance:** Illustrative takes, labeled as such. The arithmetic follows the Rules.

**Rules:** Gain = -16 minus loudness. New peak = peak + gain. Gain only when the new peak is <= -1.5 and the source is not clipped. Flat tops always mean Record again. The gain control: min -12, max 18, step 1, default 0, unit dB.

**Learner Activity:** 1. The learner reads the two meters. 2. They choose an answer. 3. They apply the gain and watch the waveform meet or miss the ceiling.

**Feedback:** One attempt per take, fixed order. The Why text follows. Score out of 5.

**Starting State:** Steady Slate with gain 0. The question on screen is "Can we just turn it up?"

**Chapter Anchors:** -22 LUFS with a -8 dBFS peak needs +6 dB and lands at -2; the book's target is -16 LUFS with peaks at or below -1.5 dBFS.
</details>

## Cleaning the Take

### Background Noise

**Background noise** is any steady unwanted sound: a fan, a computer, hum from the power supply, the room's echo. Speech models usually give clean output, so noise matters most for the **reference recording** you will use to clone a voice in [Chapter 13](../13-a-voice-for-each-mascot/index.md). A model that hears a voice *and a refrigerator* may faithfully reproduce both.

The useful number is the **signal-to-noise ratio**: how far the speech sits above the noise, in dB. Measure the level of a silent moment and of a spoken one, then subtract.

**Worked example.** Speech averages −20 dBFS, and the silent gaps measure −62. The ratio is \(-20 - (-62) = 42\) dB, which is comfortable. If the gaps measured −35, the ratio would be only 15 dB, and the noise would be plain to hear.

Fix noise in this order: remove the cause, move closer to the microphone, and only then use software. FFmpeg's `highpass=f=80` filter removes low rumble below the voice, and `afftdn` reduces steady hiss. Strong noise removal leaves a watery, robotic sound, so use the lightest setting that helps.

### Silence Trimming

**Silence trimming** removes empty time at the start and end of a clip. Speech models often add some. Leading silence makes the mascot seem slow to answer the Play button. Trailing silence keeps the player "speaking" after the voice has stopped.

Do not trim to zero. Leave about 0.1 seconds before the first sound, so that quiet openings such as *h* survive and the mouth has time to move, and about 0.2 seconds at the end for the last sound to fade.

**Worked example.** A 4.60-second file has speech from 0.42 to 4.10 seconds. Keeping 0.1 before and 0.2 after means cutting from 0.32 to 4.30, a clip of 3.98 seconds. Every word time then moves earlier by 0.32 seconds. If you trimmed *after* finding the word times, you would have to subtract 0.32 from all of them, or the mouth would run a third of a second late.

!!! mascot-warning "Trim First, Align Second"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Word times are measured from the start of one particular file. Cut that file afterward and every time is wrong by the amount you cut, even though each step looked fine on its own. Finish the audio completely, then measure it.

## Making It Small

### Uncompressed Audio

**Uncompressed audio** stores every sample, exactly as measured. The usual form is **PCM** (pulse-code modulation), most often in a `.wav` file. Its size is simple to predict, because every second costs the same:

\[ \text{bytes} = \text{sample rate} \times \frac{\text{bit depth}}{8} \times \text{channels} \times \text{seconds} \]

**Worked example: a 30-second narration.** At 24 kHz, 16 bits, mono, one second is \(24000 \times 2 \times 1 = 48{,}000\) bytes. Thirty seconds is 1,440,000 bytes, about 1.44 MB. Record the same thing at 48 kHz stereo and it is \(48000 \times 2 \times 2 \times 30 = 5.76\) MB, four times larger, for one clapperboard talking.

| 30 seconds of speech | Size |
|---|---|
| WAV, 48 kHz, 16-bit, stereo | 5.76 MB |
| WAV, 24 kHz, 16-bit, mono | 1.44 MB |
| Opus, 24 kbps | about 0.09 MB |

So why keep WAV at all? Because it is exact. You can cut, join, and adjust it repeatedly and lose nothing. Use WAV for every working step and for your archive, and compress only once, at the very end. Compressing a compressed file loses a little more each time, like photocopying a photocopy.

**Worked example: inspect a WAV in Python.** The standard library can read the header. The code opens a file and prints its rate, its channels, the bytes in each sample, and its length:

```python
import wave

with wave.open("welcome.wav", "rb") as w:
    rate = w.getframerate()
    print(rate, w.getnchannels(), w.getsampwidth(), w.getnframes() / rate)
```

For the clip above it prints `24000 1 2 30.0`. A sample width of 2 bytes is 16 bits. The length comes from the number of frames divided by the rate, where an audio *frame* is one sample from each channel. This three-line check answers a surprising share of "why does it sound wrong" questions, and you will use it again before alignment, since aligners are strict about their input.

Between the two extremes is **lossless compression**, such as FLAC. It shrinks a file, often by about half, and gives back every sample exactly. It is a good way to archive masters, but still far too large for a page on a slow network.

### Lossy Audio Compression

**Lossy audio compression** makes a file much smaller by discarding detail that people are unlikely to hear. It uses how hearing works. A loud sound hides quieter ones close to it in frequency or time, an effect called **masking**, so those can be stored roughly or dropped. An encoder splits the sound into short pieces, estimates what is masked, and spends its bits on the rest.

**Worked example.** While Slate says a loud *ah*, a faint hum at a nearby frequency is hidden. Storing it accurately would cost bits that nobody hears, so the encoder barely records it. In the pause afterward, nothing masks the hum, so it has to be kept or removed honestly.

Too much compression has recognizable damage: a swirling, underwater quality, smeared *s* sounds, and a faint **pre-echo** before sharp consonants. For lip sync the timing survives very well. The consonants are what suffer first, and consonants carry much of the meaning.

### Audio Bit Rate

**Audio bit rate** is how many bits each second of compressed sound uses, in kilobits per second (kbps). It sets the file size directly, whatever the sample rate was:

\[ \text{kilobytes} = \frac{\text{kbps} \times \text{seconds}}{8} \]

**Worked example.** At 24 kbps, 30 seconds takes \(24 \times 30 / 8 = 90\) KB. At 64 kbps it takes 240 KB, and at 128 kbps, 480 KB. For a class of 30 students opening the page together, that is 2.7 MB or 14.4 MB over the same school connection. The word *kilobit* has cost many people an argument: 8 kilobits make 1 kilobyte, so always divide by 8.

Encoders offer **constant bit rate**, which spends the same amount on every second, and **variable bit rate**, which spends less on silence and more on difficult moments. Variable is usually better for speech, because speech is full of pauses.

### Opus Audio Format

**Opus** is a modern, royalty-free lossy format designed for both speech and music, and an internet standard. It sounds clear for speech at rates where older formats struggle: 24 kbps is a good starting point for a mascot. Current versions of the major browsers play it. Older Apple devices can be particular about the container file it comes in, so test on the oldest device your readers use.

### MP3 and AAC Formats

**MP3** is the older lossy format that plays on practically everything. **AAC** came later, usually sounds better at the same bit rate, and is the normal choice for sound inside an MP4 video. Both need more bits than Opus for clean speech.

| Format | Common file | Good speech, about | Best reason to choose it |
|---|---|---|---|
| Opus | `.webm`, `.ogg`, `.opus` | 24 kbps mono | Smallest clear speech |
| AAC | `.m4a`, `.mp4` | 48 to 64 kbps mono | Apple devices, video sound |
| MP3 | `.mp3` | 64 kbps mono | Plays anywhere |

The rates are starting points for your own listening test, not measurements.

**Worked example.** The project that made Bounce saves speech as 64 kbps mono MP3. For a 5-second line that is 40 KB. The same line in 24 kbps Opus is 15 KB. For one clip, 25 KB is nothing. For a book with 60 clips it is 1.5 MB, which may be worth a second format with MP3 kept as a fallback.

You can offer both and let the browser choose. It uses the first `<source>` it can play:

```html
<audio preload="none">
  <source src="welcome.webm" type="audio/webm; codecs=opus">
  <source src="welcome.mp3" type="audio/mpeg">
</audio>
```

#### Diagram: The Suitcase of Sound

<iframe src="../../sims/speech-file-size-budget/main.html" width="100%" height="571px" scrolling="no" title="Interactive MicroSim: The Suitcase of Sound"></iframe>

[Run The Suitcase of Sound Fullscreen](../../sims/speech-file-size-budget/main.html){ .md-button }

<details markdown="1">
<summary>The Suitcase of Sound</summary>
Type: microsim
**sim-id:** speech-file-size-budget<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>

**Learning Objective:** The learner will calculate the size in kilobytes of a speech clip from its format settings, to within 5 percent.

**Prerequisites:** sample rate, bit depth, channels, bit rate, Opus, MP3 (defined above).

**Evidence of Mastery:** The learner types a size for four clips before it is shown. Correct when within 5 percent of the model value. Mastery is 3 of 4.

**Misconceptions:** (1) Kilobits and kilobytes are the same. (2) Sample rate changes the size of a compressed file at a fixed bit rate. (3) Stereo improves one voice.

**Instructional Rationale:** Computing first, then filling a data budget, connects the formula to what a school network carries.

**Content:** Challenges in order.

| # | Clip | Size (KB) | Feedback when wrong |
|---|---|---|---|
| 1 | Opus, 24 kbps, 30 s | 90 | 24 x 30 / 8 = 90. Divide by 8. |
| 2 | WAV, 24 kHz, 16-bit, mono, 30 s | 1440 | 24000 x 2 x 1 x 30 = 1,440,000 bytes. |
| 3 | MP3, 64 kbps, 5 s | 40 | 64 x 5 / 8 = 40. |
| 4 | WAV, 48 kHz, 16-bit, stereo, 30 s | 5760 | Twice the rate and twice the channels makes four times challenge 2. |

After the challenges, a budget view shows how many clips fit into a page allowance.

**Provenance:** Computed from the chapter's formulas; 1 KB = 1,000 bytes.

**Rules:** Uncompressed bytes = rate x bits / 8 x channels x seconds. Compressed KB = kbps x seconds / 8. Budget view: bit rate min 16, max 128, step 8, default 24, unit kbps; duration min 5, max 60, step 5, default 30, unit s; readers min 1, max 40, step 1, default 30; allowance fixed at 500 KB per reader. A clip fits when total KB <= 500.

**Learner Activity:** 1. The learner reads the settings and types a size. 2. They check. 3. In the budget view they change bit rate, duration, and readers and watch the clip count and class total.

**Feedback:** Two attempts each. After the second miss the worked calculation is shown. Score out of 4.

**Starting State:** Challenge 1 with an empty answer. The question on screen is "How big is half a minute of Slate?"

**Chapter Anchors:** 24 kbps for 30 s is 90 KB; 30 students make 2.7 MB; 30 s of 24 kHz mono WAV is 1.44 MB; 48 kHz stereo is 5.76 MB; a 5 s, 64 kbps clip is 40 KB.
</details>

### Speech Bit Rate Selection

**Speech bit rate selection** means finding the lowest rate that still sounds clear *for your voice*. Export one demanding line at 16, 24, 32, and 48 kbps. Include plenty of *s*, *f*, and *t*, as in "Six frogs sit still." Listen on the cheapest speakers you have and with headphones, without knowing which is which. Choose the lowest rate you cannot tell from the best, then go up one step.

!!! mascot-tip "Test the Worst Line, Not the Nicest"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    "Hello, moon" sounds lovely at almost any bit rate. Hissing consonants are the first to fall apart, so audition "Six frogs sit still" and let the frogs decide.

## FFmpeg Audio Conversion

**FFmpeg** is a free command-line program that reads and writes nearly every audio and video format. You will use it here for sound and in [Chapter 18](../18-rendering-promotional-videos/index.md) for video. A command names its input after `-i`, then settings, then the output file.

Four settings cover this chapter. `-ac 1` makes the sound mono. `-ar 24000` sets the sample rate. `-c:a` chooses the encoder, and `-b:a` sets the bit rate. `-af` applies filters, separated by commas.

First, inspect a file. `ffprobe` comes with FFmpeg and prints the format, rate, channels, and duration:

```bash
ffprobe -hide_banner raw.wav
```

Next, trim and level it. `atrim` keeps the part between two times, `asetpts` restarts the clock at zero, `highpass` removes rumble, and `loudnorm` moves the loudness to a target `I` with a true-peak limit `TP`:

```bash
ffmpeg -i raw.wav -af "atrim=0.32:4.30,asetpts=PTS-STARTPTS,highpass=f=80,loudnorm=I=-16:TP=-1.5:LRA=11" -ac 1 -ar 24000 clean.wav
```

Then make the two delivery files. For Opus, `-application voip` tells the encoder to favor speech:

```bash
ffmpeg -i clean.wav -c:a libopus -b:a 24k -application voip welcome.webm
```

```bash
ffmpeg -i clean.wav -c:a libmp3lame -b:a 64k welcome.mp3
```

Finally, measure what you made. This decodes the file, throws the output away, and prints a loudness summary:

```bash
ffmpeg -hide_banner -nostats -i welcome.webm -af ebur128=peak=true -f null -
```

Look for `I:` near −16 LUFS and a true peak at or below about −1.5. In one pass, `loudnorm` estimates as it goes, so very short clips may land a little off. If one does, adjust it with a plain `volume` filter and measure again. The name `raw.wav` is never overwritten. Keep it, because every good recording eventually needs a take two.

#### Diagram: From Raw to Ready

<iframe src="../../sims/audio-prep-pipeline/main.html" width="100%" height="500px" scrolling="no" title="Interactive MicroSim: From Raw to Ready"></iframe>

[Run From Raw to Ready Fullscreen](../../sims/audio-prep-pipeline/main.html){ .md-button }

<details markdown="1">
<summary>From Raw to Ready</summary>
Type: workflow
**sim-id:** audio-prep-pipeline<br/>
**Library:** Mermaid<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>

**Learning Objective:** The learner will explain why each of six audio preparation steps comes where it does.

**Prerequisites:** trimming, high-pass filter, loudness normalization, lossy compression, alignment (named above).

**Evidence of Mastery:** The learner answers one question per step from three choices. Mastery is 5 of 6.

**Misconceptions:** (1) Compress early to save disk space. (2) The order does not matter when every step is done.

**Instructional Rationale:** Explaining the order, not only recalling it, prevents the timing errors that a wrong order causes.

**Content:** Six steps in a line, each opening an infobox with its question, answer, and reason.

| Step | Question | Correct answer | Two wrong answers |
|---|---|---|---|
| 1. Keep the raw file | Why keep the raw file untouched? | Any later mistake can be redone | The raw file plays back faster; The raw file takes up less space |
| 2. Trim silence | Why trim before you align the words? | Cutting moves every word time | Cutting lowers the noise in the voice; Cutting makes room for louder peaks |
| 3. Remove rumble | Why remove rumble before you set the loudness? | Rumble would count as loudness | Rumble makes the voice sound higher; Removing rumble shortens the clip |
| 4. Set loudness | Why set the loudness at this point? | The clean sound is the one to measure | A WAV file needs a loudness to open; Setting the loudness makes it mono |
| 5. Align words | Why find the word times in this file? | Its times match what readers hear | Its captions are already inside it; Aligners can only read MP3 files |
| 6. Compress once | Why leave compression until last? | Each lossy save discards detail | Browsers refuse to play WAV files; Compression repairs clipped peaks |

**Provenance:** From the sections "Silence Trimming", "Uncompressed Audio", and "FFmpeg Audio Conversion".

**Rules:** Steps open in any order. Questions are answered once, with the correct answer revealed after the choice.

**Learner Activity:** 1. The learner opens a step. 2. They answer. 3. They read the reason. 4. The step is marked done.

**Feedback:** Correct: the reason is confirmed. Incorrect: the correct answer is shown with its reason. Score out of 6.

**Starting State:** All six steps visible and unanswered. The question on screen is "Why this order?"

**Chapter Anchors:** Trim first, align second; compress only once, at the end.
</details>

!!! mascot-encourage "So Many Numbers, So Few Decisions"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Hertz, bits, decibels, LUFS: that is a lot of units for one chapter. In practice you make four choices once and reuse them forever: 24 kHz, mono, −16 LUFS, 24 kbps Opus. Put them in a script and go back to thinking about beavers.

## Before You Go

### Take Two: Try It Yourself

1. Record or download ten seconds of speech. Mark a vowel, an *s*, and a pause on its waveform.
2. Trim it, set it to −16 LUFS, and export Opus at 16, 24, 32, and 48 kbps. Choose the lowest rate that sounds clear.
3. Work out how many kilobytes your whole class would download, before and after.

## Summary

- Sound is a pressure wave. A waveform shows how much sound there is and when, not which sound it is.
- Sample rate limits the highest frequency, and bit depth limits the quietest detail. For speech, 24 kHz, 16-bit, mono is enough.
- Match clips by loudness in LUFS, and keep peaks below the ceiling.
- Trim before you measure any times.
- Work in WAV, and compress once at the end. Opus at about 24 kbps keeps speech clear and tiny.

!!! mascot-celebration "Small File, Big Voice"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now read a waveform, level a voice in LUFS, and squeeze thirty seconds into about 90 KB. Next we need something worth compressing, so let's teach a computer to talk.

[See Annotated References](./references.md)
