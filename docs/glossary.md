---
title: Glossary of Terms
description: Definitions of the concepts covered in Animating Mascots
---

# Glossary of Terms

#### Acoustic Models

Trained software that estimates, for each very short slice of audio, how likely it is to be each speech sound.

Trained on particular languages and speakers, they are less certain about others.

See also: Forced Alignment, Neural Speech Models

#### Adobe Character Animator

A commercial program that animates a layered puppet live from a microphone and webcam, including mouth movement, for performing a character in real time.

Its output is video or a performance inside Adobe tools, so it suits promos, not clips inside a book.

**Example:** A presenter talks into a microphone while the puppet's mouth follows along.

See also: Lip Sync, Promotional Videos

#### Agent Skills

Written instructions, usually a folder containing `SKILL.md` and any scripts, that teach an AI assistant how a project does a particular job.

The description at the top tells the assistant when to use it.

See also: Coding Agents

#### Agent-Drawn Vector Shapes

Outlines written point by point by an AI coding assistant, which renders them over the original, inspects the result, and corrects mismatches under human direction.

A person still judges whether it looks like the character.

**Example:** "Draw `shoe-left` with at most 8 points, overlay it at 50 percent opacity, and fix the largest mismatch."

See also: Coding Agents, Camera Lucida Tracing

#### AI Assistants

Programs instructed in ordinary language that respond with text, code, or images, produced quickly and confidently but not always correctly.

**Example:** A chat assistant can draft a character description, while the author decides what is actually true of the character.

See also: Coding Agents, Reviewing AI Output

#### AI Drawing Errors

Recurring mistakes of image generators, such as wrong finger counts, mirrored features, invented details, merged shapes, stray text, and fake transparency.

Knowing the usual suspects makes them quick to find.

**Example:** A joyful celebration pose may hide four fingers, two hinge bolts, and a painted checkerboard background.

See also: Reviewing AI Output

#### AI Model Licenses

Terms stating what you may do with a model's files, where code, trained weights, and individual voices may differ, and must be checked separately.

Some downloadable weights allow only research or non-commercial use.

See also: AI Service Terms

#### AI Service Terms

The contract accepted when using a hosted AI tool, governing output ownership, commercial use, voice reuse, training on uploads, and rights after cancellation.

Save a dated copy, because terms change.

**Example:** Before publishing, check that the plan covers both a free textbook and a promo video.

See also: AI Model Licenses, Commercial Voice Services

#### AI-Generated SVG

Vector code written by a language model from a description or picture, with named groups but coordinates chosen without seeing the rendered result.

Treat it as a draft: open it and compare.

**Example:** A simple button may come out well, while a faithful likeness of a mascot usually does not.

See also: AI Drawing Errors, Agent-Drawn Vector Shapes

#### Alignment Accuracy

How close computed speech times are to the true ones, measured against times marked by hand, often summarized as a mean absolute error.

Check both the average error size and whether errors all lean one way.

**Example:** Errors of +48, +50, and +46 ms are fixed by one subtraction; +60, -55, and +10 are not.

See also: Forced Alignment

#### Animation

A series of still pictures shown quickly enough that the viewer perceives motion, although nothing on the screen actually moves.

Frames can be stored in advance as video or drawn live by the browser.

**Example:** Six drawings of a rising arm look like a wave at 12 per second and like six separate pictures at 2 per second.

See also: Frames, Timing

#### Animation Layers

Independent sources of movement, such as breathing, blinking, speech, and gesture, each proposing values only for the parts it cares about.

One can be changed without touching the others.

**Example:** The speech source opens the mouth while the gesture source raises the right arm, with no argument between them.

See also: Animation Priority, Mouth Layers

#### Animation Libraries

Prewritten code packages that supply timelines, easing, and shape morphing that would otherwise be written by hand, at the cost of extra download size.

Add one when you can name its job, since each brings download size, updates, and a license.

**Example:** A simple arm raise needs none of them; complex morphing between unmatched shapes might.

See also: Anime.js Library, GSAP Library

#### Animation Loop

Code that runs repeatedly, each pass working out what a character should look like now and drawing one frame, typically once per screen refresh.

Its three jobs are reading the time, calculating the pose, and applying it.

**Example:** Pressing Play twice without a guard starts two loops that both move the arm.

See also: RequestAnimationFrame, Elapsed Time

#### Animation Performance

Whether each frame is computed and drawn in time, about 16.7 ms at 60 frames a second, while sharing that time with the rest of the page.

Huge paths, blur filters, and interleaved layout reading and writing cause most trouble.

See also: Path Point Count, Browser Developer Tools

#### Animation Priority

A ranking that decides which source of movement wins when two want the same part, so that the more important one controls it.

The winner fades in rather than snapping, and blinks are always allowed on the eyelids.

**Example:** A thinking gesture asking for a 6-degree head tilt outranks idle motion asking for 1.

See also: Animation Layers, Gesture Collision Rules

#### Animation Timeline

A list of motion events with start times, durations, and values, read to find a character's pose at any moment.

Keeping motion as data lets timing change without editing code.

**Example:** Before its first event a part rests; afterward the latest started event decides where it is.

See also: Keyframes, Mouth Timeline

#### Animation-Ready Art

Artwork that can be separated and moved without further repair, having flat colors, clear outlines, separated limbs, an uncovered face, and true transparency.

Regenerating a flaw takes a minute; fixing it after rigging can take an afternoon.

**Example:** A pose whose left hand overlaps the body by a few pixels does not yet qualify.

See also: Limb Separation in Art, Clear Outlines

#### Anime.js Library

A small MIT-licensed JavaScript package offering animation, timelines, easing, springs, and SVG helpers, including the ability to morph one outline into another.

Its morphing resamples outlines into straight segments, so check that curves still look smooth.

See also: Animation Libraries

Contrast with: GSAP Library

#### Anticipation

A small movement in the opposite direction just before the main one, which readies the viewer's eye for what is coming.

**Example:** Slate's clapper opens a little wider for a tenth of a second before snapping shut, so the clap has an audience.

See also: Follow-Through

#### Arm Movement

Motion of an arm driven by rotation at the shoulder, which carries the hand along a natural curve, typically with a preparation, an arrival, and a return.

A little anticipation and a lagging hand make it lively.

**Example:** The arm arrives at a point in 0.35 seconds, holds, and returns more slowly, so it does not look retracted.

See also: Motion Arcs, Forward Kinematics

#### ARPAbet Labels

An ASCII notation for English speech sounds using one or two capital letters each, with a digit on every vowel marking its stress.

Pronunciation dictionaries and aligners use it: 1 is primary, 2 secondary, and 0 unstressed.

**Example:** *Slate* is `S L EY1 T`.

See also: Phonemes

Contrast with: International Phonetic Alphabet

#### Artist Attribution

Credit given to the maker of a work, naming title, author, source, and license, and saying if it was changed.

Every Creative Commons license requires it; CC0 does not. TASL is the memory aid.

See also: Creative Commons Licenses

#### Artwork and Code Licensing

Covering a mascot package with two kinds of terms, software terms for its programs and creative-work terms for its art.

State the split in a README and place a license file in each folder.

See also: Creative Commons Licenses, Permissive Licenses

#### Audience Fit

The match between a design and the people who will use it, including their age, knowledge, language, devices, and taste.

**Example:** A three-second wave may delight a middle-school class, while a tax-law course is better served by a still picture and one plain sentence.

See also: When to Animate Decision, Think-Aloud Testing

#### Audio Bit Rate

The number of bits used for each second of compressed sound, in kilobits per second, which directly determines file size.

Divide by 8 to get kilobytes per second.

**Example:** At 24 kbps, 30 seconds of speech takes 90 KB; at 128 kbps, 480 KB.

See also: Speech Bit Rate Selection

#### Audio Channels

Independent streams of sound measurements carried in one file, one for mono and two for stereo, such as left and right speakers.

A single speaking character needs only one.

See also: Uncompressed Audio

#### Audio Clock Synchronization

Deriving every animation time from the playing sound's own position rather than from frame counts or a separate timer, so that movement cannot drift away.

If sound stalls, pauses, or slows, the drawing follows with no extra code.

**Example:** A slow laptop counting frames can fall 3.3 seconds behind in a 10-second clip; reading `audio.currentTime` does not.

See also: Time-Based Drawing, Elapsed Time

#### Audio Peaks and Clipping

The highest points a waveform reaches, and the flattening with harsh crackle that occurs when sound would exceed the digital ceiling of 0 dBFS.

Lost shape cannot be restored by lowering the volume, so leave headroom of about 1.5 dB.

See also: Loudness, Bit Depth

#### Audio Watermarks

Signals hidden in a recording that software can detect and people cannot hear, marking it as made by a particular system.

They support disclosure without replacing it, and should be left in place.

See also: Synthetic Voice Disclosure

#### Automated Player Tests

Small programs that operate the player and verify the result, run after every change, such as whether sound stays off until requested.

Test the promises that hurt most if broken, such as silence for a new reader.

**Example:** A Playwright test opens the page, waits, and confirms the audio is still paused. It cannot prove Slate is charming.

See also: Headless Browser, Lip Sync Review

#### Autoplay Fallback

What happens when a reader has opted in but the browser still refuses sound: the ordinary Play button is shown.

No retry loops, and no smuggling sound in on an unrelated click.

See also: Browser Autoplay Policy, JavaScript Promises

#### Background Music

Instrumental or other accompaniment that sets mood and fills gaps between spoken lines without competing with them, usually kept well below the voice.

You need a license to publish it, so record title, author, license, and source.

See also: Music Ducking, Artist Attribution

#### Background Noise

Steady unwanted sound in a recording, such as a fan, hum, or room echo, that sits behind the speech and was not intended.

It matters most in a voice sample for cloning, which may copy it. Remove the cause before reaching for filters.

**Example:** Speech at -20 dBFS over gaps at -62 gives a comfortable 42 dB signal-to-noise ratio.

See also: Reference Voice Sample

#### Background Removal

Finding the character in a picture and making every other pixel see-through, typically with a trained model that separates subject from surroundings.

The free tool rembg does this on your own computer, but may remove too much or leave scraps.

**Example:** If a cream hand loses a bite on a white backdrop, regenerate on plain green, a color Slate never wears.

See also: Transparent Backgrounds, Edge Color Cleanup

#### Batch Manifests

Editable lists of everything to be produced, keeping what to make separate from how a program makes it, so that writers can change content without touching code.

Shared defaults apply to every entry.

**Example:** One entry holds a `caption` for the reader and a `spoken` respelling for the voice.

See also: Build Scripts

#### Bezier Curves

Smooth curves defined by two endpoints and one or two pulling points that the line heads toward but usually does not touch.

SVG's `Q` uses one pulling point and `C` uses two.

**Example:** Raising the middle point of a mouth curve from 140 to 188 turns a nearly closed mouth into a shout.

See also: Control Points, Easing Curves

Contrast with: Catmull-Rom Splines

#### Bilabial Consonants

The sounds /p/, /b/, and /m/, made by closing both lips completely, stopping the airflow there before releasing it or sending it through the nose.

This is the most visible event in speech, and viewers notice at once when it is missing.

**Example:** "Bouncing beavers blow big bubbles" has six /b/ sounds, each needing a visible closure.

See also: Lip Closure Rule

#### Bit Depth

The number of bits storing each sound measurement, which sets how many distinct levels it can take and how quiet its added hiss is.

Sixteen bits gives 65,536 levels and is clean for any mascot voice.

See also: Sample Rate, Uncompressed Audio

#### Blink Timing

The choice of when eyelids close, using irregular gaps of roughly 2 to 6 seconds, often near pauses and ends of phrases.

Avoid stressed words, when the eyes should be open.

See also: Blinking, Seeded Random Numbers

#### Blinking

A quick closing and reopening of both eyelids, with closing faster than opening, taking about a fifth of a second in all.

About 0.06 seconds down, 0.04 held, and 0.10 up works well.

**Example:** Close only one eye and it becomes a wink, which says something else entirely.

See also: Blink Timing, Eye Rig

#### Body Part Separation

Cutting a character into the pieces that need to move on their own, and only those, each as its own named shape or group.

Too few means nothing moves; too many means managing fifty objects to say hello.

**Example:** Both arms get their own groups, while stripes simply ride along with the clapper stick.

See also: Limb Separation in Art, Part Hierarchy

#### Bone-Based Deformation

Tying a shape's outline to hidden segments by assigned weights, so that one continuous piece bends smoothly instead of creasing.

It suits soft characters but needs a tool or considerable code.

**Example:** A single tube arm bends at the elbow without showing two separate rigid pieces.

Contrast with: Shape-Based Deformation

#### Book-Wide Preferences Panel

The single place, linked from every page, where readers set animation, sound, captions, and how long choices are remembered, for the entire book.

Radio buttons in a `<fieldset>` give keyboard and screen reader support for free.

See also: Quiet Default Settings, Separate Motion and Sound

#### Breathing Motion

A slow, slight rise and fall of the body that keeps a motionless character from looking frozen, usually by gently scaling its height.

Scale about 1 percent over 3 to 4 seconds, anchored at the feet. If readers notice it, it is too big.

See also: Idle Motion

#### Browser Autoplay Policy

A browser's own restriction on pages that make sound before the reader has interacted with them, with details that vary and change.

It is a safety net, not a design: silent animation is usually still allowed.

See also: Autoplay Fallback

Contrast with: Opt-In Playback Rule

#### Browser Caching

The browser's keeping of downloaded files for reuse instead of fetching them again, which saves time and data on later visits.

Change a file's name when its contents change, or readers may get the old one.

**Example:** A character and player used on every page are downloaded once; `player.v2.js` forces a fresh copy.

See also: Text Hashing

#### Browser Cookies

Small named pieces of text that a site asks the browser to keep, returned to the server with requests and readable by page scripts.

Here they hold only four playback settings, never names or history.

**Example:** Writing to `document.cookie` changes one of them and leaves the others alone.

See also: Session Cookies, Persistent Cookies

#### Browser Developer Tools

Panels built into a web browser that reveal what a page is actually doing, including its live elements, script errors, and downloaded files with their sizes.

**Example:** The Network panel can imitate a slow connection, which shows a developer what the back row of a classroom experiences.

See also: Network Bandwidth, File Size Budgets

#### Build Scripts

Programs that turn source files into finished files with one command, running the same steps in order and stopping on errors.

Never repair output by hand, because the next run erases the repair.

**Example:** Six manual commands per clip become 240 chances to forget one across 40 clips.

See also: Batch Manifests, Regenerate Changed Clips

#### Build Time and Run Time

The two stages of a project's life: when the author's computer prepares the files, and when a reader's browser later uses them.

Heavy work done in rehearsal never makes a reader wait or exposes a secret key.

**Example:** Generating a voice clip happens once beforehand; pressing Play only loads the saved sound and draws the mouth.

