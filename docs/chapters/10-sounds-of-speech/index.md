---
title: "The Sounds of Speech"
description: "Introduces phonemes, syllables, stress, and prosody so that students can describe speech precisely before generating it or matching it to mouth shapes."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 12:00:42"
version: 1.11
---

# The Sounds of Speech

## Summary

This chapter introduces phonemes, syllables, stress, and prosody so that students can describe speech precisely before generating it or matching it to mouth shapes. It explains why English spelling is a poor guide to sound and how pronunciation dictionaries solve that problem. No background in linguistics is needed. After this chapter, students will be able to break a sentence into phonemes, mark its stressed syllables, and predict which words a speech model may mispronounce.

## Concepts Covered

This chapter covers the following 16 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Spoken Language Sounds | 2001 |
| Graphemes | 1005 |
| Phonemes | 995 |
| Vowels | 166 |
| Consonants | 178 |
| Bilabial Consonants | 16 |
| Diphthongs | 1 |
| Syllables | 160 |
| Word Stress | 159 |
| Coarticulation | 16 |
| International Phonetic Alphabet | 1 |
| ARPAbet Labels | 135 |
| Pronunciation Dictionaries | 17 |
| Grapheme-to-Phoneme Conversion | 9 |
| Difficult Pronunciations | 3 |
| Prosody | 22 |

## Prerequisites

This chapter assumes only the prerequisites listed in the [course description](../../course-description.md).

---

!!! mascot-welcome "Listen Closely"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Before a mascot can talk, we need words for what talking is made of. By the end of this chapter you can take a sentence apart sound by sound and guess which words will trip up a speech model. Sound and picture, together!

You need no background in linguistics. You do need to say things out loud, so warn anyone nearby that you are about to repeat the word "bubble" with great seriousness.

## Sounds Are Not Letters

### Spoken Language Sounds

**Spoken language sounds** are what you actually produce and hear when you talk. Air moves out of your lungs, and your vocal folds, tongue, jaw, and lips shape it. Speech is a continuous stream. There are no spaces between words in the air, only in writing.

Two features matter for animation. The first is **voicing**: whether the vocal folds buzz. Put a finger on your throat and say *ssss*, then *zzzz*. The mouth looks the same, and only the buzz changes. The second is what the *lips and jaw* do, because that is what a viewer sees.

| You hear a difference | You see a difference | Example |
|---|---|---|
| Yes | No | *s* and *z* |
| Yes | Yes | *m* and *ah* |
| Yes | Barely | *t* and *k*, made inside the mouth |

Worked example: say "Hi, Slate" slowly. Your mouth opens on *h*, stays open and narrows through the vowel of *Hi*, nearly closes for *s*, lifts the tongue for *l*, spreads for the vowel of *Slate*, and ends with the tongue on the ridge behind the teeth. You made about six sounds with no gaps between most of them. An animated mouth has to decide which of these are worth showing.

!!! mascot-thinking "Trust Your Ears, Not Your Eyes"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    This chapter asks you to stop reading words and start hearing them. Lip sync follows the sound, never the spelling. A mouth that animates letters will proudly pronounce the silent *k* in "knee."

```text
lungs push air → vocal folds buzz (or not) → tongue, jaw, and lips shape it → sound
                                             └──────── the viewer sees this ────────┘
```

This path shows why animation can only be partly right by looking. The viewer sees the last shaping step and nothing of the breath or the buzz.

**Worked example: a phrase on a timeline.** Sounds take very different amounts of time. These durations are illustrative, for a relaxed "Hi, Slate":

| Sound | Start (s) | Length (s) | What a viewer sees |
|---|---|---|---|
| h | 0.00 | 0.08 | Mouth starting to open |
| the vowel of *hi* | 0.08 | 0.22 | Wide, then narrowing |
| pause | 0.30 | 0.15 | Relaxed, nearly closed |
| s | 0.45 | 0.12 | Teeth close together |
| l | 0.57 | 0.07 | Tongue tip up |
| the vowel of *Slate* | 0.64 | 0.20 | Spread |
| t | 0.84 | 0.06 | Barely anything |

At 12 frames a second, a frame lasts about 0.083 seconds, so the final *t* is shorter than one frame. At 60 frames a second it gets three or four. Frame rate decides which sounds you can show at all.

The table also shows a silence. Speech has pauses, and a mouth that keeps moving through them looks like a dubbing error. Silence is a state to animate, with its own relaxed closed shape.

### Graphemes

A **grapheme** is a written letter or group of letters that stands for a sound in a particular word. In *ship*, the graphemes are *sh*, *i*, and *p*: four letters, three graphemes. A grapheme belongs to the writing system.

English spelling is an unreliable guide to sound, for historical reasons. The same letters can sound different, and the same sound can be spelled many ways.

