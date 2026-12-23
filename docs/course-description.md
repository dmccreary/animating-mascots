---
title: Course Description for Animating Mascots
description: A detailed course description for Animating Mascots including overview, background topics, open-source and commercial tools, and learning objectives in the format of the 2001 Bloom Taxonomy
quality_score: 98
---

# Course Description

## Title

**Animating Mascots:** Using AI to Build Lightweight Talking Characters for Interactive Intelligent Textbooks

## Target Audience

This is a professional development course for web developers, textbook authors, and instructional
designers who can already build a web page by hand. College students in web development, digital
media, or educational technology can also use it.

Readers are **comfortable with JavaScript, CSS, and HTML**. They are **new to** animation, vector
illustration, speech synthesis, phonetics, lip syncing, and audio and video production. Every term
from those fields is defined and taught from the beginning.

## Prerequisites

Readers should already be able to:

- Write JavaScript that uses functions, objects, arrays, modules, promises, and DOM events
- Lay out and style a page with HTML and CSS
- Read and write JSON
- Debug a page with the browser's developer tools
- Run commands in a terminal and use Git and GitHub for basic version control
- Give instructions to an AI assistant or coding agent and check its output

A little Python helps, because several speech and image tools are Python programs. The course
supplies those scripts and explains them line by line where it matters.

**No experience is assumed** in drawing, SVG path editing, animation, audio engineering,
linguistics, machine learning, or video editing. No GPU is required.

## Course Overview

Many intelligent textbooks have a mascot: a small cartoon character, usually drawn as seven still
poses, that welcomes readers, gives tips, and warns about common mistakes. This course teaches you
how to make that character speak. The mouth follows the words, the eyes blink and look around, and
the hands gesture at the right moment.

The obvious way to do this is to generate a video file. Video works well on YouTube, but it is a poor
fit inside a textbook used by a large school in remote Africa with limited bandwidth to the internet.
Because these schools are an important audience for interactive intelligent textbooks, we need
to have a strategy that is frugal with network bandwidth.  In using video files, each clip is a large file, changing one word means rendering it again, and a
book with a hundred clips becomes slow and expensive to host. 

This course takes a different path.
We send the browser a **drawing, a small voice recording, and a list of times**, and JavaScript
draws the animation while the audio plays. One character is downloaded once and reused for every
line it speaks.  Although this approach does require a web browser that supports JavaScript, most students that use lightweight Chromebooks can still use these deployment strategies effectively.

AI does much of the work that once needed a studio. It draws consistent poses, cuts characters into
parts, traces them, speaks in a chosen voice, finds the time of every sound, and writes the
animation code. AI also makes mistakes that a beginner may not notice: a hand with six fingers, a
trace with thousands of useless points, or a mouth that is open on the letter *M*. The background
in this course gives you the vocabulary to ask for what you want and the judgment to see when the
result is wrong.