See also: Static Website Hosting, Build Scripts

#### Burned-In Captions

Text of the speech drawn into the video picture itself, also called open captions, visible to everyone and impossible to turn off.

Screen readers cannot read them, so upload a separate caption file too.

See also: Captions, Safe Layout Areas

#### Camera Lucida Tracing

A redrawing method that keeps the original always in view and compares it with the new drawing in several ways before declaring a match.

Its views are side by side, half-and-half blend, split, and the new drawing alone on a dark page.

**Example:** Two clapper edges fanning apart in the blend view reveal a rotation error, not an offset.

See also: Guided Hand Tracing

#### Captions

On-screen text of spoken words and meaningful sounds, shown in time with the audio, so that the message can be followed with the sound off.

They are on by default here and use correct spelling, never the respellings given to the voice.

See also: Clip Transcripts, Burned-In Captions

#### Catmull-Rom Splines

Smooth curves that pass through every point supplied to them, converted by code into cubic curves for use in SVG, which has no command for them.

**Example:** Given points clicked along the outline of a hand, this method draws a curve through all of them.

See also: Curve Fitting

Contrast with: Bezier Curves

#### Character Appeal

The quality that makes viewers want to watch a character, arising from a clear silhouette, simple design, readable face, and consistent personality.

It does not mean cute; a villain can have it.

**Example:** A mascot with three well-chosen movements can be more watchable than one with thirty random ones.

See also: Character Identity

#### Character Consistency

The sameness of proportions, colors, features, and line weight that keeps a mascot recognizably itself across every picture, despite changes of pose and expression.

Image generators have no memory of the character, so maintaining it is the author's job.

**Example:** Compare a new pose with the reference at the same board width, then shrink both to 90 pixels.

See also: Character Identity, Character Reference Sheets

#### Character Identity

The set of features that makes a character recognizable in every picture and line, spanning its look, its behavior, and its voice.

Some features are fixed and others flexible, and writing down which is which keeps a mascot stable.

**Example:** Slate's body is always a square indigo board, while the angle of the clapper stick may change.

See also: Character Consistency, Character Reference Sheets

#### Character Reference Sheets

Documents recording how a character looks, for people and AI tools alike, either as written rules or as pictures with notes.

A written one can be pasted straight into a prompt.

**Example:** "Hands: a thumb and three fingers" can be checked in a picture; "friendly vibe" cannot.

See also: Character Identity, Character Consistency

#### Character Rig

A drawing organized so its parts move independently and predictably, combining separate pieces, an attachment structure, pivots, and pose rules.

The drawing is how a mascot looks; this is how it can look.

**Example:** With one, a wave is just a few angle numbers instead of dozens of redrawn pictures.

See also: Part Hierarchy, Pivot Points, Reusable Mascot Rig

#### Character Tone of Voice

The consistent personality expressed in a character's words through word choice, sentence length, humor, and attitude toward the reader, long before any sound exists.

It is the cheapest part of identity to get right, because it needs no artwork.

**Example:** Where a stern owl warns of possible data loss, Slate says, "Save now. There is no take two for a file you never kept."

See also: Character Identity, Personalization Principle

#### Chatterbox Turbo Model

Resemble AI's open speech generator of 350 million parameters, under MIT, that speaks English text in the voice of a supplied sample.

It gives no word times and watermarks its output; the research project was retired in August 2026, though the code stays public.

**Example:** The first run downloads about 4 GB to the author's computer; readers download none of it.

See also: Voice Cloning, Audio Watermarks

Contrast with: Kokoro Speech Model

#### Classroom Headphone Use

Listening through personal earphones at school, which solves part of the shared-sound problem but never all of it, for other people nearby.

Some schools forbid them, some students cannot use them, and a page cannot reliably detect them.

See also: Classroom Noise Effects

#### Classroom Noise Effects

The disruption of listening, memory, and reading caused by sound in a learning space, falling especially hard on some groups of children.

A clip that helps one listener may interrupt everyone nearby, and speech is hard to ignore.

**Example:** One student pressing Play at normal volume in a class of 30 may distract the other 29.

See also: Classroom Headphone Use, Observing Classroom Distraction

#### Clear Outlines

Continuous lines of even thickness around each shape, in a color contrasting with the fills, that show where one part stops and the next begins.

They help people, tracing programs, and segmentation models alike.

See also: Limb Separation in Art, Animation-Ready Art

#### Clip Paths

Shapes used as cookie cutters, so that whatever they are applied to shows only inside their boundaries, with a hard edge and nothing visible beyond it.

They are never painted themselves.

**Example:** Clipping a pupil to the outline of the eye white lets it glance sideways without ending up parked on Slate's cheek.

See also: Eye Rig, Mouth Layers

Contrast with: SVG Masks

#### Clip Player

A reusable component that loads a clip, runs the clock, shows captions, and tells a character what moment to draw.

It does not know how to draw a mascot.

**Example:** On each frame it reads the audio position and sends that number to the character's frame.

See also: Playback Controls, Player and Rig Separation

#### Clip Timing Format

The agreed structure of the file holding a clip's caption lines, words, speech sounds, and times, so any tool can write it and one player perform it.

This book uses the `bounce-clip/1` format, which describes speech rather than animation.

**Example:** It records when the *M* happens and never says "mouth closed," so a beaver or robot can use it.

See also: JSON Data Format, Player and Rig Separation

#### Clip Transcripts

The full text of a clip, always available in the page, including actions that carry meaning, readable without playing anything.

It serves people who cannot hear, people who prefer reading, and search.

**Example:** A `<details>` element holds the spoken line and notes that Slate points at the shoulder.

See also: Captions, Text Completeness Rule

#### Coarticulation

The overlap of neighboring sounds, in which the mouth starts preparing the next one before finishing the current one, so the same sound can look different.

It explains why one shape per sound, switched abruptly, looks jumpy.

**Example:** Your lips are spread on the *s* of *see* but already round on the *s* of *sue*.

See also: Mouth Shape Blending

#### Coding Agents

AI assistants that read and edit files, run commands, and work through a task in steps, checking results as they go.

They do best with clear targets and checkable results; review their changes and limit their access.

**Example:** Name the file, the fault, the limits, and the frames to render, rather than saying "make Slate wave better."

See also: AI Assistants, Agent Skills

#### Cognitive Load

The share of limited working memory that a task is using at a given moment, arising from the idea's difficulty, its presentation, and the effort of understanding.

Clearing away unneeded effort leaves room for the learning itself.

**Example:** Putting each label directly on its diagram part spares the reader from scrolling back and forth while holding numbers in mind.

See also: Multimedia Learning Principles, Coherence Principle

#### Coherence Principle

The guideline that lessons improve when material not serving the goal is left out, even when that material is enjoyable.

**Example:** A clip explaining blinking does not need Slate to juggle.

See also: Seductive Details Effect, Cognitive Load

#### Color Quantization

Reducing an image to a small set of colors, typically by limiting their number or supplying an exact palette, so that each patch becomes one flat shade.

It removes the in-between shades that anti-aliasing creates along edges.

**Example:** Allowing five colors gives Slate clean shapes; allowing 32 leaves thin rings around every outline.

See also: Image Tracing, Speckle Removal

#### Command Line Basics

The skills of typing instructions into a text window, usually a program name followed by options and the files to work on, to make a computer carry them out.

Many voice, tracing, and video tools have no buttons at all.

**Example:** Running `ls -lh img` lists the pictures with readable sizes and shows which one has been eating too much.

See also: Python Script Basics, FFmpeg Audio Conversion

#### Commercial Vectorizers

Paid services and software features, such as Vectorizer.AI, Recraft, and Adobe Illustrator's Image Trace, that convert pixel pictures into vector art.

They often give smoother curves, but parts still arrive unnamed and unrigged.

See also: Image Tracing, AI Service Terms

#### Commercial Voice Services

Paid web-based speech providers, such as ElevenLabs, Azure AI Speech, and Amazon Polly, offering large voice catalogs, many languages, and expressive control.

Confirm the plan covers both textbook and promo use, and save every file.

See also: AI Service Terms, Viseme Speech Services

#### Complete Mascot Workflow

The twelve-step path from preparing poses through vectorizing, rigging, scripting, voicing, aligning, animating, publishing, and testing a talking character, followed once per character and repeated per clip.

Six steps happen once per character, and the rest are mostly automatic for each clip.

**Example:** The first clip may take a week and the tenth ten minutes, mostly spent choosing words.

See also: Build Scripts, Talking Mascot Capstone

#### Consonants

Speech sounds made by blocking or narrowing the airflow somewhere in the vocal tract, such as at the lips, teeth, tongue, or back of the mouth.

Where the narrowing happens decides whether a viewer can see it.

**Example:** *F* puts the upper teeth on the lower lip for all to see, while *k* hides at the back of the mouth.

See also: Bilabial Consonants

Contrast with: Vowels

#### Contact Sheets

Single images showing many video frames in a grid, so a whole film can be checked at a glance, sampled at regular intervals.

They reveal layout and spelling faults, but not timing.

See also: Video Publishing

#### Control Points

Positions that pull a curve toward themselves without necessarily lying on it, setting the direction and strength with which it leaves and arrives.

The line from an endpoint to its pulling point is called a handle.

**Example:** Two handles in one straight line make a smooth join; at an angle they make the sharp corner of a mouth.

See also: Bezier Curves, Corner Detection

#### Cookie Path and Lifetime

The two limits on a stored value: which folder of a site receives it and how long it lasts, which together answer where and when.

Setting the folder to the book's own keeps neighboring books separate.

**Example:** A path of `/biology/` covers every biology chapter but not physics next door.

See also: Browser Cookies, Deployment at Any Address

#### Copyleft Licenses

Software terms that permit use and change but require distributed derived versions to be offered under the same terms, with source.

The GPL is the common example; using such a tool to make a recording does not normally bind the recording.

See also: Open-Source Licenses

Contrast with: Permissive Licenses

#### Corner Detection

Deciding which bends along a traced edge are sharp on purpose, usually by comparing the turning angle with a threshold.

**Example:** If a traced clapper stick's corners look melted, this is the setting to check.

See also: Curve Fitting

#### CPU and GPU Processing

Computation on a general-purpose processor versus a highly parallel graphics processor, which runs neural networks faster without changing their quality.

Speed is often stated as a real-time factor, processing time divided by audio length.

See also: Local and Hosted Models

#### Creative Commons Licenses

Ready-made permissions for creative works, built from attribution, share-alike, noncommercial, and no-derivatives conditions, with creators keeping copyright, for the work.

No-derivatives blocks publishing a rigged version, and CC0 waives rights as far as law allows.

**Example:** A CC BY-NC-SA frog may be animated for a free textbook with credit, sharing the rig alike.

See also: Artist Attribution, Artwork and Code Licensing

#### CSS Keyframe Animation

Motion declared in an `@keyframes` rule, with the browser computing the values between the listed stages, without any per-frame script.

It suits small, fixed, repeating motion rather than long speech timelines.

See also: CSS Transitions, Web Animations API

#### CSS Styling

Rules, attached to elements through selectors, that control how a page looks, including size, color, position, rotation, and movement, as distinct from its content.

The `transform` and `transform-origin` properties are used constantly to pose characters.

**Example:** Adding the class `waving` to a figure can make CSS lean Slate's picture, with no angle written in JavaScript.

See also: HTML Page Structure, CSS Transitions

#### CSS Transitions

A style feature that animates a property smoothly from its old value to its new one whenever the value changes.

Handy for pose swaps, but there is no timeline to scrub.

**Example:** With `transition: transform 0.3s ease-out;`, setting a new rotation makes the arm glide there.

See also: CSS Keyframe Animation

#### Curve Fitting

Replacing a jagged pixel boundary with a few straight lines and smooth curves that stay within a chosen distance of it.

That distance, the tolerance, trades fidelity against economy.

**Example:** Too tight a setting copies every wobble; too loose a one sags a rounded corner into a lazy arc.

See also: Bezier Curves, Path Simplification

#### Deployment at Any Address

The ability of a book to work wherever it is copied, with no fixed web address in its code or stored settings.

The player finds its own folder while running.

**Example:** The same line works at a domain root, in a grade-nine subfolder, or on a school server without internet.

See also: Static Website Hosting, Cookie Path and Lifetime

#### Deterministic Rendering

Drawing so that a given time always produces exactly the same picture, on any computer and on any day, which lets a video be reproduced.

The page must read no real clock or unseeded randomness.

**Example:** Draw frame 372, then frame 10, then 372 again; a difference means something still remembers.

See also: Time-Based Drawing, Seeded Random Numbers

#### Difficult Pronunciations

Words that a speech model is likely to say wrongly, such as acronyms, names, technical terms, heteronyms, numbers, symbols, and code.

Fix the spoken text while keeping the caption spelled correctly.

See also: Pronunciation Control

#### Digital Accessibility

The quality of digital work that lets people with disabilities use it, including those affected by limited vision, hearing, mobility, motion, or complex language.

It is often a legal requirement for schools, with WCAG the common standard.

**Example:** A keyboard user can reach Play, start the voice, read captions, and mute it.

See also: Keyboard Access, Screen Reader Support

#### Diphthongs

Vowels that glide from one mouth position to another within a single syllable, so that the sound and shape change while it is being said.

Animate the start and end shapes rather than one compromise.

**Example:** The vowels of *my*, *now*, and *boy*; say *wow* slowly and watch your lips.

See also: Vowels

#### Document Object Model

The tree of objects that a browser builds in memory from a page's markup, which scripts can read and change without altering the original file.

Every arm and eyebrow of an inline SVG drawing joins this tree.

**Example:** Setting `caption.textContent` changes what the reader sees, and reloading the page puts the original words back.

See also: HTML Page Structure, Named SVG Layers

#### DOM Events

Messages that a browser sends when something happens, such as a click, a key press, or a sound finishing, to any function registered to listen for them.

Starting a voice only inside a click listener keeps a mascot quiet until asked.

See also: Document Object Model, Opt-In Playback Rule

#### Easing

Changing the speed of a movement over its duration instead of keeping it constant, typically by starting gently, ending gently, or both.

Animators call this slow in and slow out. It changes the journey, never the destination or arrival time.

See also: Easing Curves, Easing Functions

#### Easing Curves

Graphs that plot progress through time against progress through a movement, where steepness shows speed and flat stretches show stillness.

CSS can shape a custom one with `cubic-bezier(x1, y1, x2, y2)`.

**Example:** A line that rises above 1 and returns shows a part overshooting its target before settling.

See also: Easing, Bezier Curves

#### Easing Functions

Code that takes progress from 0 to 1 and returns a reshaped value, so movement can start gently, end gently, or overshoot.

The pattern is clamp, ease, then interpolate.

**Example:** At a quarter of the time, ease-out has already covered about 0.58 of the distance.

See also: Easing Curves, Linear Interpolation