| Same spelling, different sounds | Same sound, different spellings |
|---|---|
| *ough* in *though*, *through*, *rough*, *cough* | the *ee* vowel in *see*, *sea*, *me*, *key*, *machine* |
| *ea* in *bread*, *bead*, *steak* | the *f* sound in *fan*, *phone*, *laugh* |

Some letters are silent: the *k* in *knee*, the *b* in *lamb*, the final *e* in *late*. Some words are spelled identically and said differently depending on meaning: "I *read* it yesterday" and "I will *read* it"; "a *live* show" and "where we *live*." These are called **heteronyms**.

Worked example: split *through* into graphemes. It has seven letters and three graphemes: *th*, *r*, and *ough*, each matching one sound. A program that opened the mouth once per letter would make seven movements where the speaker makes three, and it would still be moving after the voice had stopped.

It helps to name the common patterns. A **digraph** is two letters standing for one sound, as in *sh* or *ee*. A **trigraph** uses three, as in the *igh* of *light*. A **split digraph** is a pair separated by a consonant: the *a* and final *e* in *slate* work together to give one vowel.

| Word | Graphemes | Sounds | Pattern |
|---|---|---|---|
| *chat* | ch · a · t | 3 | digraph |
| *night* | n · igh · t | 3 | trigraph |
| *slate* | s · l · a_e · t | 4 | split digraph |
| *queen* | qu · ee · n | 4 | *qu* is two sounds, *k* and *w* |

**Worked example: what a naive mouth does with "knight."** A program that picks a mouth shape for each letter shows six shapes: *k*, *n*, *i*, *g*, *h*, *t*. The voice makes three sounds: *n*, the vowel of *my*, and *t*. Half of the shapes belong to nothing anyone hears, and they push the real ones out of time. Over a 100-word script, that error accumulates into a mouth that is plainly talking about something else.

Spelling still has uses. It is what readers see in captions, it is what you type as a script, and it is a rough fallback for timing when no sound data exists. Just keep the two jobs apart: **graphemes go to the reader's eyes, phonemes go to the mascot's mouth.**

### Phonemes

A **phoneme** is the smallest unit of sound that can change one word into another in a language. Swap the first phoneme of *bat* and you can get *pat*, *mat*, or *cat*. Because the swap changes the meaning, those are different phonemes. Linguists write phonemes between slashes, such as /b/.

General American English is usually described with about 40 phonemes: around 24 consonants and 15 or so vowels. The exact count depends on the dialect and the system, and every accent is a full and correct way to speak.

| Word | Letters | Phonemes | Sounds, roughly |
|---|---|---|---|
| *cat* | 3 | 3 | k, a, t |
| *ship* | 4 | 3 | sh, i, p |
| *though* | 6 | 2 | th, oh |
| *box* | 3 | 4 | b, ah, k, s |

Worked example: count the phonemes in *box*. The single letter *x* stands for two sounds, /k/ and /s/, so three letters make four phonemes. Count by saying the word slowly and noting each time your mouth or voice does something new.

A test for whether two sounds are different phonemes is to find a **minimal pair**: two words that differ in only that one sound, such as *fan* and *van*, or *ship* and *sheep*. Speech models and aligners work in phonemes, so they will be the unit on your timeline.

One phoneme can be pronounced in slightly different ways depending on where it sits. These variants are called **allophones**, and swapping them does not change the word.

| Word | How /t/ often sounds in American English |
|---|---|
| *top* | With a puff of air |
| *stop* | Without the puff |
| *water* | A quick tap, close to a *d* |
| *button* | Often caught in the throat |

For lip sync, this is good news. The differences are made mostly inside the mouth, so a single /t/ shape serves all four.

**Worked example: build minimal pairs for a mouth test.** Choose pairs that differ in one visible sound, then play them on your rig with the audio muted:

| Pair | Differs by | A good rig shows |
|---|---|---|
| *bat* / *fat* | /b/ and /f/ | Closed lips, then teeth on lip |
| *me* / *we* | /m/ and /w/ | Closed lips, then a round shape |
| *pat* / *bat* | /p/ and /b/ | No visible difference |

The last row is a correct result, not a bug. /p/ and /b/ differ only in voicing and breath, which nobody can see. If you can tell your mascot's *pat* from *bat* by looking, you have drawn something that real mouths do not do. That observation leads to the many-to-one mapping in [Chapter 15](../15-lip-syncing/index.md), where about 40 phonemes share a handful of mouth shapes.

#### Diagram: Letters Versus Sounds

<iframe src="../../sims/grapheme-phoneme-splitter/main.html" width="100%" height="565px" scrolling="no" title="Interactive MicroSim: Letters Versus Sounds"></iframe>