The course is built on many working examples. Yaniv Ben-Ami's
[book-mascot-avatars](https://github.com/yaniv256/book-mascot-avatars) project turned two textbook
mascots, Bounce and Bailey the Beaver, into talking browser characters. This book's own promo
workflow added a moving mouth to a third, Volt the Robot, and produces 30-second videos for a set
of textbooks. We study how these characters work, including the design choices that failed.

### Two Uses for One Character

| | Inside a textbook | Promoting a textbook |
|---|---|---|
| **Goal** | Help a reader at one specific moment | Get a viewer interested in the book |
| **Length** | A few seconds, used occasionally | About 30 seconds |
| **Delivery** | Drawn live in the browser | Rendered to video for YouTube, Shorts, and social media |
| **Starts when** | The reader clicks Play, or has opted in to auto-play | The viewer or the platform starts it |
| **Main limit** | Page weight, distraction, accessibility | Attention, captions, sound quality |

Many social platforms accept only video files but don't run JavaScript within a browser. So promos must be rendered. The same character, voice,
and timing data are used for both. The large file goes to the video platform and stays out of the
textbook and its Git repository.

### Why Lightweight Matters

These sizes were measured in December 2026 from the example projects, except where marked as an
estimate.

| Item | Size | Downloaded |
|---|---|---|
| Seven still PNG poses (Bailey, Ecology book) | 5.6 MB | As each pose appears |
| Complete Bounce avatar, all vector (compressed) | 94 KB | Once |
| Complete Bailey avatar, picture plus drawn mouth (compressed) | 154 KB | Once |
| Shared clip player (compressed) | 5 KB | Once |
| 30 seconds of speech, Opus at 24 kbps (estimate) | 90 KB | Per clip |
| Word and sound times for 30 seconds (estimate, compressed) | 5 KB | Per clip |
| Finished 30-second promo video, 1080p | 9 to 20 MB | Not in the book |

A complete animated character can be far smaller than the still pictures it came from. A second clip
adds only about 95 KB, and most of that is the voice. The video files are high-quality masters, and
a small web version would be several times smaller, but each new clip would still need another full
video.

## When to Use Lightweight Animation

Small files make animation *affordable*. They do not make it *useful*. Every clip asks for a
reader's attention, so each one needs a reason to exist. The default choice in this course is the
still mascot. An author moves up to voice or animation only when it does a job the page cannot do as
well without it.

### What the Research Says

| Question | Finding | What it means for a mascot |
|---|---|---|
| Do on-screen characters help learning? | A small average benefit (*g* = 0.20), with little sign that voice or motion changed the result ([Castro-Alonso and others, 2021](https://doi.org/10.1007/s10648-020-09587-1)) | A still mascot may do much of the work. Do not promise large gains from animation. |
| Does animation beat still pictures? | A small average benefit (*g* = 0.23) for instructional animation ([Berney and Bétrancourt, 2016](https://doi.org/10.1016/j.compedu.2016.06.005)) | These studies tested animated *explanations*, not talking characters. Animate the idea first and the mascot second. |
| Do gestures help? | Agents that gesture improved near transfer (*g* = 0.39) ([Davis, 2018](https://doi.org/10.1016/j.edurev.2018.05.002)) | Give gestures a purpose, such as pointing to the part of a diagram being discussed. |
| Do interesting extras hurt? | Interesting but irrelevant details lowered learning (*g* = −0.33) ([Sundararajan and Adesope, 2020](https://doi.org/10.1007/s10648-020-09522-4)) | Idle bouncing, jokes, and motion beside a diagram can do harm. |
| Should the mascot read the page aloud? | Speech plus the same text was no better than text alone; showing only key terms worked better than showing every word ([Adesope and Nesbit, 2012](https://doi.org/10.1037/a0026147)) | Add something new or summarize. Do not repeat the paragraph beside it. |
| Who benefits from hearing text? | Read-aloud tools improved comprehension for students with reading difficulties (*d* = 0.35) ([Wood and others, 2018](https://doi.org/10.1177/0022219416688170)) | Offer full read-aloud as a reader's choice, because it helps some readers and not others. |
| Should content come in pieces? | Learner-paced segments improved retention and transfer ([Rey and others, 2019](https://doi.org/10.1007/s10648-018-9456-4)) | Keep clips short, and let the reader decide when each one starts. |
| Does sound affect other people? | Noise can disrupt children's listening, memory, and reading, with larger effects on listening for children with language or attention disorders and second-language learners ([Klatte and others, 2013](https://doi.org/10.3389/fpsyg.2013.00578)) | One student's talking book is another student's distraction. |

A value of *g* or *d* near 0.2 is usually called small, and one near 0.5 is called medium. These are
averages from many different studies, and few of them tested a cartoon mascot in a full textbook.
They guide the first design. Testing with your own readers settles the question.

### When It Makes Sense

A short animated clip is a good candidate when it does at least one of these jobs:

- **Directs attention.** The mascot looks at or points to the part of a diagram it is describing.
- **Explains a picture.** The reader watches the diagram and listens, rather than looking back and
  forth between a picture and a paragraph.
- **Shows how something sounds,** such as the pronunciation of a new term or a second language.
- **Marks a rare, important moment,** such as a chapter welcome or a serious safety warning.
- **Supports readers who prefer or need to listen,** including some younger readers, readers with
  dyslexia, and English language learners.

### When to Avoid It

Use a still mascot, or no mascot, when:

- The clip would only read the nearby text aloud, unless the reader asked for read-aloud
- The reader is solving a problem, taking a quiz, or using a MicroSim
- The motion is decoration and would compete with a diagram for attention
- The content must be searched, skimmed, or studied slowly, such as code, formulas, or definitions
- The material is serious or sensitive and a cheerful character would feel wrong
- The audience is likely to find a talking cartoon childish; ask readers before deciding
- A clip has already played nearby, because novelty fades with repetition

As a starting rule, plan **no more than one to three short clips per chapter**, and keep every other
mascot still. This limit is a design judgment, not a research result, and it should be adjusted after
testing. The text must always be complete without the clip. A reader who never presses Play should
miss nothing that is needed to learn the material.

## Reader Control and Classroom Use

These books are read in classrooms with many students in one room. A page that starts talking on its
own can interrupt a lesson, embarrass a student, and distract everyone nearby. Reader control is
therefore a **requirement** of every project in this course, not an optional feature.

### The Opt-In Rule

**A clip never plays, and sound never starts, unless the reader clicks a control that plays it or has
turned on auto-play in the book's preferences.**

In practice, this means:

1. Every new reader starts with auto-play **off** for both motion and sound.
2. A mascot is a still picture until it is played. It does not blink, bounce, or wave for attention.
3. Opening a page, scrolling, hovering, or moving focus with the keyboard does not count as asking.
4. The Play control shows that the clip has sound and how long it lasts.
5. Pause, stop, and mute are always visible while a clip plays, including when auto-play is on.
6. Only one clip plays at a time. Playback stops when the reader leaves the page or tab.
7. Captions are on by default, so every clip also works with the sound off.
8. If a preference is missing, damaged, or cannot be read, the book behaves as if auto-play is off.

### Book-Wide Preferences

A small preferences panel, reachable from every page, lets readers change these defaults for the whole
book. Motion and sound are **separate** settings, because a student may be happy to see a silent,
captioned mascot but not to hear one.

| Setting | Default | Other choices |
|---|---|---|
| **Mascot animation** | Play only when I click | Play automatically; never animate |
| **Mascot sound** | Play only when I click | Play automatically; always mute |
| **Captions** | On | Off |
| **Remember my choices** | For this visit only | On this device |

The choices are saved in first-party cookies that apply to every page of the book. Building this
panel teaches several practical details:

- **Shared computers.** Many classroom devices are used by several students a day. Session cookies
  are the default so that one student's auto-play choice is less likely to surprise the next. Some
  browsers restore session cookies when they reopen, so the panel also has a **Reset** button.
- **Any address.** A book may be deployed on a school or district server, a public website, or
  several places at once. It may have its own domain or sit in a folder beside other books. The
  player finds the book's location when the page loads and never contains a fixed web address.
- **Cookie scope.** The cookie's path is set to the folder where that copy of the book is deployed,
  and its name includes a short book ID. This keeps settings separate when several books share a
  server. Each copy of a book at a different domain has its own settings, so a reader's choices do
  not follow them from one site to another.
- **Books inside other systems.** A learning management system may show the book in a frame from
  another site, where browsers often block cookies. The controls still work for the current page,
  and the quiet defaults apply on the next one.
- **Limited lifetime.** Some browsers may delete cookies set by JavaScript after a few days. The book
  then returns to its quiet defaults, which is the safe result.
- **Privacy.** The cookies hold only the settings. They contain no name, identifier, or reading
  history, and they are never used for tracking.
- **Browser rules.** A browser may still block sound until the reader interacts with the page, even
  when the reader has opted in. The player then shows its normal Play button and does not try to work
  around the block.
- **Device settings.** If the reader's device asks for reduced motion, automatic animation stays off.
  The reader can still press Play.
- **Consent belongs to the reader.** A link, a page author, or an embedded clip can never turn on
  auto-play. Only a choice made in the panel can.

### Sound in the Classroom

| Setting | Suggested use |
|---|---|
| Whole class, teacher's screen | The teacher presses Play once for everyone |
| Silent reading or individual work | Sound off, with captions; or headphones if the school allows them |
| Computer lab or learning station | Headphones, with sound started by a click |
| Small groups | One device per group at low volume, or captions only |
| Home or self-study | The reader's choice, including auto-play |

Headphones can be a good option, but they are not a complete answer. Some schools do not allow them,
some students do not have them or cannot wear them comfortably, and a student wearing them may miss
an instruction. A web page also cannot reliably tell whether headphones are connected. The book must
therefore never assume that its sound is private, and every clip must make sense without sound.

## The Workflow at a Glance

The course follows one pipeline from start to finish:

1. **Prepare** the seven mascot poses and choose the best one as the master drawing.
2. **Generate** one short reference clip of the master drawing speaking. It supplies the voice, the
   mouth shapes, and the gestures.
3. **Separate** the character into parts: body, eyes, eyelids, mouth, arms, and hands.
4. **Vectorize** the parts into clean, named SVG layers. Enlarge a small drawing, trace a rough
   outline, then redraw each part over the original.
5. **Rig** the parts so that each one can move around the right pivot point.
6. **Draw** a small set of mouth shapes and gesture poses, each traced from a chosen frame of the
   reference clip.
7. **Write** a short script for the mascot to say.
8. **Synthesize** the voice with a text-to-speech model, such as Chatterbox Turbo for a cloned
   character voice or Kokoro for a preset voice.
9. **Align** the recording to get the start and end time of each word and sound.
10. **Animate** the mouth, eyes, and hands in the browser from that timeline.
11. **Embed** the clip in a textbook page, or **render** it to video for promotion.
12. **Check** quality, accessibility, file size, and whether it helps learners.

Step 2 uses a paid service once per mascot, and it is optional. Without it, choose a preset voice and
draw the mouth shapes from a standard mouth chart.

The voice and its times are produced once, when the book is built. The published page needs no
application server, no API key, and no paid service. It is a set of ordinary static files, so it can
be hosted on a school or district web server, GitHub Pages, or any other static web host.

### One Reference Clip, Three Uses

The reference clip is made **before** any tracing, because later steps draw on it. Yaniv Ben-Ami made one
10-second clip each for Bounce and Bailey, and used it for three things:

| Use | What is taken from the clip | Where it goes |
|---|---|---|
| **Voice** | A short sample of the soundtrack | The reference sample for Chatterbox Turbo |
| **Mouth shapes** | One frame for each mouth shape | Traced to make the mouth drawings |
| **Gestures** | Key frames of a hand moving, a jump, or a smile | Traced to make the gesture poses |

The clip is study material only. The finished character contains no video.

**Writing the prompt.** Start from the master drawing, and describe the character, the scene, the mood,
and the exact line to say. Yaniv's prompts also include instructions that make the clip easier to use:

- "He speaks the whole time" gives more speech for the voice sample and more mouth shapes to choose from.
- "No music" keeps the voice sample clean.
- "Exactly the drawing's style" keeps the frames close to the original art.
- "His hands are empty" and "He stays in the same place" keep the frames easy to compare and trace.

Choose a line that includes many different sounds, with *M*, *B*, or *P* for closed lips and *F* or *V* for
teeth on the lip, so that every mouth shape appears in the clip.

### Three Levels of Animation

You do not need a complete rig to begin. The course teaches three levels, in order of effort.

| Level | How it works | Best for |
|---|---|---|
| **1. Pose swap** | Switch between the seven still pictures and add small bobs, tilts, and fades | Quick promos, short tips |
| **2. Hybrid** | Keep the original picture, cover the painted mouth and eyes, and draw moving ones on top | Characters with fur, shading, or texture that is hard to trace |
| **3. Full vector rig** | Every part is an SVG shape that can move or change form | Characters used often, with many gestures |

Tracing seven poses separately does not produce a Level 3 character. Each trace has different
shapes with different numbers of points, so one pose cannot change smoothly into another. A full
rig starts from **one** master drawing, and the other six poses become guides for moving its parts.
Learning why this is true, and how to plan for it, is one of the main goals of the course.

## Main Topics Covered

Each topic includes the background knowledge that a web developer new to the field needs.

### 1. Mascots as Teaching Tools

What a pedagogical agent is and what the research says about it. Topics include the seven standard
poses (neutral, welcome, thinking, tip, encouraging, warning, and celebration), character identity,
tone of voice, and Mayer's multimedia learning principles: modality, redundancy, personalization,
coherence, signaling, image, and embodiment. The benefits are real but modest. One
[2021 meta-analysis](https://link.springer.com/article/10.1007/s10648-020-09587-1) found a small
average gain in learning (*g* = 0.20). A badly placed mascot can distract readers, so this topic
also covers when **not** to animate. We read the research on seductive details, verbal redundancy,
segmenting, and classroom noise, interpret effect sizes, and use them to decide between a still
mascot, voice only, and a full animation.

### 2. Principles of Animation

The ideas that make motion look alive. Topics include frames and frame rate, keyframes and
in-betweens, timing and spacing, easing curves, squash and stretch, anticipation, follow-through,
overlapping action, arcs, secondary action, staging, exaggeration, and appeal. We separate *held*
poses from *moving* ones, explain idle motion, and show why small amounts of motion often work
better than large ones.

### 3. SVG and Vector Graphics in Depth

How a drawing becomes code. Topics include raster and vector images, the `viewBox` coordinate
system, groups and layer order, path commands, Bézier curves and control points, fills and strokes,
clip paths and masks, gradients, transforms, transform origin, named IDs, symbols and reuse,
winding direction, and point counts. This topic also compares SVG with Canvas and explains when each
one is faster.

### 4. Generating and Preparing Character Art with AI

How to get art that can be animated. Topics include text-to-image and image-to-image generation,
character reference sheets, keeping a character consistent across poses, writing prompts for flat
color and clear outlines, separated limbs, transparent backgrounds, removing leftover edge color,
trimming, registration (lining up poses), segmentation masks, and inpainting the area behind a moved
part. It also covers common AI drawing errors and a checklist for "animation-ready" art. Students then
turn the master drawing into one short reference clip with an image-to-video model, write its prompt,
and pull out the still frames that later chapters trace.

### 5. Converting Raster Poses to SVG

How automatic tracing works and why its output usually needs repair. Topics include color
quantization, edge detection, curve fitting, corner detection, stacked and cutout layering, seams,
speckle removal, path simplification, decimal precision, and SVG optimization. We compare four
methods (automatic tracing, AI-generated SVG, guided hand tracing, and shapes drawn by a coding agent)
on accuracy, file size, and how easily the result can be rigged.

The main method follows the one used for Bounce:

1. **Enlarge** the drawing if it is small. Bounce's picture was only 416 by 336 pixels, so it was
   enlarged eight times.
2. **Trace** it automatically to get a rough outline.
3. **Redraw** each part over the outline as a separate named shape. A person can do this in Inkscape, or
   direct an AI coding agent that writes each shape point by point.
4. **Compare** the new drawing with the original, fix each mismatch, and check again.

The comparison is called the **camera lucida** method, after a device that lets an artist see a subject
and the paper at the same time. It uses four views: the two pictures side by side, the two blended half
and half, a split view, and the new drawing alone on a dark page. The new drawing must never hide the
original. Every drawing uses the same named parts, so the player can move smoothly from one to another.

### 6. Rigging a Two-Dimensional Character

How to turn a drawing into a puppet. Topics include part hierarchy, parent and child transforms,
pivot points, joints, draw order, hidden overlap at the joints, forward kinematics, simple inverse
kinematics, bone-like and shape-based deformation, rest pose, pose libraries, naming conventions,
and storing a rig as data so that one player can run many mascots.

### 7. Browser Animation with JavaScript

How to move a rig in real time. Topics include `requestAnimationFrame`, elapsed time and frame
independence, CSS animation, the Web Animations API, interpolation, easing functions, springs, path
morphing and matching points, blending several movements, animation layers and priority, state
machines, seeded random numbers, and performance. A key idea is to calculate the picture from
**time** rather than from the previous frame, so that any moment can be drawn exactly.

### 8. Eyes, Hands, and Body Language

How a character shows attention and feeling. Topics include blink timing, gaze and small eye
movements, clipping a pupil inside an eye, eyelids and eyebrows, breathing, head tilts, nods on
stressed words, hand shapes, pointing, and a standard gesture vocabulary. Gestures can be triggered
by words in the script through a **gesture map**. We cover how to start a gesture slightly before
its word, avoid overlapping gestures, and keep a character from flailing. Key frames from the reference
clip show how the character moves, and each gesture pose is traced from one of them.

### 9. The Sounds of Speech

The small part of phonetics that lip syncing needs. Topics include graphemes and phonemes, vowels
and consonants, stress, diphthongs, coarticulation, the International Phonetic Alphabet, ARPAbet
labels such as `HH AH0 L OW1`, pronunciation dictionaries, grapheme-to-phoneme conversion, and
words that are hard to pronounce, such as names, acronyms, and technical terms.

### 10. Digital Audio Basics

What you need to know about sound files. Topics include waveforms, sample rate, bit depth, channels,
loudness (LUFS), peaks and clipping, silence trimming, noise, and the WAV, MP3, AAC, and Opus
formats. We compare bit rates for speech and find the lowest rate that still sounds clear.

### 11. Generating Speech with AI

How modern text-to-speech works and how to direct it. Topics include neural speech models, preset
voices, designing an original voice for each character, voice cloning from a reference sample, speaking rate, pitch, pauses, emotion, pronunciation
control, SSML, tags for laughs and sighs, choosing among several takes, local and hosted models, CPU and GPU use, and matching a voice to a character. It
includes writing for the ear: short sentences, natural phrasing, and one idea per clip. It also
covers consent for cloned voices, audio watermarks, and disclosing AI-generated speech.

### 12. Timing: Aligning Sound with Text

How to learn exactly when each sound happens. Topics include word and phoneme timestamps, times
reported by the speech model, forced alignment, acoustic models, speech recognition used for timing,
and estimating times from spelling as a fallback. We compare the methods for accuracy and cost, and
design a small JSON clip format that holds the caption text, words, phonemes, and times.

### 13. Lip Syncing

How timed sounds become a moving mouth. Topics include visemes, many-to-one mapping from phonemes to
mouth shapes, the nine-shape animators' chart (A to H and X), jaw, lip, tongue, and teeth layers,
blending between shapes, coarticulation, and closing the mouth in silence. Two details matter most.
First, the lips must visibly close on *M*, *B*, and *P*, even when the sound is very short. Second,
the mouth should move slightly **before** the sound. The example characters lead by 45 to 80
milliseconds. We also adapt mouth shapes to beaks, muzzles, and buck teeth.

To draw the shapes for a new mascot, students line up the frames of the reference clip in which it makes
each sound, choose the frame that looks best, and trace it. A person makes this choice, because the
clearest frame is not always the one in the middle of the sound.

### 14. Building the Clip Player and Reader Preferences

How to package a character as a reusable web component. Topics include Web Audio and the `<audio>`
element, autoplay rules, keeping animation locked to the audio clock, iframes and sandboxing,
`postMessage` protocols, separating the player from the character, self-contained HTML files, lazy
loading, caching, and embedding a clip in a Zensical or MkDocs page. The player enforces the opt-in
rule. Topics include play, pause, stop, and mute controls, a book-wide preferences panel, session and
persistent cookies, cookie path and lifetime, deployment at any web address, safe defaults, sharing settings with clips inside
iframes, and falling back to a Play button when the browser blocks sound.

### 15. Rendering Promotional Videos

How to turn a browser animation into a video file. Topics include deterministic rendering, stepping
a clock frame by frame in a headless browser, 30-second storyboards, script pacing (about 75 words),
portrait (1080 × 1920) and landscape (1920 × 1080) layouts, burned-in captions, background music,
lowering music under speech, loudness for online video, codecs and containers, FFmpeg, and publishing
with a good title and description.

### 16. Accessibility, Quality, and Evaluation

How to make clips that work for everyone and prove their value. Topics include captions and
transcripts, opt-in playback, pause and mute controls, `prefers-reduced-motion`, keyboard and screen
reader support, and the relevant WCAG criteria (1.4.2 Audio Control and 2.2.2 Pause, Stop, Hide).
Quality topics include lip-sync review, contact sheets, file size budgets, and automated tests.
Evaluation topics include A/B/C experiments that compare a still mascot, voice only, and voice with
animation, plus classroom observation of distraction to nearby students and privacy when readers are
minors.

### 17. Automation, Agent Skills, and Rights

How to scale from one clip to a library. Topics include batch manifests, naming audio files by a hash
of their text so that only changed lines are regenerated, build scripts, keeping large files out of
Git, writing agent skills that repeat the workflow, and human review points. Rights topics include
code and artwork licenses, Creative Commons terms, permissive and copyleft software, model licenses,
the terms of commercial AI services, and crediting artists.

## Tools

### Open-Source and Free Tools

These tools are the default choice for every step. Licenses were checked in December 2026, and
readers should check them again before publishing.

| Step | Tool | What it does | License |
|---|---|---|---|
| Cut out | [rembg](https://github.com/danielgatis/rembg) | Removes picture backgrounds on your own computer | MIT |
| Separate parts | [SAM 2](https://github.com/facebookresearch/sam2) | Makes masks for parts such as an arm or an eye | Apache-2.0 |
| Trace | [VTracer](https://github.com/visioncortex/vtracer) | Traces full-color pictures to SVG | MIT |
| Trace | [Potrace](https://potrace.sourceforge.net/) | Traces black-and-white shapes with smooth curves | GPL |
| Trace | [Trazor](https://github.com/PhenX/Trazor) | Traces color pictures in the browser or on your own computer; can trace shared edges with no gaps | FSL-1.1-ALv2 (source available) |
| Edit | [Inkscape](https://inkscape.org/) | Visual SVG editor for cleanup, layers, and mouth shapes | GPL |
| Optimize | [SVGO](https://github.com/svg/svgo) | Shrinks SVG files; must be set to keep IDs | MIT |
| Animate | Browser APIs | `requestAnimationFrame`, CSS, and Web Animations, with no download | Built in |
| Animate | [Anime.js](https://github.com/juliangarnier/anime) | Timelines, easing, and SVG morphing | MIT |
| Animate | [Motion](https://github.com/motiondivision/motion) | Springs and general web animation | MIT |
| Morph | [Flubber](https://github.com/veltman/flubber) | Blends between shapes with different point counts | MIT |
| Speak | [Kokoro](https://github.com/hexgrad/kokoro) | Small, fast speech model with preset voices; its predicted durations give sound times | Apache-2.0 |
| Speak | [Chatterbox Turbo](https://huggingface.co/ResembleAI/chatterbox-turbo) | Clones a character voice from a short sample and can laugh or sigh on cue; English only; adds a hidden watermark | MIT |
| Speak | [Piper](https://github.com/OHF-Voice/piper1-gpl) | Very light speech engine for slow computers | GPL-3.0 |
| Align | [PocketSphinx](https://github.com/cmusphinx/pocketsphinx) | Finds word and phoneme times from audio and its script | BSD-style |
| Align | [Montreal Forced Aligner](https://github.com/MontrealCorpusTools/Montreal-Forced-Aligner) | Forced alignment with models for many languages | MIT |
| Align | [WhisperX](https://github.com/m-bain/whisperX) | Transcribes audio and gives word times | BSD-2-Clause |
| Lip sync | [Rhubarb Lip Sync](https://github.com/DanielSWolf/rhubarb-lip-sync) | Turns a recording directly into timed mouth shapes | MIT |
| Render | [Playwright](https://github.com/microsoft/playwright) | Steps a page frame by frame and captures pictures | Apache-2.0 |
| Encode | [FFmpeg](https://ffmpeg.org/) | Converts audio, mixes sound, and builds videos | LGPL or GPL |

**Free is not always open source.** [GSAP](https://gsap.com/community/standard-license/) is a
popular animation library that is now free for commercial websites, including its shape-morphing
plugin. It remains proprietary, and its license forbids some uses, such as building it into a
competing no-code animation tool. Similarly, SAM 3 has downloadable weights but uses Meta's own
license, while SAM 2 uses a standard open-source license. Trazor publishes its source code, and its
license allows internal use and non-commercial teaching, but not offering it to others as a competing
commercial product. Each version changes to the open-source Apache 2.0 license after two years.

### Speaking in a Character's Own Voice: Chatterbox Turbo

[Chatterbox Turbo](https://huggingface.co/ResembleAI/chatterbox-turbo) from Resemble AI is the
course's main tool for cloned character voices. It is a compact speech model (350 million parameters)
with an MIT license, and the Bounce and Bailey project uses it. Given a line of text and a recording
of the mascot's voice, it returns that line spoken in the same voice:

```python
from chatterbox.tts_turbo import ChatterboxTurboTTS
import torchaudio

model = ChatterboxTurboTTS.from_pretrained(device="cpu")
wav = model.generate("Welcome to chapter one!", audio_prompt_path="mascot-voice.wav")
torchaudio.save("welcome.wav", wav, model.sr)
```

Working with it teaches these practical lessons:

- **The reference sample matters most.** It must be longer than 5 seconds, and about 10 seconds is
  recommended. It should be one clean voice speaking in the mood you want.
- **It runs without a GPU,** only more slowly. The first run downloads about 4 GB of model files to
  the author's computer. Readers of the book never download the model.
- **Tags add life.** Tags such as `[laugh]`, `[chuckle]`, and `[cough]` make the character produce that
  sound. Use them rarely, and test each one with the mascot's voice.
- **It gives no timing.** The model returns only sound, so a forced aligner must find the word and
  phoneme times. Remove the tags from the text sent to the aligner, or it will look for the spoken
  word "chuckle." A laugh also needs its own mouth movement, because it has no phonemes in the script.
- **Each run is a little different.** Generate several takes, choose the best, and save it. Align the
  saved recording, never a new one.
- **Every recording is watermarked.** The inaudible PerTh mark identifies the sound as AI-generated.
  Leave it in place, and tell readers that the voice is synthetic.
- **It speaks only English.** The related Chatterbox Multilingual model covers more than 20 languages.

**Kokoro or Chatterbox Turbo?** Choose Kokoro when a preset voice is good enough, because it is smaller
and reports sound times itself. Choose Chatterbox Turbo when the mascot needs a voice of its own.

### Commercial Tools and When to Use Them

Paid tools are useful when they save hours of repair or when open tools cannot reach the needed
quality. In this course they are used **only while making a clip**. Their output is saved as an
ordinary file, and the published textbook never depends on a paid service.

| Need | Examples | What you gain | What to watch for |
|---|---|---|---|
| Consistent character art | Image models from OpenAI, Google, and others | Follow a reference drawing and hold a character across poses | Extra fingers, changed details, unclear outlines |
| Cleaner tracing | [Vectorizer.AI](https://www.vectorizer.ai/), [Recraft](https://www.recraft.ai/), Adobe Illustrator Image Trace | Smoother curves and fewer stray shapes than basic tracing | Parts are still unnamed and need rigging |
| Natural, expressive voices | [ElevenLabs](https://elevenlabs.io/) | High-quality voices, emotion, and cloning; can return a time for each character | Gives letter times rather than sound times, so alignment is still needed; the commercial license starts with a paid plan |
| A unique voice matched to each character | [Seedance](https://seed.bytedance.com/en/seedance2_5) (ByteDance) | Creates a short clip of your mascot speaking, with a high-quality voice that suits the drawing; the sound becomes the reference sample for voice cloning, and the frames become guides for mouth shapes and gestures | It is a video model, so a separate speech tool must speak new lines in that voice; a one-time cost of a few dollars per mascot; check that its terms allow cloning and reuse of the voice |
| Voice with mouth shapes included | [Azure AI Speech](https://learn.microsoft.com/azure/ai-services/speech-service/how-to-speech-synthesis-viseme) | Returns 22 numbered visemes with times | Must be mapped to your own mouth drawings |
| Voice with mouth shapes included | [Amazon Polly](https://docs.aws.amazon.com/polly/latest/dg/speechmarks.html) | Returns viseme "speech marks" as JSON | Not available for its newest generative voices |
| Visual rigging | [Rive](https://rive.app/) | Editor with bones and state machines; small files and MIT-licensed players | Exporting without a splash screen needs a paid plan; adds a runtime download |
| Puppet performance | Adobe Character Animator | Fast lip sync and webcam-driven motion | Produces video, so it suits promos only |
| Motion reference | Image-to-video models such as Seedance and Veo | Shows how *your* character might gesture or talk; frames become guides for drawing poses | Large files, changing details, cost per second; use as a reference, not as the product |
| Coding and automation | Claude Code and similar coding agents | Writes rigs, players, build scripts, and tests; can also redraw a character as named SVG shapes | Must look at rendered frames, not only at code |

The example mascots show this mixed approach. For both Bounce and Bailey, one short AI-generated clip
supplied the voice and the mouth shapes. The clips were used as study material. The browser characters
contain no video.

**Giving each character its own voice.** Preset voices are quick, but two mascots may end up sounding
alike. Bounce and Bailey show another way:

1. Give Seedance a written description of the mascot, including personality, age, energy, pace, and
   accent. Add the mascot's drawing so that the voice suits the character.
2. Generate one short clip, and listen to it. Yaniv needed only one for each mascot. Try again only if the
   voice does not suit the character.
3. Extract about 10 seconds of clean speech, with no music or background noise.
4. Use that recording as the reference sample for Chatterbox Turbo.
5. Generate every later line with Chatterbox Turbo, on your own computer.

Yaniv Ben-Ami reports using Seedance **only once per mascot, at a cost of a few dollars**, to create
an authentic voice from the mascot's description. After that, new lines cost nothing to generate, and
the mascot keeps the same voice in every clip. Save the reference clip, the voice sample, and the prompt
with the mascot's source files, because together they define the character. The clip is an adaptation of the
mascot's artwork, so it must follow the artwork's license. The prompt should describe an original voice and never imitate a real person.

### Choosing a Tool

For each step, the course asks the same five questions:

1. Does an open-source tool reach acceptable quality for this character?
2. How much repair time would the paid tool save?
3. Does its license allow use in a free textbook **and** in a promotional video?
4. Can the result be saved so that the published page does not depend on the service?
5. Can the step be repeated next year if the price, model, or company changes?

Prices and features change quickly. The chapters teach how to compare tools, and dated notes
record what was true when each comparison was made.

## Topics Not Covered

To keep the course focused, these topics are outside its scope:

- Three-dimensional modeling, 3D rigging, and game engines
- Photorealistic talking heads, deepfakes, and digital copies of real people
- Cloning the voice of any person without their permission
- Live conversational tutors and real-time speech recognition, except as a short look ahead
- Training or fine-tuning image, speech, or language models
- Feature-length or broadcast animation and professional video editing
- Drawing and illustration skills beyond cleaning up and adjusting shapes
- Singing, music composition, and advanced sound design
- An introduction to HTML, CSS, JavaScript, or Git
- Mascot design from the first idea; readers start with an existing character or one from the
  [Book Mascots](https://dmccreary.github.io/book-mascots/) gallery

## Learning Outcomes

After completing this course, students will be able to:

### Remember

*Retrieving, recognizing, and recalling relevant knowledge from long-term memory.*

- List the seven standard mascot poses and the purpose of each
- Define keyframe, in-between, easing, pivot point, rig, and rest pose
- Define phoneme, viseme, ARPAbet, forced alignment, and coarticulation
- Name the nine mouth shapes in the standard animators' chart and a sound that uses each one
- Identify the main SVG path commands and the parts of a Bézier curve
- Recall the common audio formats and typical bit rates for speech
- Identify which tools in the workflow are open source, free but proprietary, or commercial
- State the accessibility rules that apply to moving and speaking content
- State the opt-in rule for motion and sound and the default value of each reader preference

### Understand

*Constructing meaning from instructional messages, including oral, written, and graphic communication.*

- Explain why sending a drawing, a voice file, and a timeline uses less bandwidth than sending video
- Explain why separately traced poses cannot be morphed smoothly into each other
- Describe how sound times move from a speech model or aligner to a mouth shape on the screen
- Explain why many phonemes share one viseme
- Explain why mouth movement should slightly lead the sound
- Summarize how timing and spacing change the feeling of a movement
- Compare the pose-swap, hybrid, and full vector approaches
- Describe how Mayer's principles apply to a talking mascot
- Summarize what research says about animation, on-screen characters, redundant speech, and
  irrelevant details
- Explain why sound must be opt-in in a shared classroom and why headphones do not fully solve the
  problem
- Explain the difference between preset voices and voice cloning, including the need for consent

### Apply

*Carrying out or using a procedure in a given situation.*

- Prepare a mascot pose by removing its background, trimming it, and separating its parts
- Write a prompt for a reference clip, and extract its voice sample and key frames
- Convert a raster pose to a clean SVG with named layers
- Check a traced drawing against the original with the camera lucida method
- Choose and trace one frame of a reference clip for each mouth shape
- Set pivot points and rotate an arm around its shoulder and elbow
- Animate blinks, gaze, breathing, and head tilts with JavaScript
- Generate a voice clip with an open-source speech model on an ordinary computer
- Clone an original character voice from a reference sample and use it for new lines
- Align a recording with its script to get word and phoneme times
- Drive a mouth from a phoneme timeline while staying synchronized with the audio
- Write a gesture map that triggers hand movements from words in a script
- Embed a click-to-play mascot with captions in a textbook page
- Store and read book-wide playback preferences in cookies, with quiet defaults
- Render a browser animation to portrait and landscape video files

### Analyze

*Breaking material into constituent parts and determining how the parts relate to one another and to an overall structure or purpose.*

- Break a mascot drawing into parts and decide which ones must move
- Diagnose a lip-sync fault as a problem with the audio, alignment, mapping, drawing, or playback clock
- Examine a traced SVG to find extra points, seams, and badly grouped shapes
- Compare the timing accuracy of model timestamps, forced alignment, and spelling-based estimates
- Measure where the bytes go in a clip and find the largest savings
- Trace a message through the player and character frame to locate a fault
- Distinguish movement that supports a learning goal from movement that distracts from it

### Evaluate

*Making judgments based on criteria and standards through checking and critiquing.*

- Judge whether a lesson should use an animated mascot, a still mascot, voice only, or none, and
  support the decision with research
- Assess whether a player respects reader choice in a classroom, on a shared computer, at different
  web addresses, and when cookies are missing or blocked
- Critique a clip for lip-sync accuracy, timing, appeal, and consistency with the character
- Choose between an open-source and a commercial tool using quality, cost, license, and repeatability
- Assess whether a character's art is ready to animate or should be redrawn
- Check a clip against accessibility criteria and a file size budget
- Judge whether artwork, voice, and code licenses permit a planned use
- Evaluate AI-generated art, speech, and code, and decide what needs human correction
- Interpret an experiment that compares learners who saw still, voice-only, and animated versions

### Create

*Putting elements together to form a coherent or functional whole; reorganizing elements into a new pattern or structure.*

- Design a reusable SVG rig from an existing set of seven poses
- Draw a set of mouth shapes suited to an unusual face, such as a beak, muzzle, or robot screen
- Design a gesture library that expresses a mascot's personality
- Build a clip player that can run more than one mascot
- Design a preferences panel that lets readers opt in to automatic motion and sound separately
- Write and produce a 30-second promotional video narrated by a mascot
- Develop an automated build that regenerates only the clips whose scripts changed
- Write an agent skill that guides an AI assistant through part of the workflow
- Plan a study that tests whether an animated mascot improves learning

## Capstone Project

Bring one mascot to life and use it both ways. Starting from an existing set of seven poses, each
student produces:

1. **A character:** a Level 2 or Level 3 mascot with a moving mouth, blinking eyes, and at least four
   gestures.
2. **Three textbook clips:** a chapter welcome, a tip, and a warning, each 10 seconds or shorter,
   with captions and playback controls, embedded in a real textbook page. Each clip includes one or
   two sentences explaining why it needs animation. Nothing moves or makes sound until the reader
   clicks Play or opts in through a book-wide preferences panel.
3. **One promotional video:** 30 seconds long, in portrait and landscape formats.
4. **A repeatable build:** scripts or an agent skill that recreate everything from the source files.
5. **A short report:** tool choices, licenses, file sizes, an accessibility check, and feedback from
   at least three viewers.

**Size budget:** the character must be under 200 KB compressed, and each textbook clip must add less
than 50 KB. The published textbook page may not call any paid or live service.

Alternative capstones include converting a pose-swap promo to a lip-synced version, building one
player that runs three mascots, creating the same clip in two languages with a
multilingual speech model, or running a small classroom
comparison of still and animated mascots.

## Interactive MicroSims

The course uses simulations so that readers can *see* ideas that are hard to describe. Planned
examples include:

- **Easing Explorer:** change the timing curve and compare two bouncing characters
- **Bézier Path Editor:** drag control points and watch the SVG code change
- **Pivot Point Lab:** move an arm's pivot and see why the shoulder breaks
- **Pose Morph Tester:** compare matched and unmatched points when shapes blend
- **Viseme Chart:** choose a sound and see the mouth shape it needs
- **Lip-Sync Timeline:** view the waveform, words, phonemes, and mouth shapes together
- **Lead Time Slider:** shift the mouth earlier or later and find where it looks right
- **Blink and Gaze Tuner:** adjust idle motion from lifeless to distracting
- **Animate or Not?:** sort lesson situations into still, voice only, or animated, with research-based
  feedback
- **Playback Preferences Simulator:** change the reader's settings, device, and browser rules, and see
  whether a clip plays, plays silently, or waits for a click
- **Gesture Map Editor:** connect words to hand movements and test for collisions
- **Clip Size Calculator:** compare vector, hybrid, and video delivery for a whole book

## Why This Course Matters

Independent authors can now give a free textbook a recognizable character with its own voice, a
result that recently required an animation studio. Doing it with small files matters most for the
readers who benefit most from free textbooks: students on older phones, slow connections, and
limited data plans. The same skills apply to many other projects, including museum guides, product
tutorials, language lessons, and accessible explanations. Because the workflow relies on open tools
and standard web formats, the characters can be shared, repaired, and reused for years.

## Acknowledgments and Key Resources

- [book-mascot-avatars](https://github.com/yaniv256/book-mascot-avatars) by Yaniv Ben-Ami: the
  research and working code behind Bounce and Bailey, with a
  [live demo](https://realtimevoice.dev/bounce/). Code is Apache-2.0, and artwork is CC BY-NC-SA 4.0.
- [How Bounce and Bailey were made](https://github.com/yaniv256/book-mascot-avatars/blob/main/docs/HOW-THEY-WERE-MADE.md)
  by Yaniv Ben-Ami: a step-by-step guide with the reference clips and the full prompts.
- [Book Mascots](https://dmccreary.github.io/book-mascots/) by Dan McCreary: a gallery of mascots
  with their standard poses.
- [How effective are pedagogical agents for learning?](https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/How-Effective-are-Pedagogical-Agents-for/99900601056901842)
  by Schroeder, Adesope, and Gilbert (2013): a meta-analysis that found a small benefit, larger for
  K–12 students than for older learners.
- [Understanding WCAG 2.2.2: Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide)
  from the W3C.