#### Edge Color Cleanup

Removing the leftover color of an old background from the partly transparent pixels along a character's outline, restoring the true hue of the outline.

Without it, a pale fringe glows on dark pages.

See also: Background Removal

#### Edge Detection

Finding where one region of an image ends and another begins, by locating sharp differences between neighboring pixels, which gives the boundaries that shapes will follow.

On flat art it is easy; soft shadows and very thin lines make boundaries wander.

**Example:** Traced from an 800-pixel picture, a slanted clapper stick is clearly straight; from a tiny one it may zigzag.

See also: Curve Fitting, Image Upscaling

#### Effect Size

A standardized number expressing how large a difference is, so that results can be compared across studies, often the difference between group means divided by their spread.

By a common rule, 0.2 is small, 0.5 medium, and 0.8 large.

**Example:** Groups averaging 76 and 73 points, with a standard deviation of 15, differ by *d* = 0.2.

See also: Meta-Analysis, Sample Size Planning

#### Elapsed Time

How long an animation has been running, found by subtracting the starting timestamp from the current one, and used as the input for every movement.

Computing every pose from it keeps speed the same on all computers.

**Example:** The frame for 2.5 seconds can be drawn without first playing the 2.5 seconds before it.

See also: Frame Independence, Time-Based Drawing

#### Embedded Cookie Limits

Restrictions that often block or isolate stored settings when a book is shown in a frame from another site, such as a learning management system.

Keep choices for the current page and let the next one start quiet.

**Example:** Write a value, read it back, and if it is gone, say the choices last for this page only.

See also: Browser Cookies, Iframe Embedding

#### Embodiment Principle

The finding that an on-screen character helps more when it behaves in humanlike ways, such as gesturing, looking where it is talking about, and moving its mouth.

**Example:** Bailey's hand tracing the arrow from algae to snail, as the words are spoken, carries information a corner portrait cannot.

See also: Gestures

Contrast with: Image Principle

#### Emotional Expression

A feeling layered over speech by adjusting mouth corners, eyes, and brows without changing which mouth shape each sound requires.

Closed-lip shapes stay closed however happy the line.

**Example:** "The arm fell off" with a broad grin tells a different story from the same words with raised inner brows.

See also: Eyebrow Expression, Voice Emotion

#### Exaggeration

Pushing a movement or expression further than real life so that it reads clearly, particularly on small characters and screens.

**Example:** An eyebrow raised by one pixel says nothing, so raise it far enough to be seen and leave the rest alone.

See also: Character Appeal

#### Eye Rig

The set of parts that lets an eye look and close: the white, a pupil, an eyelid, and a shape that keeps the last two inside.

**Example:** Sliding the lid down 30 units covers the whole eye; 15 covers half of it.

See also: Clip Paths, Eyelid Shapes

#### Eyebrow Expression

Changing apparent feeling with small vertical shifts and rotations of the brows, which signal reactions such as surprise, concern, or doubt.

Both raised suggests surprise, inner ends raised concern, and one raised curiosity.

**Example:** For a warning, choose concern over annoyance, so the mascot never seems cross with the reader.

See also: Emotional Expression

#### Eyelid Shapes

The forms a lid takes, such as a flat edge, a lowered line, or an upward curve from below, each suggesting a different mood.

Draw them as matched paths so they can morph.

**Example:** A lid curved up from below makes a happy squint; a lowered one looks sleepy or skeptical.

See also: Eye Rig, Emotional Expression

#### FFmpeg Audio Conversion

Using a free command-line program to inspect, trim, filter, level, and re-encode sound files, producing new files in other formats.

Settings such as `-ac`, `-ar`, `-c:a`, and `-b:a` choose channels, rate, encoder, and data rate.

**Example:** One command turns a raw recording into a mono Opus file, leaving `raw.wav` untouched for take two.

See also: FFmpeg Video Encoding, Command Line Basics

#### FFmpeg Video Encoding

Using the free command-line program to turn numbered pictures into a compressed video and join sound to it, as a final file.

Make the silent video first, so music can change without rendering pictures again.

**Example:** A `-crf` value of 18 gives very good quality, and `yuv420p` suits ordinary players.

See also: Video Codecs, FFmpeg Audio Conversion

#### File Size Budgets

Limits on bytes set before building, one for a character downloaded once and one for each clip, checked whenever the files are produced.

This course uses under 200 KB compressed for the character and under 50 KB per clip of 10 seconds or less, and the build fails on excess.

**Example:** Ten seconds at 24 kbps is 30 KB of audio, which fits; at 48 kbps it does not.

See also: Audio Bit Rate, Build Scripts

#### Fills and Strokes

The paint inside a shape and the paint along its outline, set by attributes such as `fill`, `stroke`, and `stroke-width` or by CSS.

A stroke is centered on the edge, so half its width extends outward.

**Example:** A 4-unit outline makes a part 2 units bigger on each side, which explains a hand that seems a hair too large.

See also: CSS Styling

#### Flat Color Art Style

Artwork in which each area is filled with one solid color, with no shading, texture, or gradient, usually drawn from a small limited palette.

It is the easiest style to trace and animate, and a limited palette makes stray colors obvious.

**Example:** A flat shoe traces as one shape, while a shaded one splits into many bands whose highlight turns with the foot.

Contrast with: Gradients

#### Follow-Through

The continuation of loose or trailing parts for a moment after the main body stops, before they settle, showing that they have weight of their own.

**Example:** Slate's arm halts at the top of a wave while the hand carries on a few degrees and returns.

See also: Overlapping Action, Spring Motion

#### Forced Alignment

Finding when each word and sound occurs by stretching the known text's phonemes along a recording, keeping them in their given order.

It never doubts the script, so the text must match the audio exactly.

See also: PocketSphinx Aligner, Acoustic Models

Contrast with: Speech Recognition Timing

#### Forward Kinematics

Computing where the end of a chain of parts lands from the angles chosen at its joints, working outward from the first joint to the last.

For a mascot it is almost always enough.

**Example:** Set the shoulder to 0 degrees and the elbow to -90, and the hand's position follows.

See also: Joints

Contrast with: Inverse Kinematics

#### Frame Independence

The property that movement takes the same real time no matter how often frames are drawn, so fast and slow devices stay in step.

Adding a fixed step per frame breaks it.

**Example:** An arm raise coded as 3 degrees per frame takes 0.5 s at 60 frames a second but 1.0 s at 30.

See also: Elapsed Time, Frame Rate

#### Frame Rate

The number of still images displayed each second, measured in fps, which sets how finely time is sliced but not how fast anything moves.

**Example:** Film traditionally uses 24, common online video 30, and a typical screen refreshes about 60 times a second.

See also: Frames, Frame Independence

#### Frame-by-Frame Capture

Producing a video by stepping a clock forward one increment at a time and saving a picture at each step.

Computing each time from the frame number avoids accumulating error.

See also: Headless Browser, Deterministic Rendering

#### Frames

Single still images, each showing everything on screen during one short slice of time in an animation, including all parts that are not moving.

A drawing is a picture someone made; one drawing can fill several of these time slots.

**Example:** A blink lasting a fifth of a second has room for 12 of them at 60 per second, but only 2 at 10.

See also: Frame Rate, Keyframes

#### Free but Proprietary Software

Programs that cost nothing to use while their owner keeps the rights and sets, and may change, what users may do.

"No charge" answers a money question; "open source" answers a freedom question.

See also: GSAP Library

Contrast with: Open-Source Licenses

#### Full Vector Animation

Animating a character whose every part is a drawn shape, so that any part can move or change form, at any display size.

It is Level 3: small and scalable, at the price of producing clean, named, separated art.

See also: Character Rig, Vector Images

Contrast with: Pose Swap Animation

#### Gaze as Attention Cue

Using where a character looks to guide the reader toward something, since people tend to look where a face looks.

Glance just before the words that mention it, and only at something that is really there.

**Example:** Slate's pupils turn toward the diagram, then return as the explanation continues.

See also: Signaling Principle, Pointing Gestures

#### Gaze Direction

Where a character's eyes point, set by moving both pupils by the same small offset, while keeping them inside the whites of the eyes.

Eyes jump quickly, in about 0.05 to 0.1 seconds, and then rest.

See also: Gaze as Attention Cue

#### Gesture Collision Rules

Logic that settles what happens when two movements want the same arm at overlapping times, preventing one from cutting off another.

A simple version lets the first win and drops any that would start before the arm has finished and rested.

See also: Animation Priority

#### Gesture Frame Tracing

Building a pose by laying a chosen video frame under the rig and adjusting angles and hand shapes until they match.

Record angles, not a new drawing; the frame supplies the pose and the rig supplies clean art.

**Example:** A frame of both arms spread on "together" becomes a saved pose named `open-arms`.

See also: Mascot Reference Clip, Camera Lucida Tracing

#### Gesture Lead Time

How long before its word a movement must begin so that its meaningful moment lands on that word, measured from the start of the gesture.

It equals the stroke time, and a late gesture looks like an afterthought.

**Example:** With a 0.45-second stroke, a point for a word at 3,200 ms starts at 2,750 ms.

See also: Gestures, Mouth Lead Time

#### Gesture Library

A named set of performances, each with keyframes, a stroke time, and a hand shape, which a script can call by name.

A pose is a position; each of these passes through positions.

See also: Pose Library, Gesture Map

#### Gesture Map

A data list connecting script words to movement names, so an author can change the acting without editing code, kept separate from the player.

A clip may supply its own, and an empty list turns word-driven movement off.

See also: Gesture Trigger Words, Gesture Library

#### Gesture Restraint

Leaving most words without movement, so that each gesture used has a clear purpose, because motion draws the eye whether or not it helps.

Start with one per clip and delete any you cannot explain in one sentence.

See also: Coherence Principle, Limited Animation

#### Gesture Trigger Words

Words in a script that start a movement, chosen because their meaning can be shown, such as greetings or words that indicate a place or size.

**Example:** *Hello* suggests a wave and *here* a point, while *the* and *is* carry no picture at all.

See also: Gesture Map, Word Timestamps

#### Gestures

Deliberate movements that carry meaning along with words, such as a wave, a point, or a shrug, performed on purpose rather than as idle motion.

Each has preparation, a meaningful moment called the stroke, a hold, and a return.

See also: Gesture Library, Embodiment Principle

#### Git Version Control

A system that records the history of a folder as a series of saved commits, each noting what changed, when, by whom, and why.

It works best on text, so vector drawings and scripts show exactly which line changed.

**Example:** A difference view reveals that someone changed an elbow pivot from 188 to 88.

See also: Large Files Outside Git

#### Gradients

Smooth blends between colors used as fills, defined once inside `<defs>` and referred to by id, so that one area shades gradually from one hue into another.

They suit shaded art but complicate tracing; Slate's flat style declines them.

**Example:** A tracing program may split one soft blend on a shoe into dozens of separate bands.

Contrast with: Flat Color Art Style

#### Grapheme-to-Phoneme Conversion

Predicting a word's speech sounds from its spelling, by rules or a trained model, often shortened to G2P, for words that no list covers.

It fills gaps after your own override list and a dictionary, and can err on names and borrowed words.

See also: Pronunciation Dictionaries, Pronunciation Control

#### Graphemes

Written letters or letter groups that each stand for a sound in a particular word, belonging to the writing system rather than to speech itself.

They go to the reader's eyes, while sounds go to the mascot's mouth.

**Example:** *Through* has seven letters but only three of these units: *th*, *r*, and *ough*.

Contrast with: Phonemes

#### GSAP Library

A widely used JavaScript animation package that is free for commercial websites, shape morphing included, yet remains proprietary, under its maker's own terms.

Its license forbids some uses, such as building it into a competing no-code animation tool.

See also: Free but Proprietary Software, Animation Libraries

Contrast with: Anime.js Library

#### Guided Hand Tracing

Drawing each part yourself over a picture, using an automatic trace as a rough guide for measurements while replacing its structure.

Draw back to front, one named layer per part, extending each shape under its neighbor.

**Example:** A traced arm with dozens of points becomes a three-point stroked path from shoulder to wrist.

See also: Camera Lucida Tracing, Inkscape Editor

#### Hand Shapes

The few distinct drawings a hand switches between, such as relaxed, open palm, pointing, thumbs up, and flat "stop.", shown one at a time.

Fingers are hard to morph and easy to swap, especially while the arm is moving.

See also: Arm Movement, Gestures

#### Head Tilt

A small rotation of the head, often 3 to 8 degrees, suggesting interest, curiosity, or sympathy, without any movement of the limbs.

**Example:** Slate's head and body are one board, so the whole board tilts for a question and straightens for the answer.

See also: Stress Nods

#### Headless Browser

A real web browser running without a window, controlled by a program, that can save what it would have shown as images.

Playwright, a free library, drives one.

See also: Frame-by-Frame Capture, Automated Player Tests

#### Held Poses

Drawings left unchanged on screen long enough for the viewer to read what they mean, providing contrast with the transitions around them.

In keyframe data, this is simply two keys with the same values, and it costs no new art.

**Example:** Slate raises both hands in 0.25 seconds and keeps them there for 1.2 seconds, so the reader sees a warning rather than a flail.

See also: Keyframes, Limited Animation

#### Hidden Joint Overlap

Extra drawing that stays covered in the home position and keeps a connection closed when a part turns, preventing a visible gap.

Without it, rotation opens a wedge of background.

**Example:** A round end centered on the pivot, such as a stroked arm with `stroke-linecap="round"`, cannot open a gap.

See also: Joints

#### HTML Audio Element

The `<audio>` tag, which downloads and plays a sound file and gives JavaScript controls such as play, pause, position, and mute.

It has no `stop()` method: pause and reset the position instead.

**Example:** With `preload="none"`, nothing is fetched for a reader who never presses Play.

See also: Web Audio API, Lazy Loading

#### HTML Canvas

A rectangle of pixels that JavaScript paints with drawing commands and that remembers only the resulting colors, not the shapes.

To move something, the whole picture is cleared and painted again.

See also: SVG and Canvas Comparison

#### HTML Page Structure

The arrangement of nested elements that declares what a web page contains and how its parts belong together, independent of their appearance or behavior.

If a mascot page is a theater, this is the stage plan.

**Example:** A `<figure>` element keeps Slate's picture and caption together, so both move or hide as one unit.

See also: CSS Styling, Document Object Model

#### Human Review Points

Planned places where automated work stops until a person approves it, set where mistakes are costly or judgment is needed.

Put each one before the expensive step.

**Example:** Approving a script takes a minute; finding the wrong word after making the video takes an afternoon.

See also: Reviewing AI Output

#### Hybrid Animation

Keeping an original pixel picture of a character while covering painted features and drawing moving vector parts on top of it.

It is Level 2, and suits fur or shading that would trace badly.

**Example:** Patch over a painted mouth with the surrounding color, then draw SVG mouth shapes there.