[Run Letters Versus Sounds Fullscreen](../../sims/grapheme-phoneme-splitter/main.html){ .md-button }

<details markdown="1">
<summary>Letters Versus Sounds</summary>
Type: microsim
**sim-id:** grapheme-phoneme-splitter<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/reading-for-kindergarten/tree/main/docs/sims/sound-counter<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>

**Learning Objective:** The learner will differentiate letters from phonemes by stating the phoneme count of eight English words.

**Prerequisites:** grapheme, phoneme, silent letter (defined above).

**Evidence of Mastery:** For each word the learner enters a count before the split is shown. Mastery is 6 of 8 on the first attempt.

**Misconceptions:** (1) One letter is one sound. (2) Silent letters are spoken briefly.

**Instructional Rationale:** Committing a count and then seeing letters grouped into sounds exposes the gap between spelling and speech.

**Content:** Pronunciations in General American English.

| Word | Graphemes | ARPAbet (without stress) | Count | Why (feedback) |
|---|---|---|---|---|
| ship | sh·i·p | SH IH P | 3 | Two letters make one sound. |
| knee | kn·ee | N IY | 2 | The k is silent. |
| box | b·o·x | B AA K S | 4 | x is two sounds. |
| though | th·ough | DH OW | 2 | Four letters make one vowel. |
| through | th·r·ough | TH R UW | 3 | ough sounds different here. |
| lamb | l·a·mb | L AE M | 3 | The b is silent. |
| phone | ph·o·n·e | F OW N | 3 | ph is an f sound; the final e is silent. |
| cute | c·u·t·e | K Y UW T | 4 | u is two sounds here. |

**Provenance:** Pronunciations from the CMU Pronouncing Dictionary. The sim labels them as one accent.

**Rules:** The count is a whole number: min 1, max 8, step 1, default 1. A silent letter joins the neighboring grapheme.

**Learner Activity:** 1. Say the word aloud. 2. Enter a count. 3. See the grouping and sounds. 4. Continue.

**Feedback:** One attempt per word. The Why text follows each. Score out of 8.

**Starting State:** The word "ship" and an empty count. The question on screen is "How many sounds?"

**Chapter Anchors:** box has 4 phonemes; though has 2.
</details>

## Vowels and Consonants

### Vowels

A **vowel** is a sound made with the air flowing freely through the mouth. What distinguishes one vowel from another is the shape of that open space: how far the jaw drops, where the tongue sits, and whether the lips are round or spread. Every syllable is built around a vowel, or a vowel-like sound.

For an animator, three things matter:

| Feature | Say | What the mouth does |
|---|---|---|
| Open | *father*, *cat* | Jaw drops wide |
| Spread | *see*, *say* | Lips stretch, teeth close together |
| Round | *food*, *go* | Lips pucker into a circle |

Vowels are usually the longest and loudest sounds, so they set the visible rhythm of speech. If the mascot gets the vowels' openness right and closes its lips at the right moments, viewers will forgive a great deal.

Worked example: say "Ooh, see that!" The lips go round for *ooh*, snap into a wide spread for *see*, then the jaw drops for *that*. Three vowels give three clearly different shapes in about a second. Now say it while keeping one shape, and notice how much you sound like a mascot with a single mouth drawing.

Note that English has far more vowel sounds than the five vowel letters. The letter *a* alone covers the vowels of *cat*, *father*, *late*, and *about*. The last of these, a short relaxed "uh," is called **schwa**. It is the most common vowel in English and needs only a slightly open mouth.

Phoneticians place vowels by the position of the tongue: high or low, and front or back. You can feel it by moving between the examples.

| | Front | Central | Back |
|---|---|---|---|
| **High** | *see* (IY), *sit* (IH) | | *food* (UW), *book* (UH) |
| **Middle** | *say* (EY), *bed* (EH) | *about*, *cut* (AH) | *go* (OW) |
| **Low** | *cat* (AE) | | *father* (AA) |

The labels in parentheses are ARPAbet, explained later in this chapter. Lower vowels open the jaw further, and many back vowels round the lips.

**Worked example: three openness levels from the chart.** A simple rig can give each vowel a number for how open the mouth is and a flag for rounding:

```javascript
const VOWEL = {
  IY: { open: 0.2, round: false }, UW: { open: 0.2, round: true },
  EH: { open: 0.5, round: false }, OW: { open: 0.5, round: true },
  AE: { open: 0.9, round: false }, AA: { open: 1.0, round: false },
};
```

The values are illustrative starting points to tune by eye. `open` feeds the shape blend from [Chapter 7](../07-rigging-a-character/index.md): an `open` of 0.5 moves the lower lip halfway. `round` picks the narrow, puckered path instead of the wide one. Six entries already make "see" and "saw" look different, and the remaining vowels can borrow from their nearest neighbor in the chart.