See also: Hybrid Picture Plate, Mouth Overlay on Pictures

Contrast with: Full Vector Animation

#### Hybrid Picture Plate

An original pixel picture kept as a background, with painted features patched and vector parts drawn over it in matching coordinates.

It preserves fur and shading but cannot wave an arm painted into the picture.

**Example:** An `<svg>` holding an `<image>` with the same viewBox keeps overlays aligned at any size.

See also: Hybrid Animation, Mouth Overlay on Pictures

#### Idle Motion

Small, repeating movement of a character who is not doing anything in particular, such as breathing, blinking, or a slight shift of weight.

Here it belongs only inside a clip the reader has started.

**Example:** A breath that changes body height by 1 percent over a few seconds keeps a pause from looking like a stalled video.

See also: Breathing Motion, Blinking

#### Iframe Embedding

Showing one web page inside another, so a character lives in its own document, apart from the surrounding page's styles and identifiers.

The two pages must then communicate by messages.

**Example:** A theme rule that recolors every `svg` cannot reach Slate inside the frame.

See also: Iframe Sandboxing, Window Messaging

#### Iframe Sandboxing

Restricting what a framed page may do by removing nearly all its powers and granting back only those listed, using an attribute on the frame element.

Do not combine `allow-scripts` with `allow-same-origin` for your own pages.

**Example:** With `sandbox="allow-scripts"`, a mascot can run but cannot read the book's cookies.

See also: Iframe Embedding

#### Image Principle

The finding that merely putting a speaker's picture on screen does not by itself improve learning, and can add one more thing to look at.

**Example:** A still face beside a narrated food-web diagram is not automatically a help.

Contrast with: Embodiment Principle

#### Image Tracing

Converting a pixel picture into vector shapes by writing paths that paint roughly the same image, without knowing what the image depicts.

Also called vectorizing, its results arrive as unnamed patches that need cleanup.

See also: Color Quantization, Curve Fitting

#### Image Trimming

Cropping away empty border so that a file holds only the subject's bounding box and a small margin, discarding invisible padding.

It saves download and memory, though one faint stray speck can defeat it.

**Example:** Cutting a 1024 by 1024 file to 608 by 808 reduces its memory from about 4.2 MB to 2.0 MB.

See also: Pose Registration

#### Image Upscaling

Enlarging a pixel picture, by smooth resampling or an AI model, to give its edges more pixels, usually before tracing.

It cannot recover missing detail, and AI upscalers may invent some.

See also: Image Tracing, Edge Detection

#### Image-to-Image Generation

Producing a new picture from a supplied reference picture plus instructions saying what to keep and what to change, as when asking for the same character in a new pose.

Always attach the original approved art, not the previous result, so errors do not pile up.

**Example:** "Match the attached reference exactly. Change only the pose and expression."

See also: Character Consistency

Contrast with: Text-to-Image Generation

#### Image-to-Video Generation

Making a short video that starts from a supplied picture and follows a written prompt, sometimes including speech, using a trained model.

Details drift between frames and each second may cost money, so the result is study material.

**Example:** Models such as Seedance and Veo can show how your character might talk or wave.

See also: Mascot Reference Clip, Seedance Voice Creation

#### In-Betweens

The frames that fill the gaps between the important recorded positions of a movement, drawn by an assistant in a studio or computed by software.

Computing them requires two values of the same kind.

**Example:** Halfway in time between an arm at 0 degrees and at 125, a straight-line version puts it at 62.5.

See also: Linear Interpolation

Contrast with: Keyframes

#### Inkscape Editor

A free, open-source (GPL) visual editor for SVG files, in which points can be dragged, layers named, and paths simplified.

A layer name shown in the editor is not automatically the `id` a script looks for.

**Example:** Press N for the node tool and check whether a smooth stretch is crowded with spare points.

See also: Guided Hand Tracing

#### Inpainting

Asking a model to fill a chosen region of a picture so that it matches the surroundings, leaving the rest of the image as it was.

It repairs what was hidden behind a part that will move.

**Example:** After cutting out an arm that crossed the frame, fill the hole so the indigo frame is whole when the arm swings away.

See also: Hidden Joint Overlap, Segmentation Masks

#### Intelligent Textbooks

Digital books that respond to their readers, ranging in five levels from static pages through interactive, adaptive, and chatbot-equipped designs to autonomous ones.

Higher levels cost more and often require keeping reader records.

**Example:** A book with search, quizzes, and simulations that a reader can change is at Level 2, interactive.

See also: MicroSims, Textbook Mascots

#### International Phonetic Alphabet

A set of symbols, known as IPA, in which each stands for one speech sound across all languages, often used by dictionaries.

It is precise but awkward to type.

See also: ARPAbet Labels, Phonemes

#### Inverse Kinematics

Working backward from a desired position of the end of a chain to the joint angles that would reach it.

There may be two solutions or none, so hand-set angles are often simpler.

**Example:** Pointing at a particular diagram label could use this to choose shoulder and elbow angles.

Contrast with: Forward Kinematics

#### JavaScript Programming

Writing instructions that the browser carries out while a page is open, such as responding to the reader, changing elements, and controlling timing and media.

A useful habit for characters is to describe the current state and let one function draw it.

**Example:** A function named `showPose` updates the picture, its description, and the caption together, so they never disagree.

See also: Document Object Model, DOM Events

#### JavaScript Promises

Objects that stand for results that are not ready yet and that eventually either resolve with success or reject with failure.

**Example:** Calling `play()` on an audio element returns one, which rejects with `NotAllowedError` when the browser blocks sound.

See also: Browser Autoplay Policy, Autoplay Fallback

#### Jaw Movement

Lowering of the bottom of the face, or of a muzzle or beak, as the mouth opens, mainly following how open each sound is.

Keep it small and let it follow vowels, hardly moving for *S* or *T*.

See also: Mouths for Unusual Faces

#### Joints

Places where two parts of a character connect and can turn relative to each other, including how their shapes meet and how far they bend.

Giving each a range stops a script from folding an arm through the face.

See also: Pivot Points, Hidden Joint Overlap

#### JSON Data Format

A text format for storing data as named values and lists, containing facts but no instructions, that many programming languages can read and write.

It is how one tool hands work to the next, such as a clip's words and times.

**Example:** Changing Slate's line means editing one file of data; the player code stays exactly as it was.

See also: Clip Timing Format, Rig Data Format

#### Keyboard Access

The ability to operate everything with Tab, Shift+Tab, Enter, Space, and arrow keys, with a visible focus outline and no traps.

**Example:** Unplug the mouse and try to leave the mascot's frame as easily as you entered it.

See also: Digital Accessibility, Playback Controls

#### Keyframes

Frames that record the important positions of a movement, each pairing a time with the character's values at that moment.

Find them where the movement changes its mind.

See also: Animation Timeline

Contrast with: In-Betweens

#### Kokoro Speech Model

A small open speech generator of about 82 million parameters, under Apache-2.0, with many preset voices and its own word timing.

It runs without a GPU and cannot clone a voice.

See also: Preset Voices, Model-Reported Times

Contrast with: Chatterbox Turbo Model

#### Large Files Outside Git

Keeping videos, raw recordings, and voice caches out of version history, listed in `.gitignore` and backed up elsewhere, so that the project stays quick to download.

History keeps every version, and deleting a file later does not shrink it.

See also: Git Version Control, Video Publishing

#### Layer Order

The sequence in which shapes are painted, which in SVG follows the order elements are written, so later ones cover earlier ones.

**Example:** Move a pupil above its eye white in the file and the pupil vanishes under the paint, although its coordinates never changed.

See also: Rig Draw Order

#### Lazy Loading

Delaying a download until it is likely to be needed, so that readers who never reach or use something do not pay for transferring it.

Use `loading="lazy"` on frames and `preload="none"` on audio.

**Example:** A page with three clips can cost only three small pictures until a reader asks for more.

See also: HTML Audio Element

#### Learning Experiments

Studies comparing groups of learners who differ in one planned way, to find what caused a difference in learning, by holding everything else as equal as possible.

They need random assignment, otherwise equal conditions, and a plan written first.

**Example:** If students choose their own version, the keen ones may pick animation, and you measure keenness.

See also: Three-Group Comparison, Sample Size Planning

#### Learning Goals

Statements of what a reader should be able to do after a lesson that they could not do before, naming an action, its content, and a standard.

"Does animation help?" has no answer until you say help with what.

**Example:** "Place the pivot so that Slate's arm waves from the shoulder, on the first try" is testable; "Learn about pivots" is not.

See also: When to Animate Decision, Retention and Transfer

#### Lightweight Animation

Movement drawn on the reader's own device from a few small, reusable parts, such as a drawing, a voice recording, a list of times, and a player script.

The drawing and player download once, so each new line costs little.

See also: Video Delivery Costs, Clip Player

#### Limb Separation in Art

Drawing arms, legs, and other movable parts with visible space between them and the body, so that each one can later be cut out cleanly.

A hand resting on a hip shares pixels with it, leaving nothing behind when the hand moves.

See also: Body Part Separation, Animation-Ready Art

#### Limited Animation

A style that gets the most from the fewest drawings by holding poses, reusing parts, moving only what must move, and letting the voice carry the performance.

It means small files, less distraction, and less labor.

**Example:** In a warning clip the arms rise once, and afterward only the mouth and eyelids change.

See also: Held Poses, Coherence Principle

#### Linear Interpolation

Finding a value a given fraction of the way from a start value to an end value along a straight line, often called lerp.

It moves angles, positions, colors, opacities, and path numbers.

**Example:** A quarter of the way from 0 to -110 degrees is -27.5.

See also: Easing Functions, In-Betweens

#### Lip Closure Rule

The requirement that lips be completely shut for every *M*, *B*, and *P*, for at least one displayed frame, however brief the sound.

Nothing may override it, because these are the landmarks viewers check.

**Example:** "Big bubbles move very fast" must show four separate closures.

See also: Bilabial Consonants, Minimum Shape Duration

#### Lip Sync

Matching a character's mouth movements to the sounds of its speech, short for lip synchronization, so the two seem to be one act.

When it works nobody notices; when it fails nobody notices anything else.

**Example:** A mouth that only flaps with loudness hangs open on *M*, so "Big bubbles move" looks like "ig ubbles oove."

See also: Visemes, Mouth Timeline

#### Lip Sync Diagnosis

Finding which link in the speech-to-mouth chain is broken by studying the pattern of the error, comparing early and late words.

A steady offset and a growing drift point to different culprits.

**Example:** Starting well and ending 0.9 seconds late in 10 seconds suggests a 48 kHz file timed as 44.1.

See also: Lip Sync Review, Audio Clock Synchronization

#### Lip Sync Review

A short, repeatable check that mouth and voice agree, watched at full speed, muted, and frame by frame, performed the same way each time.

Write down the time of each fault, since "mouth weird" helps nobody on Monday.

**Example:** Step through every *M*, *B*, and *P* and ask a fresh viewer what looked odd.

See also: Lip Sync Diagnosis, Lip Closure Rule

#### Local and Hosted Models

The choice between running a model on your own computer and sending text to a company's servers, usually with a secret API key.

Cost, privacy, variety, and whether the voice will still exist next year all differ.

**Example:** Sixty lines for a long-lived book favor your own laptop; one urgent trailer may justify a paid service.

See also: CPU and GPU Processing, AI Service Terms

#### Lossy Audio Compression

Shrinking sound files by permanently discarding detail listeners are unlikely to hear, such as quiet sounds hidden behind louder ones.

Pushed too far, it sounds swirly and smears consonants.

See also: Audio Bit Rate, Opus Audio Format

Contrast with: Uncompressed Audio

#### Loudness

How strong a sound seems to a listener, which depends on average energy over time and ear sensitivity more than on the highest instant.

Matching it across clips keeps headphone users from surprises.

See also: Loudness Units

Contrast with: Audio Peaks and Clipping

#### Loudness Units

The LUFS scale for measuring perceived sound level relative to the digital maximum, where a difference of one unit equals one decibel.

Clips in this book target -16 LUFS with peaks no higher than -1.5 dBFS.

See also: Loudness, Online Loudness Targets

#### Mascot Clip Scripts

Very short pieces of speech, each with one job, often shaped as a hook, a point, and a handoff back to the page.

In a textbook they last only a few seconds and add something the paragraph does not.

**Example:** "Is your arm spinning like a propeller? Move the pivot to the shoulder. Try it in the diagram."

See also: Writing for the Ear, Thirty-Second Script

#### Mascot Learning Study

A planned classroom or multi-school investigation of whether an animated character improves learning, stating question, groups, measures, sample, protections, and decision in advance.

Publish the answer even if it is "no difference."

**Example:** Keep animation only where it beats voice alone, or where it shows movement a picture cannot.

See also: Three-Group Comparison, Sample Size Planning

#### Mascot Message Protocol

The small agreed set of messages, and their meanings, exchanged between a textbook page and its framed character, including a version number.

The character announces `ready` first, so nothing is sent to a frame still loading.

See also: Window Messaging, Player and Rig Separation

#### Mascot Personality in Motion

The habits that make one character move differently from another, even with the same rig and line, visible in timing, size, and favorite gestures.

Such habits can be stored as numbers, such as mouth openness, gesture speed, and blink range.

**Example:** Slate gestures precisely and snaps the clapper on the last word; a tortoise mascot nods slowly afterward.

See also: Character Identity

#### Mascot Placement Rules

A book's written agreement about where its mascot may appear and why, so that every appearance signals something and none merely decorates.

This book's version opens each chapter with one welcome and limits each box to a few sentences.

See also: Textbook Mascots, When to Animate Decision

#### Mascot Reference Clip

A short video of the master drawing speaking, made once per character as study material for its voice, mouth shapes, and gestures.

The finished mascot contains no video, and this step is optional.

See also: Image-to-Video Generation, Reference Clip Prompt

#### Mascot Source Package

One folder holding everything needed to use, repair, or rebuild a character, including artwork, rig, voice sample, prompts, and credits.

The test: a stranger can make a new clip without asking you anything.

See also: Reusable Mascot Rig, Artist Attribution

#### Mascot-Narrated Promo

A short publicity video in which the book's own character presents it, keeping the same voice, colors, and personality readers will meet inside.

The character should present the book, not upstage it.

**Example:** If viewers remember a charming beaver but not the subject, the video advertised a beaver.

See also: Promotional Videos

#### Master Drawing

The one approved picture from which an animated character is built and against which every part, pivot, and gesture is measured.

Choose a calm, fully visible pose and freeze it; changing it means tracing again.

**Example:** Slate's neutral stand beats a lively wave, because a raised arm would have to be brought down first.

See also: Rest Pose, Reference Voice Sample

#### Matching Path Points

Drawing two outlines so they correspond, with the same commands in the same number and order, the same direction, and the same starting place.

Copy a shape and drag its points; never trace the second one afresh.