### Consonants

A **consonant** is a sound made by blocking or narrowing the airflow somewhere. Where the narrowing happens decides what you can see.

| Where | Examples | Visible? | Mouth |
|---|---|---|---|
| Both lips | p, b, m | Very | Lips pressed shut |
| Lip and teeth | f, v | Very | Upper teeth on lower lip |
| Tongue and teeth | th | Somewhat | Tongue tip shows |
| Behind the teeth | t, d, n, l, s, z | Little | Teeth nearly together |
| Back of mouth | k, g, ng | Hardly | Whatever the vowel is doing |
| Rounded | w, sh, ch | Yes | Lips pushed forward |

*How* the air is narrowed also varies. A **stop** such as /p/ or /t/ blocks it and releases it in a burst. A **fricative** such as /f/ or /s/ lets it hiss through a gap. A **nasal** such as /m/ sends it through the nose. Stops are very short, which makes them easy to lose between frames.

Worked example: in *fizz*, /f/ puts teeth on lip, the vowel opens slightly, and /z/ brings the teeth together. In *kick*, both /k/ sounds are invisible, so the mouth simply shows the vowel. An animator can safely skip some consonants and must never skip others.

Consonants often come in **voiced and voiceless pairs**: the mouth does the same thing and only the buzz differs.

| Voiceless | Voiced | What you see |
|---|---|---|
| p | b | Lips closed (as for *m*) |
| f | v | Teeth on lip |
| th in *thin* | th in *this* | Tongue tip |
| t | d | Almost nothing |
| s | z | Teeth together |
| sh | the sound in *measure* | Lips forward |
| k | g | Almost nothing |

Seven pairs cover fourteen consonants with seven appearances, several of them shared with other sounds.

**Worked example: triage a word.** Sort the consonants of "moving" by what must be shown. /m/ is a must: close the lips. /v/ is a must: teeth on lip. The *ng* at the end is made at the back of the mouth, so skip it and let the vowel's shape fade into silence. The mouth timeline is closed, round, teeth on lip, slightly open: four shapes, all of them earned.

Apply the same triage to any script line. Mark each consonant *must show*, *may show*, or *skip*. Lips and lip-teeth sounds are musts. Rounded ones and *th* are worth showing when they last long enough. The rest borrow the shape around them. This is also how you decide where to spend drawing effort: a mouth set with excellent closed and teeth-on-lip shapes will outperform one with twenty drawings of invisible differences.

### Bilabial Consonants

A **bilabial consonant** is made with both lips: /p/, /b/, and /m/. The lips close completely. This is the single most visible event in speech, and viewers notice at once when it is missing.

Try saying *mop* without closing your lips. You can't, and neither can your mascot.

Worked example: "Bouncing beavers blow big bubbles" has six /b/ sounds: *bouncing*, *beavers*, *blow*, *big*, and two in *bubbles*. A correct animation shows six clear closures. Count them when you test a mouth rig. Even when a sound lasts only a few hundredths of a second, hold the closed shape for at least one frame.

!!! mascot-warning "Close Those Lips"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A loudness-driven mouth opens on loud sounds, and /m/ is loud enough to fool it. Result: a mascot who hums with their mouth open. Drive the mouth from phonemes, and give *M*, *B*, and *P* a closed shape that nothing else can override.

### Diphthongs

A **diphthong** is a vowel that glides from one position to another within a single syllable, as in *my* /aɪ/, *now* /aʊ/, and *boy* /ɔɪ/. Say *wow* slowly and watch your lips open and then round. To animate one, show the starting shape and then the ending shape, not a single compromise.

### Syllables

A **syllable** is a beat of speech: usually one vowel sound with any consonants around it. *Cat* has one, *mascot* has two, and *animation* has four. Count beats by clapping along, which is something a clapperboard can endorse, or by noticing how often your jaw drops.

A syllable has up to three parts. The **onset** is the consonants before the vowel, the **nucleus** is the vowel, and the **coda** is the consonants after it. In *slate*, the onset is /sl/, the nucleus is the *ay* vowel, and the coda is /t/.

| Word | Syllables | Count |
|---|---|---|
| *clap* | clap | 1 |
| *mascot* | mas · cot | 2 |
| *beautiful* | beau · ti · ful | 3 |
| *animation* | an · i · ma · tion | 4 |

Count vowel *sounds*, not vowel letters. *Beautiful* starts with three vowel letters that make one nucleus. *Slate* has two vowel letters and one syllable, because the final *e* is silent.