**Example:** A nine-command traced open mouth has no partner for its points in a four-command closed one.

See also: Path Morphing, Path Winding Direction

#### Meta-Analysis

A method that combines the results of many studies on one question into a single overall estimate, weighting the more precise studies more heavily.

It is only as good as its studies, and an average can hide wide variety.

**Example:** A 2021 review of this kind found that on-screen agents gave a small average benefit, *g* = 0.20.

See also: Effect Size

#### MicroSims

Small interactive web simulations, each teaching a single idea, in which a reader changes something and watches the result, usually inside a web page.

They usually sit in an `iframe`, so one can be reused in several books.

**Example:** A pivot simulation lets the reader drag the pivot and watch an arm swing; it does not also lecture on color theory.

See also: Intelligent Textbooks, Iframe Embedding

#### Minimum Shape Duration

The shortest time a mouth drawing may stay on screen before it merely flickers, so that viewers cannot read it.

This book uses 70 ms; lip shapes outrank vowels, and vowels outrank teeth.

**Example:** In *pivot*, the teeth-on-lip shape for *V* takes the space of the brief vowel before it.

See also: Lip Closure Rule, Frame Rate

#### Modality Principle

The finding that words accompanying a picture often teach better when spoken than when printed, because eyes can stay on the picture while ears listen.

The advantage fades with long, technical, or second-language wording.

**Example:** While Slate's arm swings, a voice says "the shoulder stays put," and the reader's eyes never leave the shoulder.

See also: Redundancy Principle, Voice-Only Narration

#### Model-Reported Times

Timing supplied by the speech generator itself, taken from the durations it planned for each sound, rather than measured from the finished audio.

Free and matched to the script, they describe the plan, so check them against the waveform.

**Example:** This book's promo tools add 48 ms to Kokoro's reported times because the sound arrives that much later.

See also: Kokoro Speech Model, Alignment Accuracy

Contrast with: Forced Alignment

#### Montreal Forced Aligner

A heavier free research tool, called MFA, that aligns batches of recordings with their text using ready-made models for many languages.

It writes TextGrid files and suits large batches or demanding accuracy.

**Example:** Give it a folder of recordings and matching text, plus a dictionary and an acoustic model.

See also: Forced Alignment

Contrast with: PocketSphinx Aligner

#### Motion Arcs

The curved paths that moving body parts follow because limbs and heads turn around joints, rather than sliding in straight lines from place to place.

Animating the joint angle, rather than the hand's position, produces them for free.

**Example:** A hand slid straight from hip to shoulder makes the arm appear to shrink and grow along the way.

See also: Pivot Points, Arm Movement

#### Motion Blending

Mixing two movements over a short crossfade so that one can give way to the other without a jump, by interpolating between their two results.

Both keep running during the handover, often 0.15 to 0.3 seconds.

**Example:** Midway between a wave at -95 degrees and a thinking pose at -60, the arm sits at -77.5.

See also: Weighted Blending, Animation Priority

#### Mouth Frame Selection

Choosing which video frame to trace for each mouth drawing, by comparing every moment the character makes that sound, then picking the clearest.

A person decides, because the middle of the sound is not always clearest.

See also: Video Frame Extraction, Camera Lucida Tracing

#### Mouth Layers

Separate drawings stacked within one mouth, from back to front: dark interior, tongue, teeth, and lip outline, so that each can move independently.

Clipping the inner ones to the lip shape hides them automatically when the lips meet.

**Example:** Without the clip, a white bar of teeth floats across a closed mouth, as if Slate were eating a piano.

See also: Clip Paths, Tongue and Teeth Layers

#### Mouth Lead Time

How far the mouth's movement runs ahead of the corresponding sound, mimicking how lips prepare before a sound is heard.

Example characters lead by 45 to 80 ms, with 60 a good default; shift the mouth, never the audio.

See also: Gesture Lead Time, Lip Sync

#### Mouth Overlay on Pictures

Covering a painted character's mouth with a matching patch and drawing a moving one in the same position and angle.

It is the Level 2 approach to speech.

**Example:** A script for Volt the Robot finds the dark smile on a pale face, measures its tilt, and fills it in.

See also: Hybrid Animation, Hybrid Picture Plate

#### Mouth Shape Blending

Moving smoothly between two mouth drawings during a short window before the next is due, instead of switching abruptly, mixing only two at any moment.

Never average three or more, which yields a soft oval meaning nothing.

See also: Coarticulation, Path Morphing

#### Mouth Shapes

Actual drawings of the mouth positions, made in a particular character's style, one for each visual position the character needs.

Draw one and edit it into the others so they can blend.

**Example:** A viseme is the idea "lips closed"; Slate's navy curve pressed flat is the drawing.

See also: Matching Path Points

Contrast with: Visemes

#### Mouth Timeline

The finished list of mouth drawings and the times by which each must arrive, computed once and then only read by the player.

Automation drafts it, and a person finishes it.

**Example:** Twenty phonemes in one line become 14 entries plus a relaxed mouth at each end.

See also: Phoneme Timestamps, Animation Timeline

#### Mouths for Unusual Faces

Mouth designs for beaks, muzzles, robot screens, or buck teeth that keep the visual landmarks while changing the anatomy, where human lips do not exist or do not fit.

Ask what a viewer of this face would accept for each sound, and draw closures first.

**Example:** A beaver's front teeth always show, so *F* is made by lifting the lower lip to meet them.

See also: Nine-Shape Mouth Chart, Jaw Movement

#### MP3 and AAC Formats

Two widely supported lossy sound formats, the older playing almost everywhere and the newer usually sounding better at the same data rate, especially inside video.

Both need more bits than Opus for clean speech.

**Example:** Offer an MP3 fallback after an Opus `<source>`, and the browser picks the first it can play.

Contrast with: Opus Audio Format

#### Multi-Mascot Clip Library

A collection in which one player, one build, and one manifest serve a whole cast, each entry naming its character.

Shared part and mouth names let any character perform any clip.

See also: Player and Rig Separation, Batch Manifests

#### Multimedia Learning Principles

Research-based design guidelines for lessons that combine words and pictures, resting on the idea that each channel of the mind has limited room.

They are strong first guesses rather than laws, mostly tested in short lessons.

**Example:** Checking a mascot clip against them might remove a jingle, shorten the speech, and add a pointing gesture.

See also: Cognitive Load, Modality Principle

#### Multiple Voice Takes

Several generated versions of one line, made so the best can be chosen, since results from the same text can differ.

Save the winner and build every later step from that exact file.

**Example:** Reject a take that cuts *propeller* short; keep the warm one that stresses *shoulder*. For a clapperboard, this is the whole profession.

See also: Human Review Points

#### Music Ducking

Automatically lowering accompaniment while someone speaks and raising it again in the gaps, using a compressor driven by the voice.

Start with about 15 ms attack and 400 ms release.

**Example:** Too short a release makes the music jump up between words and seem to pant.

See also: Background Music

#### Mute and Replay Measures

Counts of what readers do with playback controls, such as plays, stops, mutes, replays, and completions, gathered to suggest questions.

They are clues rather than verdicts, and unneeded counts should not be collected.

See also: Think-Aloud Testing, Student Data Privacy

#### Named SVG Layers

Groups given meaningful `id` values, one for each part of a character, forming the contract between the artwork and the code that moves it.

If a script asks for `mouth` and the artist saved `path4821`, nothing moves.

**Example:** Groups named `board`, `clapper`, `eyes`, `mouth`, `arm-left`, and `arm-right` let code find each part.

See also: SVG Groups, Rig Naming Conventions

#### Network Bandwidth

The amount of data a connection can carry each second, usually measured in megabits per second and shared by everyone using it.

Divide by eight to convert megabits into megabytes.

**Example:** Thirty students sharing 10 Mbps would wait about 240 seconds for a 10 MB video each.

See also: Lightweight Animation, Audio Bit Rate

#### Neural Speech Models

Speech generators built from neural networks trained on many hours of recorded talking, which produce audio from learned patterns rather than stitched fragments.

They are fluent even when wrong, so listen to every clip.

See also: Text-to-Speech, Acoustic Models

#### Nine-Shape Mouth Chart

A standard set of mouth drawings used by many two-dimensional animators, labeled A through H plus X for silence, when the speaker pauses.

A to F are the basics, developed at Hanna-Barbera according to Rhubarb's documentation; G, H, and X are extras.

**Example:** A is closed for M, B, and P; G shows teeth on lip for F and V. The letter A has nothing to do with shape A.

See also: Mouth Shapes, Rhubarb Lip Sync Tool

#### Novelty Effect

A temporary boost in interest or effort that occurs because something is new and that fades as it becomes familiar.

A short study may measure the excitement and call it learning.

**Example:** A two-second "Let's go" survives being heard at the start of all 20 chapters; a fifteen-second song does not.

See also: Learning Experiments

#### Observing Classroom Distraction

Watching students near a clip user, who are not using it themselves, and recording whether they stay on task, at regular intervals.

It reveals a cost that the user's own test score cannot.

**Example:** Bystanders on task in 88% of checks during quiet but 70% during loud playback show the price.

See also: Classroom Noise Effects

#### Online Loudness Targets

The perceived sound levels that video sites adjust uploads toward, commonly -14 LUFS with peaks no higher than about -1.5 dBTP.

Anything louder is often turned down, so shouting gains nothing.

**Example:** A promo is mixed first and set to the level last, louder than clips meant for a quiet room.

See also: Loudness Units

#### Open-Source Licenses

Legal terms that let anyone use, study, change, and share software, under stated conditions, which differ from one license family to another.

Permissive, copyleft, and weak copyleft families differ in those conditions.

**Example:** MIT, Apache-2.0, and the GPL are all examples, with different duties when you distribute.

See also: Permissive Licenses, Copyleft Licenses

Contrast with: Free but Proprietary Software

#### Opening Hook

The first two or three seconds of a video, designed to persuade the viewer to stay, rather than scrolling past.

Start with something happening, keep it true to the book, and make it work silently.

**Example:** "What if your textbook could wave back?" beats "Hi, welcome to our channel," which is a thumb exercise.

See also: Promotional Videos

#### Opt-In Playback Rule

The requirement that no clip plays and no sound starts unless the reader clicks a control that plays it or has enabled auto-play in the preferences.

Opening, scrolling, hovering, and moving focus do not count, and doubt means quiet.

**Example:** Thirty students open a page, and thirty clapperboards politely say nothing.

See also: Quiet Default Settings, Browser Autoplay Policy

#### Opus Audio Format

A modern, royalty-free lossy format and internet standard that keeps speech clear at very low data rates, designed for both speech and music.

About 24 kbps mono is a good start; test containers on older Apple devices.

See also: Lossy Audio Compression

Contrast with: MP3 and AAC Formats

#### Original Voice Design

Creating a new voice from a description, so that no real person is copied, instead of imitating an existing speaker's recording.

Save the description, settings, and date to show how it was made.

**Example:** An image-to-video model can invent a voice to suit a drawing of a clapperboard.

See also: Voice Description, Seedance Voice Creation

Contrast with: Voice Cloning

#### Overlapping Action

Movement in which different parts start, travel, and finish on different schedules instead of all together, which keeps a figure from looking like one rigid cutout.

**Example:** Eyes turn first, then the board tilts, then the arm and hand follow, each 50 to 100 milliseconds apart.

See also: Follow-Through

#### Parent-Child Transforms

The combining of movements down a tree of parts, where each child's own movement is applied within whatever its parent and grandparent do.

Rotations along a chain in the plane simply add.

**Example:** A body tilt of 5 degrees plus an arm turn of -100 and a hand turn of 20 puts the hand at -75 on screen.

See also: Part Hierarchy, SVG Transforms

#### Part Hierarchy

A tree recording which pieces of a character carry which, so that moving one moves everything attached below it, usually expressed as nested groups.

**Example:** Put eyes, arms, and clapper inside one `body` group, or a leaning board will leave the eyes hovering in space.

See also: Parent-Child Transforms, SVG Groups

#### Path Commands

The single letters inside path data, each followed by its numbers, that tell the drawing pen to move, draw lines or curves, follow arcs, or close a shape.

Capital letters use absolute positions; lowercase letters measure from the current point.

**Example:** `M` moves, `L` draws a line, `Q` and `C` draw curves, and `Z` closes the loop.

See also: SVG Paths, Bezier Curves

#### Path Morphing

Changing one outline gradually into another by blending the corresponding numbers in two compatible sets of drawing instructions, keeping the command letters unchanged.

Libraries such as Flubber can estimate a correspondence when shapes do not match.

**Example:** Halfway between a closed and an open mouth, a lower control value of 143 and 168 becomes 155.5.

See also: Matching Path Points, Mouth Shape Blending

Contrast with: Transform Animation

#### Path Point Count

The number of points or segments that define an outline, which affects file size, ease of editing, and the browser's work on every frame.

It matters most for shapes that move or morph.

**Example:** A traced mouth with 57 segments stores about 342 numbers; a redrawn one with 6 stores 36.

See also: Path Simplification

#### Path Simplification

Removing points from an existing outline while keeping its shape within a tolerance of the original, giving fewer points and a smaller file.

Do not apply it separately to shapes that must later match point for point.

**Example:** A 57-segment mouth can shrink in small steps until the next step turns the smile into a potato; stop one before.

See also: Path Point Count, Curve Fitting

#### Path Winding Direction

Whether the points of an outline travel clockwise or counterclockwise, which can decide what counts as inside and how one shape blends into another.

Under the `nonzero` fill rule, an inner loop makes a hole only if it runs opposite to the outer one.

**Example:** Two mouth shapes drawn in opposite directions turn inside out into a bow tie halfway through a morph.

See also: Matching Path Points

#### Pedagogical Agents

On-screen characters that help people learn by acting, or seeming to act, for the learner, ranging from still cartoon guides to talking virtual teachers.

Research finds a small average benefit, with little sign that voice or motion changes it.

See also: Textbook Mascots, Embodiment Principle

#### Permissive Licenses

Software terms that allow use, change, and sale with very few conditions, mainly keeping the copyright and license notice, even inside closed products.

MIT, BSD, and Apache-2.0 are the best known.

**Example:** Check the published file, since minifying tools may strip the required notice.

See also: Open-Source Licenses

Contrast with: Copyleft Licenses

#### Persistence of Motion

The experience of seeing one continuous movement when shown a quick series of still pictures, produced by the brain connecting successive positions.

The pictures must arrive quickly and each change must be small. Researchers study it as apparent motion.

**Example:** A hand that jumps 100 pixels per picture looks like a row of hands; at 20 pixels it appears to travel.

See also: Frame Rate, Spacing

#### Persistent Cookies

Stored browser values given a lifetime, so that they survive closing the browser, remaining until the stated period runs out.

Use them only when the reader asks to be remembered; some browsers shorten their life.

See also: Cookie Path and Lifetime

Contrast with: Session Cookies

#### Personalization Principle

The finding that conversational wording, often in the first and second person, tends to support learning better than formal wording.

It needs no artwork, only a rewrite.

See also: Character Tone of Voice, Writing for the Ear

#### Phoneme Timestamps

The start and end of each individual speech sound within a recording, usually expressed in milliseconds from the start of the file.

Mouths need this finer detail, and real data has small gaps that code must accept.

See also: Word Timestamps, Mouth Timeline

#### Phoneme-to-Viseme Mapping

The many-to-one table saying which visual mouth category to use for each speech sound, so that several sounds can share one shape.

In code it is a small object, with unlisted consonants falling back to shape B.

See also: Visemes, Nine-Shape Mouth Chart

#### Phonemes

The smallest units of sound that can change one word into another in a language, conventionally written between slashes, as in /b/.

General American English has about 40, and speech tools use them as the unit of timing.

See also: Visemes, ARPAbet Labels

Contrast with: Graphemes

#### Piper Speech Engine

A very light local speech generator under GPL-3.0 that runs quickly even on small computers, with separately licensed voices, running offline.

It sounds plainer than Kokoro but suits old hardware and placeholder audio.

See also: Kokoro Speech Model, Copyleft Licenses

#### Pivot Points

The positions that moving pieces turn around, placed where real joints or hinges would be, each recorded as a pair of drawing coordinates.

Store them as data rather than burying them in code.

**Example:** Turn Slate's clapper about its hinge bolt; turn it about the middle and one end digs into the forehead.

See also: Transform Origin, Joints

#### Playback Controls

Buttons that let a reader start, pause, stop, and silence a clip and show or hide its words, keeping the choice in their hands.

Use real `<button>` elements and keep them visible while a clip plays.

See also: Opt-In Playback Rule, Keyboard Access

#### Player and Rig Separation

A design in which playback code knows about sound and time, the character knows about drawing, and only messages connect them.

One player then serves every mascot.

**Example:** Change the frame's address from Slate to Bailey and press Play; if the player mentions "clapper," the design has leaked.

See also: Clip Player, Reusable Mascot Rig

#### PocketSphinx Aligner

A small, free, offline speech tool whose `align` command finds word and phoneme times from audio and its text, without a network.

It expects mono 16-bit audio, usually at 16 kHz, and lowercase text without punctuation.

See also: Forced Alignment

Contrast with: Montreal Forced Aligner

#### Pointing Gestures

Arm or hand movements that direct the reader's eye to a particular visible place on the page or in a diagram.

Lead with the eyes, then the arm, then the word, and remember that phone layouts move things.

See also: Gaze as Attention Cue, Signaling Principle

#### Portrait and Landscape Formats

The two common video shapes: taller than wide, usually 1080 by 1920 pixels, and wider than tall, usually 1920 by 1080.

Arrange each scene twice; cropping one from the other keeps only about a third.

See also: Safe Layout Areas

#### Pose Deltas

The differences between a particular pose and the home position, recording only what changed, with every unlisted property staying where it was.

They are short, readable, and easy to blend.

**Example:** A raised arm and open clapper are listed; the legs, absent from the list, stay put.

See also: Rest Pose, Pose Library

#### Pose Library

A named collection of stored positions, each measured from the same home position, that a script can request without knowing any angles.

**Example:** Asking for `"thinking"` raises the right hand to the chin and lifts the pupils.

See also: Pose Deltas, Gesture Library

#### Pose Registration

Placing a set of pictures in a shared frame, at matching scale and anchor point, so the subject does not jump or resize when one replaces another.

The usual anchor is the ground point between the feet.

See also: Image Trimming, Pose Swap Animation

#### Pose Swap Animation

Replacing one whole picture of a character with another at chosen times, with no computed movement between them, usually using an existing set of stills.

A short fade, bob, or tilt softens each change. It is Level 1 of the three levels.

**Example:** A button that switches Slate between the neutral and welcome pictures is the smallest possible version.

See also: Seven Standard Poses

Contrast with: Full Vector Animation

#### Pose-to-Pose Animation

A planning method that draws the important positions first, checks them, and then fills in the movement between them, as opposed to drawing straight ahead.

It is predictable and lets each pose be timed to a spoken word, which suits mascots.

**Example:** For "Watch my lips!", plan rest, point at mouth, and rest before computing anything between.

See also: Keyframes, In-Betweens

#### Potrace Tool

An open-source (GPL) program that converts black-and-white images into very smooth vector curves; it does not work on full-color pictures.

Use it for line art, after thresholding a drawing.

Contrast with: VTracer Tool

#### Preset Voices

Ready-made voices shipped with a speech system and chosen by name, requiring no recording of anyone and no setup beyond selecting one from the available list.

They are fast and consistent, but others can choose them too.

**Example:** In Kokoro, `af_heart` is an American female voice and `am_puck` an American male one.

See also: Kokoro Speech Model

Contrast with: Voice Cloning

#### Promo Storyboards

Plans laying out a short video as a table of scenes, each tied to a spoken line, with picture, on-screen text, and sound.

Bring each scene in about a quarter second before the words that need it.

**Example:** A row might pair "Change the pivot" with a moving slider and an arm swinging off.

See also: Thirty-Second Script

#### Promotional Videos

Short films, or promos, meant to make people want to look at something, here a book, rather than to teach it.

Keep them on video sites and the front page, not inside chapters.

**Example:** One dragged triangle and the line "There are 90 more where that came from" beats listing every feature.

See also: Mascot-Narrated Promo, Opening Hook

#### Prompt Writing

Composing the instructions given to an AI model so that the result serves a stated need, specifying what to make and within what limits.

A dependable image prompt names subject, pose, style, colors, requirements, and exclusions.

**Example:** Saying the hinge is at "the viewer's upper left" avoids the ambiguity of "left" for a character facing you.

See also: Reference Clip Prompt, Text-to-Image Generation

#### Pronunciation Control

Any method of telling a speech model exactly how to say a word, from rewording or respelling to supplying phonemes or a shared lexicon.

Keep the spoken text separate from the caption.

**Example:** Kokoro accepts IPA beside a word, and Piper accepts phonemes inside `[[ ]]`.

See also: Difficult Pronunciations, Speech Markup Language

#### Pronunciation Dictionaries

Lists pairing words with the sounds that make them up, sometimes with alternative pronunciations, used to look up how a word is said instead of guessing.

Looking a word up beats guessing from spelling, but context must still choose between alternatives.

**Example:** The free CMU Pronouncing Dictionary holds well over 100,000 English words but not *MicroSim*.

See also: ARPAbet Labels, Grapheme-to-Phoneme Conversion

#### Prosody

The rhythm, melody, and emphasis of speech across a phrase, including pitch, pace, pauses, and which words stand out, beyond the individual sounds themselves.

Punctuation is the main way to steer it in a speech model.

**Example:** "**Slate** drew the arm" and "Slate drew the **arm**" mean different things.

See also: Word Stress, Voice Emotion

#### Python Script Basics

The minimum knowledge needed to run and adjust a `.py` text file that the Python interpreter executes from top to bottom, including its packages and virtual environments.

Most speech tools are Python programs.

**Example:** A loop over a list of lines can print a file name and word count for each one.

See also: Command Line Basics, CPU and GPU Processing

#### Quiet Default Settings

The playback choices every new reader has before choosing anything: motion and sound only on click, captions on, and remembering for this visit.

They must suit the most crowded room the book may be opened in.

**Example:** A damaged value such as `"LOUD"` is rejected and the quiet choice used instead.

See also: Opt-In Playback Rule

#### Raster Images

Pictures stored as grids of colored dots called pixels, as in PNG, JPEG, and WebP files, each holding one color and often a transparency value.

They know nothing about content, soften when enlarged, and are what AI image generators produce.

Contrast with: Vector Images

#### Read-Aloud Support

A feature that speaks a page's text for a reader who chooses to hear it because reading alone is a barrier.

It is offered as a button and never imposed, and it can help students with reading difficulties.

See also: Redundancy Principle, Screen Reader Support

#### Reduced Motion Preference

An operating system setting, readable by CSS and JavaScript, that asks software to use less movement, often chosen because motion causes discomfort.

Automatic animation stays off when it is set, though the reader may still press Play.

**Example:** A celebration clip keeps its voice and mouth but swaps the jump for a simple pose change.

See also: Separate Motion and Sound

#### Redundancy Principle

The finding that presenting identical words in speech and print at once, beside a picture, usually helps less than either form alone.

Captions are a deliberate exception, controlled by the reader who needs them.

**Example:** A mascot that reads the adjacent paragraph aloud is doing a job nobody posted.

See also: Modality Principle, Captions

#### Reference Clip Prompt

Instructions for generating a character video that is easy to study, specifying character, scene, mood, exact line, actions, voice, and limits.

The line should include closed-lip, teeth-on-lip, round, and wide sounds.

See also: Prompt Writing, Mascot Reference Clip

#### Reference Voice Sample

A short, clean recording that shows a model which voice to imitate and serves as the master copy of a character's sound.

Chatterbox Turbo needs more than 5 seconds, with about 10 recommended. Flaws get copied too.

**Example:** If a chair creaks at 6 seconds, cut from elsewhere, or the creak may join the cast.

See also: Voice Cloning, Master Drawing

#### Regenerate Changed Clips

Rebuilding only the items whose sound-affecting inputs differ, by looking for saved output named after a fingerprint of those inputs.

Write under a temporary name and rename when complete.

See also: Text Hashing, Build Scripts

#### RequestAnimationFrame

A browser function, `requestAnimationFrame`, that calls your code just before the next screen repaint and passes it a timestamp in milliseconds.

Calls usually pause in background tabs, and faster screens call more often.

**Example:** On a 60 Hz screen your function runs about every 16.7 ms, and on a 120 Hz screen about every 8.3 ms.

See also: Animation Loop

#### Rest Mouth

The relaxed, closed shape, labeled X, shown when a character is silent, including the moments before and after a clip.

It is seen most, including before Play, so it carries personality and should match the still picture.

**Example:** Slate's is a small friendly smile, distinct from the pressed lips used for *M*.

See also: Nine-Shape Mouth Chart, Silence Mouth Closing

#### Rest Pose

A character's home position, with every part untransformed exactly as drawn, from which all other positions are measured, usually matching the master drawing.

It should be calm and fully visible, and it is what a reader sees before pressing Play.

See also: Pose Deltas, Master Drawing

#### Retention and Transfer

Two measures of learning: remembering what was presented, and using it on a problem not seen before, whether similar or quite different.

A design can improve one and do nothing for the other.

**Example:** Listing the seven poses checks memory; casting a pose for a new teaching moment checks use.

See also: Learning Goals, Learning Experiments

#### Reusable Mascot Rig

A drawing packaged with its data so that the same player code works for any character following the same conventions.

The test: swap in a second mascot's files, change no JavaScript, and see it wave.

**Example:** A beaver's file may add a tail and lack a clapper without breaking anything.

See also: Player and Rig Separation, Rig Data Format

#### Reviewing AI Output

Checking what an assistant produced against what was requested, preferably with a written list of yes-or-no questions, before relying on it.

**Example:** When an agent reports that seven images were trimmed, count the files, check the originals, compare sizes, and look at each one.

See also: AI Drawing Errors, Human Review Points

#### Rhubarb Lip Sync Tool

A free, MIT-licensed program that turns a recording directly into timed mouth shapes labeled A to H and X, with no aligner to install.

Supplying the script improves results; it gives no word times.

**Example:** It reads WAV or Ogg Vorbis files and accepts the script with `-d`.

See also: Nine-Shape Mouth Chart, Forced Alignment

#### Rig Data Format

The agreed structure of the file describing a puppet's parts, parents, pivots, limits, and poses, while the shapes themselves stay in the drawing.

JSON lets one player load many mascots.

**Example:** A load-time check that every listed part exists in the SVG catches most "why won't it move" evenings.

See also: JSON Data Format, Reusable Mascot Rig

#### Rig Draw Order

The paint sequence chosen so that parts overlap correctly during movement, not only at rest, deciding which piece appears in front at each moment.

Change it while the parts are clear of each other, or the reader sees a jump.

**Example:** For a hand-on-chin pose, the right arm must move in front of the face panel.

See also: Layer Order

#### Rig Naming Conventions

Agreed patterns for part identifiers, so that code and people can guess a name correctly, without opening the file to check.

This book uses lowercase hyphenated words, part then side, judged from the viewer.

**Example:** A loop that builds `arm-left` and `arm-right` silently skips a part named `rightHand`.

See also: Named SVG Layers

#### Rive Editor

A commercial visual editor for interactive animations with bones and state machines, played in browsers by open-source runtime libraries, available as a paid service.

It saves hand coding, but its binary files cannot be edited as text or compared in Git.

See also: State Machines, Bone-Based Deformation

#### Safe Layout Areas

The parts of a video frame that app buttons, names, and captions will not cover, on the platforms where it is shown.

A cautious portrait start keeps important items out of the top 10%, bottom 25%, and right 15%.

See also: Portrait and Landscape Formats, Burned-In Captions

#### Sample Rate

The number of measurements taken of a sound each second, which limits the highest frequency a recording can hold to just under half that number.

For speech, 24 kHz is enough.

**Example:** Audio made at 24 kHz but played as 48 kHz turns a dignified clapperboard into a chipmunk.

See also: Bit Depth, Waveforms

#### Sample Size Planning

Working out before a study how many participants are needed to have a good chance of detecting an effect of a given size.

A rough rule for two equal groups is 16 divided by the effect size squared, per group.

See also: Effect Size, Mascot Learning Study

#### Screen Reader Support

Making content understandable when software reads it aloud or presents it in braille, through descriptions, titles, and clearly named controls.

Hide the rig's moving shapes from such software.

**Example:** "Play Slate's tip about pivots" is far better than a third button saying "Play."

See also: Clip Transcripts, Digital Accessibility

#### Secondary Action

A smaller movement that supports the main one, adding meaning while staying quieter than it, so that the viewer still notices the principal movement first.

**Example:** Slate's eyebrows lift while an arm points; if viewers remember only the eyebrows, the eyebrows have staged a takeover.

See also: Overlapping Action, Staging

#### Seductive Details Effect

The finding that adding interesting but irrelevant material to a lesson can lower learning, because attention and effort drift toward the extras instead of the main idea.

Such details are attractive precisely when they do harm.

**Example:** A fun fact about chalk-written clapperboards may be remembered while the lesson about closing the mouth is forgotten.

See also: Coherence Principle

#### Seedance Voice Creation

Using ByteDance's commercial image-to-video model once to produce a short speaking clip whose soundtrack becomes a character's original voice sample.

A 10-second clip cost about $2.21 at 480p or $4.73 at 720p on December 23, 2026; check prices and reuse terms.

See also: Mascot Reference Clip, Reference Voice Sample