Worked example: you need a fallback mouth for a clip that has no phoneme times. Opening once per syllable gives "Hello, I am Slate" five openings (hel, lo, I, am, Slate). It is crude, but it follows the rhythm much better than opening once per word (four) or once per letter (thirteen).

Because each syllable has exactly one vowel sound, software can count syllables from phoneme labels. In ARPAbet, described below, only vowels end in a digit.

```javascript
const syllables = arpa => arpa.split(' ').filter(p => /\d$/.test(p)).length;

syllables('S L EY1 T');                  // 1
syllables('AE2 N AH0 M EY1 SH AH0 N');   // 4
```

The function splits the labels at spaces and counts those ending in a digit. It is far more reliable than counting vowel letters: *queue* has four of them and one syllable.

**Worked example: onset, nucleus, coda, and the mouth.** Break "clap" into its parts and match each to a shape:

| Part | Sounds | Mouth |
|---|---|---|
| Onset | k, l | Opening, tongue up |
| Nucleus | the vowel of *cat* | Widest |
| Coda | p | Lips closed |

The pattern, open toward the nucleus and narrow toward the edges, holds for most syllables. It gives a useful sanity check: a mouth timeline should rise and fall about once per syllable. If a four-syllable word shows ten openings, something is reading letters. If it shows one long gape, the consonants have been lost.

Syllable boundaries are not always obvious, and dictionaries sometimes differ on where to split a middle consonant, as in *clapper*. The count is usually not in doubt, and the count is what timing and mouth rhythm need. Words such as *fire* and *family* can be said with one fewer or one more beat depending on the speaker, so trust the recording over the spelling and over your own habit.

### Word Stress

**Word stress** is the extra prominence one syllable gets in a word: it is usually louder, longer, and higher, with a clearer vowel. We write it here in capitals: MAS-cot, a-BOUT, an-i-MA-tion.

Stress can change meaning. A REcord is a thing, and to reCORD is an action. PREsent is a gift, and preSENT is what you do with slides. Speech models sometimes choose the wrong one.

Unstressed vowels often shrink to schwa. In *banana*, only the middle syllable gets a full, open vowel: buh-NAN-uh.

Stress matters for animation in three ways:

1. Open the mouth a little more on stressed syllables.
2. Land a nod, a brow lift, or a clapper snap on a stressed syllable, never between.
3. Keep unstressed syllables small, so the mouth does not flap evenly like a puppet's.

Worked example: in "an-i-MA-tion," give the third syllable a wide mouth and the others a modest one. If all four open equally, the word looks robotic even when the audio is natural.

!!! mascot-tip "Hum It First"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    To find the stress, hum the word without consonants: *hm-hm-HMM-hm*. The big hum is your stressed syllable. You will look slightly odd and be completely right.

English uses stress to separate many noun and verb pairs:

| Spelling | As a noun | As a verb |
|---|---|---|
| *record* | REcord | reCORD |
| *present* | PREsent | preSENT |
| *permit* | PERmit | perMIT |
| *object* | OBject | obJECT |

A speech model usually picks correctly from the sentence, but not always, so listen for these words in every take.

**Worked example: scale the mouth by stress.** Pronunciation data marks each vowel with 1 for primary stress, 2 for secondary, and 0 for none. Turn that into a size:

```javascript
const scale = { '1': 1.0, '2': 0.8, '0': 0.55 };
const openness = (base, label) => base * (scale[label.slice(-1)] ?? 1);
```

The first line gives a factor for each stress digit. The second multiplies a vowel's normal openness by it, and leaves labels without a digit unchanged. For "banana," `B AH0 N AE1 N AH0`, the three vowels get factors of 0.55, 1.0, and 0.55. With a base openness of 0.9 for each, that is about 0.50, 0.90, and 0.50: small, big, small. The factors are illustrative, so adjust them until the rhythm looks right without looking theatrical.

The same digit is a good trigger for body language. Keep a list of the times of stressed vowels in the words that matter most in a sentence, and attach nods and brow lifts to two or three of those, not to all of them.

Function words, such as *the*, *of*, *to*, and *and*, usually pass quickly with reduced vowels, even though a dictionary may list a fuller form. Content words, the nouns and verbs that carry the meaning, take the stress. If your mascot gives *the* a mouth as wide as *clapper*, lower the openness for function words as well. A short list of them is enough.

#### Diagram: Clap the Beat

<iframe src="../../sims/syllable-stress-marker/main.html" width="100%" height="666px" scrolling="no" title="Interactive MicroSim: Clap the Beat"></iframe>

[Run Clap the Beat Fullscreen](../../sims/syllable-stress-marker/main.html){ .md-button }

<details markdown="1">
<summary>Clap the Beat</summary>
Type: microsim
**sim-id:** syllable-stress-marker<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** demonstrate<br/>