#### Seeded Random Numbers

A sequence that looks random but is completely determined by its starting value, so it can be reproduced exactly, run after run.

JavaScript has no built-in version, so a small function such as mulberry32 is supplied.

**Example:** The same seed gives the same blink gaps on every computer and in every rendered video.

See also: Blink Timing, Deterministic Rendering

#### Segment Anything Model

A model from Meta, known as SAM, that proposes a mask for an object indicated by clicks or a box, refined with include and exclude points.

SAM 2 is Apache-2.0 licensed, while SAM 3 uses Meta's own license. It can struggle with flat cartoons.

**Example:** Clicking Slate's hand may select only the cream fill until a second point on the outline adds it.

See also: Segmentation Masks

#### Segmentation Masks

Images, the same size as a picture, that mark which pixels belong to one particular thing, usually with white for inside and black for outside.

One per moving part lets each be cut out for rigging, with a little extra at the joints.

**Example:** A 3 by 4 white block on a 10 by 10 picture keeps 12 pixels and makes 88 transparent.

See also: Segment Anything Model, Body Part Separation

#### Segmenting Principle

The guideline that a lesson delivered in short, learner-paced pieces works better than one long continuous run, with the learner deciding when each begins.

**Example:** Three eight-second clips with a Next button beat one twenty-four-second clip that charges ahead.

See also: Cognitive Load, Mascot Clip Scripts

#### Self-Contained Clip Files

Single HTML files holding character, script, timing, and sound together, with the audio stored as Base64 text, so that nothing else has to be fetched.

Handy for email or a learning management system, but wasteful for a book that repeats the character in every file.

See also: Browser Caching

#### Separate Motion and Sound

Offering movement and audio as independent reader choices, because they disturb different people, so that either can be allowed or refused alone.

Sound reaches the whole room; motion mainly affects the reader.

**Example:** One reader in a library keeps silent gestures, while another with motion sickness keeps only the voice.

See also: Book-Wide Preferences Panel, Reduced Motion Preference

#### Session Cookies

Stored browser values with no expiry date, discarded when the browsing session ends, although some browsers restore them when reopened.

They are the default on shared computers, though restored tabs may revive them, so offer Reset.

**Example:** Closing only a tab does not end the session, so the next student may still inherit the settings.

See also: Shared Computer Preferences

Contrast with: Persistent Cookies

#### Seven Standard Poses

The usual set of still pictures of one mascot, each with its own teaching job: neutral, welcome, thinking, tip, warning, encouraging, and celebration.

They work like traffic signs, so each must be used consistently.

**Example:** A sentence that names a common mistake and its fix calls for the warning pose.

See also: Textbook Mascots, Pose Library

#### Shape-Based Deformation

Posing a part by changing its outline, blending between a few stored drawings, rather than moving it rigidly, with each result mixed in any proportion.

Also called shape keys or blend shapes. Use it for mouths and eyelids, which truly change form.

**Example:** Two mouth drawings, closed and open, yield every amount of openness in between.

See also: Matching Path Points, Path Morphing

Contrast with: Bone-Based Deformation

#### Shared Computer Preferences

The handling of playback settings on devices used by several people, where one student's comfort can be the next one's surprise.

Remember only for the visit, make Reset easy to find, and state what is active.

**Example:** A notice reading "Auto-play sound is ON for this visit" lets a teacher check from two steps away.

See also: Session Cookies

#### Signaling Principle

The guideline that cues showing where to look and what matters, such as highlights, arrows, bold terms, or a pointing character, improve learning.

Pointing at everything stops being a signal.

**Example:** Highlighting a hinge at the moment it is named ends the reader's search among six parts.

See also: Pointing Gestures, Gaze as Attention Cue

#### Silence Mouth Closing

Returning the mouth to its relaxed shape during real pauses, while ignoring tiny gaps between words, so that it does not chatter.

Ignore gaps under about 120 ms and close for silences of 180 ms or more.

**Example:** A comma's 300 ms pause in "Now, press play" relaxes the mouth; the 50 ms inside "press play" does not.

See also: Rest Mouth, Silence Trimming

#### Silence Trimming

Removing empty time from the start and end of a recording, so that playback responds promptly and does not appear to continue after the voice has stopped.

Leave about 0.1 seconds before and 0.2 after, and trim before measuring any word times.

**Example:** Cutting 0.32 seconds from the front after alignment would leave the mouth running late.

See also: Silence Mouth Closing, Forced Alignment

#### Sound Waves

Patterns of pressure changes traveling through air from a vibrating source, described by how often they cycle and how large they are.

Faster cycles sound higher in pitch, and larger changes sound louder.

See also: Waveforms, Sample Rate

#### Spacing

How far something moves from one frame to the next, which determines how a trip's distance is shared out over its duration.

**Example:** Steps of 16, 47, 46, and 16 degrees show an arm speeding up and slowing down; four equal steps of 31 look mechanical.

See also: Easing

Contrast with: Timing

#### Speaking Rate

How fast a voice talks, in words per minute, used to predict how long a given script will take to say aloud.

Conversational American English is often around 150, and a speed setting is best kept near normal.

**Example:** Twenty words at 150 per minute last 8 seconds; squeezing them into 6 makes a mascot late for a train.

See also: Thirty-Second Script, Writing for the Ear

#### Speckle Removal

Discarding patches smaller than a set size from a traced image, usually leftovers of noise or compression, to reduce clutter and file size.

Set too high, it also removes features that are small on purpose.

**Example:** After changing the setting, check the eye glints, hinge bolt, and fingertips first.

See also: Color Quantization, Traced SVG Cleanup

#### Speech Bit Rate Selection

Finding the lowest data rate at which a particular voice still sounds clear, by blind listening to the same demanding line.

Pick the lowest you cannot tell from the best, then go up one step.

See also: Audio Bit Rate

#### Speech Markup Language

An XML format, known as SSML, for giving a speech engine instructions such as pauses and substitute pronunciations, placed as tags around ordinary text.

Support varies by service, and an engine without it may read the angle brackets aloud.

**Example:** `<break>` inserts a pause, and `<sub>` speaks an alias in place of the written word.

See also: Pronunciation Control

#### Speech Recognition Timing

Obtaining word times by having software listen, transcribe what it hears, and time its own transcript, without being given the words.

It suits recordings without a script and checking finished takes.

**Example:** Running WhisperX over 60 clips might reveal one that says "pilot" instead of "pivot."

Contrast with: Forced Alignment

#### Spelling-Based Timing

Estimating when words occur by sharing a clip's speaking duration among them in proportion to the number of letters in each.

It is a fallback for drafts and emergencies, never a finished mouth.

See also: Model-Reported Times, Forced Alignment

#### Spoken Language Sounds

What people actually produce and hear when talking, a continuous stream shaped by breath, vocal folds, tongue, jaw, and lips.

Some differences can be heard but not seen, which shapes what a mouth must show.

See also: Phonemes, Visemes

#### Spring Motion

Movement computed as if a value were tied to its target by a damped spring, so it overshoots and settles naturally.

Each step depends on the last, making it harder to scrub than eased interpolation.

See also: Follow-Through, Easing Functions

#### Squash and Stretch

Deforming a shape to show weight and softness, such as flattening on landing and lengthening in flight, while keeping its apparent volume.

**Example:** A ball scaled to 0.8 vertically is widened to about 1.25. Bounce was born for this; Slate, a stiff board, allows only a slight squish of the shoes.

See also: Exaggeration, Character Appeal

#### Stacked and Cutout Layers

Two ways of assembling traced shapes: painting complete shapes on top of one another, or fitting them side by side like jigsaw pieces with matching holes.

Stacking usually suits animation, because something remains underneath when a part moves.

**Example:** With cutout pieces, a glancing pupil leaves a pupil-shaped hole showing the page behind.

See also: Tracing Seams, Layer Order

#### Staging

Presenting an idea so that it is unmistakable, through the character's position, gaze, silhouette, and the stillness of everything else.

The working rule is one idea at a time.

**Example:** A pointing arm held clear of the board reads even at thumbnail size; one lost against the frame does not.

See also: Signaling Principle

#### State Machines

Models with a fixed set of conditions and explicit rules for moving from one to another in response to events.

A player needs only idle, playing, paused, and ended.

**Example:** Pressing Pause while idle does nothing, so a mouth can never move while paused.

See also: Playback Controls

#### Static Website Hosting

Storing finished files on a web server that sends them exactly as they are, running no custom code and keeping no database.

It is cheap, hard to break, and works for a school server or GitHub Pages.

See also: Deployment at Any Address, Build Time and Run Time

#### Stress Nods

Tiny dips of the head, down and back in about 0.3 seconds, timed to emphasized syllables, so that the body appears to follow the rhythm of speech.

Use one or two per sentence; nodding on every beat is what a dashboard toy does.

**Example:** The dip lands on the stressed vowel of an important word such as *shoulder*.

See also: Word Stress, Head Tilt

#### Student Data Privacy

Collecting as little as possible about learners and protecting what is collected, with approval, permission, codes, and a deletion date.

Children often have special legal protection, such as under FERPA and COPPA in the United States.

**Example:** Report group results, never individuals, and let anyone stop without penalty.

See also: Mascot Learning Study

#### SVG and Canvas Comparison

An evaluation of two browser drawing methods according to what each keeps: one retains every shape as an editable element, the other only the painted pixels.

A mascot with a few dozen shapes suits SVG; thousands of particles suit canvas.

**Example:** Changing one eyebrow means setting an attribute in one method and redrawing the frame in the other.

See also: SVG Format, HTML Canvas

#### SVG Basic Shapes

Six elements for common forms: `<rect>`, `<circle>`, `<ellipse>`, `<line>`, `<polyline>`, and `<polygon>`, each described by a few readable attributes such as position, size, or a list of points.

Use them wherever they fit, because they are short and readable.

See also: SVG Paths

#### SVG Coordinate System

The positioning scheme of vector drawings on the web, with its origin at the top left, horizontal values growing rightward, and vertical values growing downward.

Positive rotation angles turn clockwise.

**Example:** To move Slate's eyes up, make their `cy` value smaller, which nearly everyone gets backward once.

See also: ViewBox

#### SVG Format

The web's standard plain-text format for vector graphics, made of nested elements that can be read, versioned, placed in a page, styled, and scripted.

Written inline in HTML, each part is reachable from JavaScript; shown with `<img>`, it is not.

**Example:** A single `<circle>` element with a center, radius, and fill is a complete eye.

See also: Vector Images, SVG Basic Shapes

#### SVG Groups

The `<g>` element, which bundles shapes so that transforms and attributes applied to it affect everything inside, and which can be nested inside one another.

Nesting them gives a character its skeleton.

**Example:** Rotate the `arm-right` group and the hand nested within it politely comes along.

See also: Part Hierarchy, Named SVG Layers

#### SVG Masks

Images that control visibility by brightness, showing content where they are white, hiding it where black, and showing it partly where gray.

They allow soft fades but cost more to draw, so a hard-edged clip is usually tried first.

Contrast with: Clip Paths

#### SVG Optimization

Shrinking a finished vector file without changing its appearance by trimming decimals, removing editor notes, and shortening commands, so that it downloads faster.

Tools such as SVGO must be configured to keep IDs and groups, or a rig loses its names.

**Example:** Compare the drawing and check the part names before and after running the optimizer.

See also: Text Compression, Traced SVG Cleanup

#### SVG Paths

General-purpose shapes drawn by the `<path>` element, which follows a list of pen instructions in its `d` attribute to trace any straight or curved outline.

A shape of this kind can change form, which makes it the basis of talking mouths.

See also: Path Commands, Path Morphing

#### SVG Symbols and Reuse

Defining a drawing once, in a `<symbol>` element that is not itself shown, and placing copies of it with `<use>`.

Editing the definition changes every copy.

See also: SVG Groups

#### SVG Transforms

Instructions that move, turn, or resize an element without rewriting its points, such as `translate`, `rotate`, and `scale`, written as an attribute or through a style rule.

Order matters, and they accumulate down the tree of nested groups.

See also: Transform Origin, Parent-Child Transforms

#### Syllables

Beats of speech, each usually built from one vowel sound with any consonants around it, forming the rhythmic units of a word.

Their parts are called onset, nucleus, and coda, and a mouth tends to open and close once per beat.

See also: Word Stress, Vowels

#### Synthetic Voice Disclosure

Telling an audience that speech they hear was made by AI, stated in plain words where they will notice it.

Put it where people will find it, such as an About page, video description, or near the first clip.

**Example:** "Slate's voice is computer-generated. It was designed for this book and does not copy a real person."

See also: Audio Watermarks, Voice Cloning Consent

#### Talking Mascot Capstone

The course's final project: an animated character, three short textbook clips, one promotional video, a repeatable build, and a short report.

The character stays under 200 KB compressed and each clip adds under 50 KB.

**Example:** Start with a talking circle; a beautiful rig with no voice is only a drawing.

See also: Complete Mascot Workflow, File Size Budgets

#### Text Completeness Rule

The requirement that a page teach everything needed without its clip, so a reader who never presses Play misses nothing essential.

**Example:** Delete the mascot and reread the page; if a warning has vanished, move it into the text.

See also: Clip Transcripts, Opt-In Playback Rule

#### Text Compression

A lossless method of shrinking text files by replacing repeated patterns with short references, which the receiving browser expands again.

Web servers commonly apply gzip or Brotli to HTML, CSS, JavaScript, SVG, and JSON.

**Example:** Gzip reduced the Bounce character from 255 KB to 94 KB, but barely changed a PNG picture.

See also: SVG Optimization

Contrast with: Lossy Audio Compression

#### Text Hashing

Turning any text into a short fixed-length fingerprint that is identical for identical input and completely different after the smallest change.

SHA-256 is a widely used method, handy for naming saved files.

**Example:** Changing "Move the pivot." to end with an exclamation point gives an entirely different result.

See also: Regenerate Changed Clips, Browser Caching

#### Text-to-Image Generation

Creating a new picture from a written description with a model that starts from random noise, so the same request yields different results.

The output is pixels with no layers, and counts and left-right instructions are often missed.

**Example:** Generate four neutral poses, reject any with a mirrored hinge, and keep the simplest.

See also: Prompt Writing

Contrast with: Image-to-Image Generation

#### Text-to-Speech

Software that turns written words into spoken audio by cleaning the text, finding its sounds, planning the delivery, and producing a waveform.

Often shortened to TTS, it lets a book be revised without booking a recording session.

**Example:** Change a term in 6 of 40 lines, rerun the script, and the same voice speaks the update.

See also: Neural Speech Models

#### Textbook Mascots

Recurring characters who appear at chosen moments in a book to help the reader, each appearance carrying a signal rather than decorating a corner.

**Example:** Bailey, a beaver in a green hard hat, guides an ecology book, and Slate, a clapperboard, guides this one and has told everybody.