**Learning Objective:** The learner will demonstrate syllable division and primary stress for six words.

**Prerequisites:** syllable, word stress, schwa (defined above).

**Evidence of Mastery:** The learner states the syllable count and picks the stressed syllable. A word is correct when both match. Mastery is 5 of 6.

**Misconceptions:** (1) Vowel letters count syllables. (2) Every syllable is equally strong.

**Instructional Rationale:** Applying both ideas to new words, with the count committed before the division is shown, practices the skill itself.

**Content:**

| Word | Division | Stressed | Why (feedback) |
|---|---|---|---|
| mascot | mas·cot | 1 | MAS-cot |
| about | a·bout | 2 | The first vowel is a schwa. |
| banana | ba·na·na | 2 | The outer vowels shrink to schwa. |
| animation | an·i·ma·tion | 3 | an-i-MA-tion |
| beautiful | beau·ti·ful | 1 | Three vowel letters make one sound. |
| tomorrow | to·mor·row | 2 | to-MOR-row |

**Provenance:** Primary stress as marked in the CMU Pronouncing Dictionary for these words.

**Rules:** Count: min 1, max 5, step 1, default 1. After the count, the divided word is shown and the learner picks a syllable.

**Learner Activity:** 1. Say the word. 2. Enter the count. 3. Pick the stressed syllable. 4. Play a visual beat in which the stressed syllable is larger.

**Feedback:** One attempt per word. The Why text follows. Score out of 6.

**Starting State:** The word "mascot". The question on screen is "How many beats, and which one is loudest?"

**Chapter Anchors:** an-i-MA-tion has four syllables with stress on the third.
</details>

### Coarticulation

**Coarticulation** is the overlap of neighboring sounds: your mouth starts preparing the next one before finishing the current one. Say *see* and then *sue*, and freeze on the *s*. Your lips are spread for the first and already round for the second. The same phoneme looks different depending on its neighbors.

This has two consequences for animation. A strict one-shape-per-phoneme mouth looks jumpy, because real mouths blend. And some shapes should appear slightly early.

Worked example: in *too*, round the lips *during* /t/, since that consonant has no strong shape of its own. In *map*, the closures for /m/ and /p/ are firm and are not blended away, while the vowel between them may open less than it would alone. A useful rule: visible consonants keep their shape, and invisible ones borrow from their neighbors.

## Writing Sounds Down

### International Phonetic Alphabet

The **International Phonetic Alphabet** (IPA) is a set of symbols in which each symbol stands for one sound, across all languages. In IPA, *ship* is /ʃɪp/ and *though* is /ðoʊ/. Dictionaries often use it, and it is precise. It needs special characters that are awkward to type, which is why speech software often uses an ASCII alternative.

### ARPAbet Labels

**ARPAbet** writes English phonemes with plain capital letters. It was designed for computer speech work, and you will see it in pronunciation dictionaries and aligner output. Each label is one or two letters, and sounds are separated by spaces.

| ARPAbet | Sound in | ARPAbet | Sound in |
|---|---|---|---|
| AA | f**a**ther | M | **m**om |
| AE | c**a**t | B | **b**ig |
| AH | c**u**t, **a**bout | P | **p**op |
| IY | s**ee** | F | **f**an |
| IH | s**i**t | V | **v**an |
| UW | f**oo**d | SH | **sh**ip |
| OW | g**o** | TH | **th**in |
| AY | m**y** | DH | **th**is |
| EY | s**ay** | HH | **h**at |

Vowels carry a stress digit: **1** for primary stress, **2** for secondary, and **0** for unstressed. Consonants have none. So *hello* is:

```text
HH AH0 L OW1
```

Read it as: /h/, an unstressed "uh," /l/, and a stressed "oh." The digits give you the syllable count for free, since each vowel has exactly one. *Hello* has two vowels, so two syllables.

Worked example: decode `S L EY1 T`. It is /s/, /l/, the stressed vowel of *say*, and /t/: *Slate*, one syllable. Now encode *map*: `M AE1 P`, which tells the animator two closures with an open vowel between them.

In code, a label list is easy to handle. This line reports which entries need closed lips:

```javascript
const closed = p => /^[MBP]$/.test(p);
'M AE1 P'.split(' ').map(closed);   // [true, false, true]
```

The test matches a label that is exactly `M`, `B`, or `P`. The same pattern, with a table of labels, becomes the viseme mapping of [Chapter 15](../15-lip-syncing/index.md).

!!! mascot-encourage "It Looks Like Alphabet Soup"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Strings like `HH AH0 L OW1` look like a cat walked on the keyboard. You already read denser notation than this in regular expressions. Sound out three words a day and the labels turn into words.

Reading a few whole words is the fastest way to learn the system:

| Word | ARPAbet | Syllables | Primary stress |
|---|---|---|---|
| *mascot* | `M AE1 S K AA0 T` | 2 | first |
| *banana* | `B AH0 N AE1 N AH0` | 3 | second |
| *beautiful* | `B Y UW1 T AH0 F AH0 L` | 3 | first |
| *tomorrow* | `T AH0 M AA1 R OW2` | 3 | second |

Notice that *tomorrow* has all three digits: 0, then 1, then 2.

**Worked example: from labels to mouth events.** Take *mascot* and decide what the mouth does at each label: `M` closes the lips, `AE1` opens wide, `S` brings the teeth together, `K` is skipped, `AA0` opens again but smaller, and `T` is nearly closed. Six labels become five visible changes. That short list, with a start time added to each entry, is exactly what a lip-sync player consumes.

#### Diagram: Sort the Sounds

<iframe src="../../sims/phoneme-visibility-sorter/main.html" width="100%" height="576px" scrolling="no" title="Interactive MicroSim: Sort the Sounds"></iframe>

[Run Sort the Sounds Fullscreen](../../sims/phoneme-visibility-sorter/main.html){ .md-button }

<details markdown="1">
<summary>Sort the Sounds</summary>
Type: microsim
**sim-id:** phoneme-visibility-sorter<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/reading-for-kindergarten/tree/main/docs/sims/vowel-sound-explorer<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>

**Learning Objective:** The learner will classify twelve ARPAbet phonemes by the mouth movement a viewer would see.

**Prerequisites:** ARPAbet, vowel, consonant, bilabial, lip and teeth sounds (defined above).

**Evidence of Mastery:** The learner places each phoneme in one of five bins. Mastery is 10 of 12 on the first attempt.

**Misconceptions:** (1) Every phoneme has its own visible shape. (2) Similar letters look similar.

**Instructional Rationale:** Classifying by appearance prepares the many-to-one mouth mapping used later.

**Content:** Bins: Lips closed; Teeth on lip; Wide open; Rounded; Hardly visible.

| Phoneme (example) | Bin | Why (feedback) |
|---|---|---|
| M (mom) | Lips closed | Both lips meet. |
| B (big) | Lips closed | Both lips meet. |
| P (pop) | Lips closed | Both lips meet. |
| F (fan) | Teeth on lip | Upper teeth touch the lower lip. |
| V (van) | Teeth on lip | The same shape as F, with voicing. |
| AA (father) | Wide open | The jaw drops. |
| AE (cat) | Wide open | The jaw drops. |
| UW (food) | Rounded | The lips pucker. |
| OW (go) | Rounded | The lips round. |
| W (we) | Rounded | The lips push forward. |
| K (key) | Hardly visible | Made at the back of the mouth. |
| T (top) | Hardly visible | Made behind the teeth. |

**Provenance:** From the sections "Vowels" and "Consonants" of this chapter.

**Rules:** Cards are shuffled. Each has one bin.

**Learner Activity:** 1. Say the example word. 2. Place the card. 3. Read the reason. 4. Retry misses.

**Feedback:** Scored on first placement; unlimited retries. The Why text follows each. Score out of 12.

**Starting State:** Twelve cards and five empty bins. The question on screen is "What would a lip reader see?"

**Chapter Anchors:** M, B, P close the lips; F, V put teeth on the lip.
</details>

### Pronunciation Dictionaries