See also: Pedagogical Agents, Seven Standard Poses

#### Textbook Page Embedding

Placing an animated clip inside a book page built with a tool such as Zensical or MkDocs, usually as a framed folder referenced by a relative path.

The surrounding text must be complete without it.

See also: Iframe Embedding, Text Completeness Rule

#### Think-Aloud Testing

Observing one person use a page while saying their thoughts, with the observer staying quiet except to prompt, to reveal confusion.

Five people usually reveal the biggest problems, showing why something fails but not how much was learned.

See also: Mute and Replay Measures

#### Thirty-Second Script

Spoken text written to a word budget for a half-minute video, at most about 75 words and preferably 60 to 70.

The pictures need moments of silence, and the last line should end by about 27 seconds.

**Example:** Hook, introduction, proof, and invitation, then three seconds for the address.

See also: Speaking Rate, Promo Storyboards

#### Three Animation Levels

Alternative ways to build a talking mascot, ranked by effort: swapping still pictures, layering drawn parts over a picture, and rigging every part as vector shapes.

Choose the lowest level that does the job.

**Example:** A promo due tomorrow calls for Level 1, textured fur for Level 2, and a frequently used flat character for Level 3.

See also: Pose Swap Animation, Hybrid Animation, Full Vector Animation

#### Three-Group Comparison

An A/B/C design contrasting a still picture, a still picture with voice, and an animated character with voice, using the same lesson for all.

It separates what sound adds from what movement adds.

**Example:** If the voice-only group does as well as the animated one, the cheaper version is enough.

See also: Learning Experiments, Voice-Only Narration

#### Time-Based Drawing

A design in which one function takes a time and returns the whole pose, remembering nothing between frames, so any moment can be drawn directly.

The same function serves playback, scrubbing, testing, and video rendering.

**Example:** `poseAt(1.1)` gives the same answer today, tomorrow, and while a reader drags a slider backward.

See also: Elapsed Time, Deterministic Rendering

#### Timing

How long an action takes and when it starts, including the pauses around it, usually counted in seconds or in the frames between two recorded positions.

It is the cheapest and most powerful tool for changing what a character seems to feel.

**Example:** A nod of 0.15 seconds reads as a startled jerk, while the same nod over 2.5 seconds reads as dozing in a meeting.

See also: Gesture Lead Time

Contrast with: Spacing

#### Tongue and Teeth Layers

The inner mouth drawings that show the tongue and teeth where particular sounds need them, kept inside the outline of the lips.

Fix upper teeth to the face, not to the moving lip.

See also: Mouth Layers

#### Tool Selection Questions

Five checks before adopting software: open-source quality, repair time saved by paying, license fit, whether results can be saved, and whether the step can be repeated later.

Saving the result protects readers, and repeatability protects you.

See also: Voice Model Selection

#### Traced SVG Cleanup

The ordered work that turns a raw trace into a riggable file: deleting specks, grouping and naming parts, extending hidden areas, simplifying, and snapping colors.

**Example:** A raw trace of 212 paths becomes about 9 named groups that a person can read.

See also: Named SVG Layers, SVG Optimization

#### Tracing Method Comparison

Weighing the ways of producing vector art on likeness, file size, ease of rigging, and effort, so that a suitable approach can be chosen for a given character.

No method wins everywhere; the recommended path combines an automatic guide with redrawing and checking.

**Example:** Automatic tracing looks faithful but rigs poorly, while hand tracing rigs well but costs effort.

See also: Guided Hand Tracing, AI-Generated SVG

#### Tracing Seams

Hairline gaps or slivers of background visible between two shapes that should touch, typically caused by fitting each side of a shared border separately.

Test for them on a dark page at large size; stacking the lower shape underneath usually cures them.

See also: Stacked and Cutout Layers

#### Transform Animation

Moving parts by changing their translation, rotation, or scale over time, while their shapes stay the same, such as swinging an arm about a shoulder.

It is the cheapest and most common kind of rig animation.

**Example:** Ease an arm to -110 degrees, then swing the hand 20 degrees each way about the wrist.

See also: SVG Transforms

Contrast with: Path Morphing

#### Transform Origin

The fixed point around which a rotation or scaling happens, which stays in place while everything else in the element moves around it.

SVG elements turn about the drawing's (0, 0) by default, unlike HTML elements, which turn about their own centers.

See also: Pivot Points, SVG Transforms

#### Transparent Backgrounds

Areas around a subject whose pixels have zero opacity, so that whatever lies behind shows through, as described by an alpha value of zero.

PNG and WebP can store this; JPEG cannot.

**Example:** Place a picture on dark green: a fake gray-and-white checkerboard stays put, and the truth is out.

See also: Background Removal

#### Trazor Tool

A color tracer running in the browser or locally, whose cutout mode fits each shared edge once so neighboring shapes meet without gaps.

Its FSL-1.1-ALv2 license is source available rather than open source, and each version becomes Apache 2.0 after two years.

**Example:** It permits internal use and non-commercial teaching, but not competing commercial products.

See also: Tracing Seams

#### Uncompressed Audio

Sound stored as every measurement exactly as taken, usually PCM data in a `.wav` file, with a size easily predicted from its settings.

Use it for working and archiving, and compress once at the end.

Contrast with: Lossy Audio Compression

#### Vector Images

Pictures stored as descriptions of shapes, which the computer draws afresh at whatever size is requested, using instructions about lines, curves, and fills.

Edges stay sharp, and code can move a part that is its own shape. They are not automatically small.

**Example:** One description of Slate serves a 90-pixel margin icon and a 900-pixel title slide.

See also: SVG Format

Contrast with: Raster Images

#### Video Codecs

Methods for compressing and decompressing moving pictures, largely by storing full images occasionally and changes in between, which keeps files small enough to share.

H.264 plays almost everywhere; newer ones make smaller files.

**Example:** Flat art on a still background shrinks beautifully, while confetti does not.

Contrast with: Video Containers

#### Video Containers

File formats, such as `.mp4` and `.webm`, that hold picture, sound, and caption streams with the timing that keeps them aligned.

The name does not tell you which compression method is inside.

**Example:** Two files both called `promo.mp4` may differ, and one shows a black rectangle with a cheerful voice.

Contrast with: Video Codecs

#### Video Delivery Costs

The money, storage, and traffic limits consumed by hosting video files and sending them to viewers, which grow with clip size, clip count, and popularity.

**Example:** One hundred 10 MB clips would fill the whole 1 GB site limit on GitHub Pages.

See also: Network Bandwidth, Lightweight Animation

#### Video Frame Extraction

Saving chosen moments of a video as still images, so that particular poses or mouth positions can be studied, compared, and traced one at a time.

The free tool FFmpeg does it from the command line.

**Example:** Keeping 12 frames a second turns a 10-second clip into about 120 pictures, a comfortable number to look through.

See also: Mouth Frame Selection, Gesture Frame Tracing

#### Video Publishing

Releasing a finished film on a platform after checking it, confirming rights, adding its information, and answering the site's questions honestly.

Upload privately first, check on a phone, and keep the recipe rather than the video in Git.

See also: Video Title and Description, Contact Sheets

#### Video Title and Description

The text that helps people find a video and decide to watch, naming the subject early and listing the address, audience, credits, and any AI voice.

**Example:** "Animate a Talking Mascot with Free Tools" says more than "Our Exciting New Promo!!!"

See also: Video Publishing, Synthetic Voice Disclosure

#### ViewBox

The rectangle of drawing units, written as minimum x, minimum y, width, and height, that a vector image displays and stretches to fit its space on screen.

Changing its four numbers crops or zooms without touching any shape.

**Example:** With `viewBox="0 0 200 220"` shown 400 pixels wide and 440 tall, each unit becomes 2 pixels.

See also: SVG Coordinate System

#### Viseme Speech Services

Hosted speech generators that return mouth-position codes and times together with the audio, removing the need for a separate aligner.

Their codes must be mapped to your drawings, and they time only their own voices.

**Example:** Azure reports 22 numbered positions, and Amazon Polly returns "speech marks" for some of its voices.

See also: Commercial Voice Services, Visemes

#### Visemes

Visually distinct mouth positions, each representing one or more speech sounds that look alike, the visual counterpart of speech sounds.

They are units of what we see, and there are far fewer of them than sounds.

See also: Phoneme-to-Viseme Mapping

Contrast with: Phonemes

#### Vocal Sound Tags

Bracketed words in a script, such as `[laugh]` or `[cough]`, that ask a speech model for a non-speech noise, such as laughing.

Use them rarely, and strip them from text sent to an aligner.

See also: Chatterbox Turbo Model, Forced Alignment

#### Voice and Character Matching

Choosing a voice whose pitch, pace, energy, texture, and attitude fit what the audience sees, so that the sound does not distract from the lesson.

Favor clarity over stereotypes, since many listeners are learning in a second language.

**Example:** Play a candidate with the picture hidden, ask for a description of the speaker, then reveal the character.

See also: Voice Description, Character Identity

#### Voice Cloning

Making a speech model talk in the voice heard in a supplied sample, now possible from a few seconds of audio without retraining.

Any real person's voice requires permission.

**Example:** A sample that never says *pivot* can still yield a new line containing it, in the same voice.

See also: Reference Voice Sample, Voice Cloning Consent

Contrast with: Preset Voices

#### Voice Cloning Consent

Clear permission from the person whose voice will be copied, covering the intended use, duration, new lines, withdrawal, and credit or payment.

This book requires it in writing, and a child cannot give it alone.

**Example:** "Sure, use my voice" covers a recording, not ten years of a model saying anything.

See also: Voice Cloning, Synthetic Voice Disclosure

#### Voice Description

A short written specification of how a voice should sound, including age, pitch, pace, energy, texture, accent, attitude, and what to avoid.

It describes an original voice and never names a real person or another character.

**Example:** "Bright, warm, medium-pitched, with crisp consonants and a steady pace" says more than "a fun voice."

See also: Voice and Character Matching, Original Voice Design

#### Voice Emotion

The feeling a listener hears, such as warmth or seriousness, produced by pitch, pace, loudness, and pauses together, rather than by the words alone.

Models may use style names, sample mood, tags, or only words and punctuation.

**Example:** "Wait. Check the pivot first." sounds careful, not as if announcing a prize.

See also: Prosody, Emotional Expression

#### Voice Model Selection

Choosing a speech generator by asking, in order, whether a preset suffices, a unique voice is needed, the language differs, the hardware is old, or payment is justified.

**Example:** A preset with built-in word times points to Kokoro; a custom character voice points to Chatterbox Turbo.

See also: Tool Selection Questions, AI Model Licenses

#### Voice-Only Narration

Spoken explanation with no talking character, in which the reader hears a voice while the screen shows the content and nothing else moves.

It keeps eyes on the diagram and costs less than lip sync, but gives up pointing and gestures.

**Example:** A narrator describes a circuit diagram while no mascot appears to compete for attention.

See also: Modality Principle, Three-Group Comparison

#### Vowels

Speech sounds made with air flowing freely through the mouth, distinguished by jaw opening, tongue position, and lip shape, forming the core of each syllable.

Usually the longest and loudest sounds, they set the visible rhythm of speech.

**Example:** "Ooh, see that!" moves from rounded lips to a wide spread to a dropped jaw.

See also: Syllables, Diphthongs

Contrast with: Consonants

#### VTracer Tool

An open-source (MIT) program that converts full-color pictures to SVG, available as an app, a command-line tool, and libraries, used to trace flat artwork.

**Example:** It can trace with stacked layers, drop patches under 4 pixels, and limit the result to five colors.

See also: Image Tracing

Contrast with: Potrace Tool

#### Waveforms

Graphs of sound over time, with height showing air pressure above or below a center line that stands for silence.

They show how much sound there is and when, not which sound it is.

**Example:** Vowels appear as tall blocks, *s* as a low fuzzy band, and pauses as flat line.

See also: Sound Waves, Alignment Accuracy

#### WCAG Audio Control

Success criterion 1.4.2, requiring a way to pause, stop, or separately adjust any sound that plays automatically for more than 3 seconds.

One reason is that a page's voice can drown out a screen reader.

**Example:** The opt-in rule goes further, and readers who choose auto-play still get Stop and Mute.

See also: Opt-In Playback Rule

Contrast with: WCAG Pause Stop Hide

#### WCAG Pause Stop Hide

Success criterion 2.2.2, requiring a way to pause, stop, or hide movement that starts automatically, lasts over 5 seconds, and sits beside other content.

**Example:** A mascot that blinks forever beside a paragraph falls under it; one that stays still until played does not.

See also: Idle Motion

Contrast with: WCAG Audio Control

#### Web Animations API

A browser interface that runs keyframe animations from JavaScript and returns an object that can be paused, seeked, and awaited.

**Example:** Calling `arm.animate(...)` with a 400 ms duration raises an arm and can hold it there.

See also: CSS Keyframe Animation, JavaScript Promises

#### Web Audio API

A browser interface that handles sound as a graph of connected parts for mixing, filtering, and measuring, with a very precise clock.

Use it for several sounds at once or live meters; one voice clip rarely needs it.

Contrast with: HTML Audio Element

#### Weighted Blending

Combining any number of movements by giving each an importance value, then averaging their proposals in proportion to it, so that stronger sources count for more.

When all the importances are zero, return the rest value to avoid dividing by zero.

**Example:** A 2-degree tilt at weight 1 and an 8-degree tilt at weight 3 give 6.5 degrees.

See also: Motion Blending, Animation Layers

#### When to Animate Decision

A short sequence of questions, asked before making a clip, that starts from the still mascot and requires motion and voice to earn their place.

Animation must serve a goal, show something the page cannot, fit the audience, and stay short.

See also: Learning Goals, Cognitive Load

#### Window Messaging

Exchanging data between separate pages with `postMessage`, received as a `message` event, even when neither can call the other's functions.

Anyone can send one, so the receiver must check who did.

**Example:** The book page accepts messages only when `e.source` is its own mascot frame.

See also: Mascot Message Protocol

#### Word Stress

The extra prominence of one syllable in a word, usually louder, longer, higher, and clearer than its neighbors, which can also change a word's meaning.

Open the mouth wider there, and time nods to it.

See also: Stress Nods, Prosody

#### Word Timestamps

The start and end of each spoken word within a recording, usually in milliseconds from the beginning of the file.

They are enough to highlight captions and cue gestures.

**Example:** In one measured line, *shoulder* lasts 775 ms while *the* flickers past in 50.

See also: Phoneme Timestamps, Gesture Trigger Words

#### Writing for the Ear

Composing sentences to be heard once, in order, with no way to look back, using short, familiar, and conversational phrasing.

Use one idea per sentence, about 8 to 14 words, and say where to look before explaining.

**Example:** "Look at the shoulder. The arm turns around that point." beats one long sentence with a figure reference.

See also: Cognitive Load, Mascot Clip Scripts