A **pronunciation dictionary** lists words with their phonemes. The best known for American English is the [CMU Pronouncing Dictionary](http://www.speech.cs.cmu.edu/cgi-bin/cmudict), a free list of well over 100,000 words in ARPAbet. Looking a word up beats guessing from its spelling.

Entries look like this. A number in parentheses marks an alternative pronunciation:

```text
READ     R EH1 D
READ(1)  R IY1 D
SLATE    S L EY1 T
```

A dictionary cannot tell which *read* you meant, because it sees only the word. Context must decide. It also lacks many names, new terms, and product words. Worked example: you look up each word of "Read the MicroSim." *Read* returns two choices, *the* has variants, and *MicroSim* returns nothing at all. All three situations need a plan: choose by context, accept a default, or fall back to a rule.

### Grapheme-to-Phoneme Conversion

**Grapheme-to-phoneme conversion**, often shortened to **G2P**, predicts phonemes from spelling. Speech systems use a dictionary first and G2P for whatever it lacks. G2P may be a set of spelling rules or a trained model, and either can be wrong, most often on names and borrowed words.

A typical lookup order is:

1. Your own list of overrides for this book
2. The pronunciation dictionary
3. G2P prediction
4. A person who listens to the result

Worked example: you add one line to the override list, `MicroSim: M AY1 K R OW0 S IH2 M`. It says "MY-kro-sim." From then on, every clip in the book says it the same way. Overrides come first so that your decision always beats a guess.

### Difficult Pronunciations

**Difficult pronunciations** are words that a speech model is likely to say wrongly. You can predict most of them by category.

| Category | Example | Fix in the script |
|---|---|---|
| Acronyms | SVG, SQL | Write "S V G"; choose "sequel" or "S Q L" |
| Names | Ben-Ami | Respell, then listen |
| Technical terms | viseme, Bézier | "VIZ-eem", "BEZ-ee-ay" |
| Heteronyms | read, live | Reword the sentence |
| Numbers and symbols | 1080p, % | Write them out as words |
| Code | `poseAt(t)` | Say "the pose-at function" |

Keep two texts: the **caption**, spelled correctly for the reader, and the **spoken text**, respelled for the voice. Never let "BEZ-ee-ay" appear on screen.

#### Diagram: Which Word Will Trip the Voice

<iframe src="../../sims/pronunciation-trouble-spotter/main.html" width="100%" height="596px" scrolling="no" title="Interactive MicroSim: Which Word Will Trip the Voice"></iframe>

[Run Which Word Will Trip the Voice Fullscreen](../../sims/pronunciation-trouble-spotter/main.html){ .md-button }

<details markdown="1">
<summary>Which Word Will Trip the Voice</summary>
Type: infographic
**sim-id:** pronunciation-trouble-spotter<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>

**Learning Objective:** The learner will assess which words in three script lines a speech model is at risk of mispronouncing.

**Prerequisites:** heteronym, pronunciation dictionary, G2P, difficult pronunciation categories (defined above).

**Evidence of Mastery:** In each line the learner selects the risky words and submits. A line passes when exactly the listed words are selected. Mastery is 2 of 3 lines.

**Misconceptions:** (1) Long words are the risky ones. (2) A modern model never errs on short words.

**Instructional Rationale:** Selecting risks in running text is the review a script writer performs before spending time on audio.

**Content:**

| Line | Risky words | Why (feedback) |
|---|---|---|
| "I read the SVG file yesterday." | read, SVG | Heteronym; acronym. |
| "Drag the Bézier handle of the viseme." | Bézier, viseme | Borrowed name; technical term. |
| "Our live demonstration runs at 1080p." | live, 1080p | Heteronym; number with a letter. |

**Provenance:** Lines written for this sim from the categories in this chapter. The sim says the words are at risk, not certain to fail.

**Rules:** "demonstration" is long but regular, and is not risky.

**Learner Activity:** 1. Read a line. 2. Select words. 3. Submit. 4. See the respelled spoken text beside the caption.

**Feedback:** Two attempts per line. Missed and extra words are named, then the reasons. Score out of 3.

**Starting State:** Line 1 with no words selected. The question on screen is "Which words would you check first?"

**Chapter Anchors:** Caption and spoken text are kept separately.
</details>

## The Music of Speech

### Prosody

**Prosody** is the rhythm, melody, and emphasis of speech across a phrase: which words are stressed, how pitch rises and falls, how fast it goes, and where the pauses are. Word stress is fixed by the word. Sentence emphasis is chosen by the speaker.

| Spoken with stress on | Meaning |
|---|---|
| **Slate** drew the arm. | Not somebody else |
| Slate **drew** the arm. | Did not trace it |
| Slate drew the **arm**. | Not the leg |

Pitch often falls at the end of a statement and rises for many yes-or-no questions. A pause separates ideas and gives a listener time to think. Punctuation is your main control over a speech model's prosody: commas and periods create pauses, and short sentences sound clearer than long ones.

Worked example: "Now press play" rushes. "Now, press play." adds a beat that lets the reader find the button, and gives the mascot a place to point. Prosody is also where gestures belong: the stroke goes on the emphasized word, and blinks sit comfortably in the pauses.

## Before You Go

### Take Two: Try It Yourself

1. Write a ten-word line containing /m/, /b/, /p/, /f/, and /v/.
2. Write it in ARPAbet, using a pronunciation dictionary, and mark the syllables and stress.
3. Circle any word a speech model might say wrongly and write its spoken form.

## Summary

- Speech is a stream of sounds; spelling is a poor guide to it.
- Phonemes change meaning; graphemes are how we write them.
- Vowels shape the open mouth; bilabials and lip-teeth sounds must be visible.
- Stress and syllables give the mouth its rhythm, and coarticulation blends it.
- ARPAbet and pronunciation dictionaries make sounds into data, with overrides for the hard words.

!!! mascot-celebration "You Can Hear Like an Animator"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now split a sentence into phonemes, mark its stress, and spot the words that will cause trouble. Next we turn sound into files.

[See Annotated References](./references.md)
