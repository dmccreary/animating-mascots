---
title: Frequently Asked Questions
description: Answers to common questions about Animating Mascots, from getting started to lip sync, voices, playback, accessibility, and testing
---

# Animating Mascots FAQ

## Getting Started Questions

### What is this book about?

This book teaches you how to make a textbook mascot talk. You start with a small cartoon character, usually drawn as still poses, and give it a mouth that follows the words, eyes that blink and look around, and hands that gesture on cue. Instead of generating a video for every line, the browser receives a drawing, a short voice recording, and a list of times, and JavaScript draws the performance while the audio plays.

The book covers the whole path: research on when animation helps, animation principles, SVG, AI-generated art, tracing, rigging, speech synthesis, timing, lip sync, the clip player, reader controls, promotional videos, testing, and rights. It ends with a capstone in which you bring one mascot to life and use it both inside a textbook and in a short promo. Start with the [course description](course-description.md) or the [chapter list](chapters/index.md).

### Who is this book for?

The book is written for web developers, textbook authors, and instructional designers who can already build a web page by hand. College students in web development, digital media, or educational technology can use it too.

You should be comfortable with HTML, CSS, and JavaScript. You are *not* expected to know anything about animation, vector illustration, speech synthesis, phonetics, lip syncing, or audio and video production. Every term from those fields is defined and taught from the beginning, and the [glossary](glossary.md) is there when one slips your mind.

**Example:** An author who maintains an online biology book, can edit its JavaScript, and has never drawn a keyframe is squarely the intended reader. So is an instructional designer who wants to know whether a talking character is worth the trouble before paying for one.

### What do I need to know before I start?

You should be able to write JavaScript that uses functions, objects, arrays, modules, promises, and DOM events; lay out a page with HTML and CSS; read and write JSON; debug with the browser's developer tools; run terminal commands; use Git and GitHub for basic version control; and give instructions to an AI assistant and then check what it did.

A little Python helps, because several speech and image tools are Python programs. The book supplies those scripts and explains them where it matters. No GPU is required, and no drawing skill is assumed.

If some of this feels rusty, [Chapter 1](chapters/01-meet-the-talking-mascot/index.md) reviews the web skills used later, from the Document Object Model to promises, before the mascot starts moving. An introduction to HTML, CSS, JavaScript, or Git itself is outside the scope of the book.

### What will I be able to do when I finish?

You will be able to take a set of still mascot poses and turn them into a character that speaks, blinks, and gestures in a web page. Along the way you will learn to:

- Prepare art with AI tools and trace it into clean, named SVG layers
- Rig the parts around pivot points and animate them with JavaScript
- Generate or clone a voice and find the time of every word and sound
- Drive a mouth from those times
- Build a click-to-play player with captions and reader preferences
- Render a 30-second promotional video
- Check accessibility, file size, and licensing, and test whether the character helps learners

Just as important, you will be able to say when a mascot should stay still. The full list of outcomes, arranged by Bloom's Taxonomy, is in the [course description](course-description.md).

### How is the book organized?

The book has 20 [chapters](chapters/index.md) that follow the order you would build a mascot. Chapters 1–3 set the stage: mascots, learning research, and animation principles. Chapters 4–9 make and move the character: SVG, AI art, tracing, rigging, browser animation, and body language. Chapters 10–15 give it a voice and a mouth. Chapters 16–18 deliver it through a clip player, reader controls, and video. Chapters 19 and 20 cover testing, automation, rights, and the capstone.

Each chapter lists its concepts and prerequisites, includes worked examples and interactive simulations, and ends with a chance to try things yourself. Concepts appear in dependency order, which you can inspect in the [learning graph](learning-graph/index.md). Reading in order is the easiest route, because later chapters lean on earlier ones.

### What is a MicroSim, and how do I use one?

A MicroSim is a small interactive web simulation that teaches one idea. You change something, such as a slider or a pivot point, and watch what happens. Some are interactive posters instead, where you explore the parts of a picture by hovering, clicking, or quizzing yourself.

The useful habit is to break things on purpose. Move the voice late, put the pivot in the wrong place, or turn off blinking, and notice exactly what goes wrong. Timing is very hard to learn from a paragraph and fairly easy to learn from a slider.

**Example:** In [Find the Pivot](sims/svg-pivot-finder/index.md), you move the point an arm turns around. Put it at the shoulder and the arm swings. Put it in the middle and the mascot appears to be rehearsing as a helicopter. Browse them all in the [MicroSim list](sims/index.md).

### Do I need to buy any software or a GPU?

No. Open-source and free tools are the book's default for every step: rembg and SAM 2 for cutting out parts, VTracer and Inkscape for vector art, Kokoro, Piper, or Chatterbox Turbo for speech, PocketSphinx or the Montreal Forced Aligner for timing, and Playwright and FFmpeg for video. None of the speech steps requires a graphics processor, although one makes generation faster.

Paid tools appear as options where they save repair time or reach a quality that open tools do not. They are used only while you make a clip. Their output is saved as an ordinary file, so the published textbook never depends on a paid service.

**Example:** One optional step uses a commercial video model once per mascot, to create a reference clip and an original voice. Skip it and you can choose a preset voice and draw mouth shapes from the standard chart. See [Chapter 13](chapters/13-a-voice-for-each-mascot/index.md).

### Do I need to be able to draw?

No. The book assumes no drawing experience. AI image tools produce consistent poses, automatic tracers turn pixel art into rough vector outlines, and an AI coding agent can redraw each part as a named SVG shape under your direction. What you need is a good eye for errors and a willingness to check.

That checking matters. AI art tools are fond of six-fingered hands, mirrored features, and fake transparency. The skills taught here are about asking for what you want and noticing when you did not get it.

**Example:** You ask a generator for your mascot waving. It returns a cheerful picture in which the eyebrow has moved to the other side. [Chapter 5](chapters/05-character-art-with-ai/index.md) shows how to compare each result against a character reference sheet, so that the drifting eyebrow is caught before you spend an afternoon tracing it.

### Why not just make a video for each line?

Video is a poor fit inside a textbook used by a large class on a slow connection. Each clip is a large file, changing one word means rendering it again, and a book with a hundred clips becomes slow and expensive to host.

Lightweight animation sends a drawing, a small voice recording, and a list of times. The character downloads once and is reused for every line it speaks.

**Example:** In the book's measurements and estimates, a finished 30-second 1080p promo video is 9 to 20 MB. A second lightweight clip of the same length adds only about 95 KB, mostly voice.

Video still has its place. Many social platforms accept only video files, so promos must be rendered, and [Chapter 18](chapters/18-rendering-promotional-videos/index.md) shows how to do that from the same character and timing data.

### What is the capstone project?

The capstone asks you to bring one mascot to life and use it both ways, starting from a set of seven poses. You produce:

- A hybrid or full vector character with a moving mouth, blinking eyes, and at least four gestures
- Three textbook clips (a welcome, a tip, and a warning), each 10 seconds or shorter, with captions and playback controls
- One 30-second promotional video in portrait and landscape
- A repeatable build, and a short report on tools, licenses, file sizes, accessibility, and viewer feedback

The character must be under 200 KB compressed, each textbook clip must add less than 50 KB, and the published page may not call any paid or live service. [Chapter 20](chapters/20-automation-rights-capstone/index.md) describes the project and some alternatives, such as one player that runs three mascots.

### What topics does the book leave out?

The book stays focused on lightweight, two-dimensional talking mascots. It does not cover 3D modeling or game engines, photorealistic talking heads or deepfakes, cloning anyone's voice without permission, live conversational tutors, training speech or image models, broadcast animation, singing or music composition, or an introduction to HTML, CSS, JavaScript, or Git.

It also does not cover designing a mascot from the very first idea. You begin with an existing character, either your own or one from a mascot gallery.

**Example:** If you want a tutor that listens to a student and answers aloud in real time, this book will help with the face, the mouth shapes, and the reader controls, but not with the conversation. Its clips are prepared when the book is built and played back as ordinary files. The full list of exclusions is in the [course description](course-description.md).

### May I reuse the material in this book?

The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0. You may share and adapt it if you give credit, link to the license, say whether you made changes, keep your use noncommercial, and release your adaptations under the same license. Commercial rights are reserved by the copyright holder. Read the [license page](license.md) for the terms and contact details.

That license covers this book's content. It does not automatically cover the tools, voice models, hosted services, or other people's mascots that you use in your own project, each of which has its own terms.

**Example:** A teacher adapting a chapter for a free workshop can do so with attribution under the same license. A company folding it into a paid training product needs permission first.

## Core Concepts

### What is a textbook mascot?

A textbook mascot is a recurring character who appears at chosen moments in a book to help the reader. Each appearance carries a signal. Researchers use the broader term **pedagogical agent** for any on-screen character that helps people learn, from a still cartoon guide to a talking virtual teacher.

The usual set is seven standard poses: neutral, welcome, thinking, tip, warning, encouraging, and celebration. A reader who learns that the warning pose means "watch out here" can spot trouble before reading a word.

**Example:** This book's mascot, Slate, is a clapperboard. Slate opens each chapter with a welcome, and saves the warning pose for real pitfalls. A warning pose used as decoration would teach readers to ignore it. [Chapter 1](chapters/01-meet-the-talking-mascot/index.md) introduces the poses, and you can explore them in the [Seven Poses poster](sims/seven-poses-poster/index.md).

### What is lightweight animation?

Lightweight animation is movement drawn on the reader's own device from a few small, reusable parts: a drawing, a voice recording, a list of times, and a player script. Nothing is stored as video. The browser reads the clock of the playing audio and works out what the character should look like at that instant.

Because the parts are separate, they can be replaced separately. Fix one mispronounced word and you regenerate a short audio file and its times, leaving the character untouched.

**Example:** A chapter welcome needs the mascot drawing (downloaded once for the whole book), an audio file of the greeting, and a small JSON file listing when each word and sound occurs. A second greeting adds only the last two. [Chapter 1](chapters/01-meet-the-talking-mascot/index.md) compares the download costs, and the [Classroom Bandwidth Race](sims/classroom-bandwidth-race/index.md) lets you watch them.

### When does animating a mascot help learning?

Animate when the movement does a job the page cannot do as well without it. Good jobs include directing attention to part of a diagram, explaining a picture while the reader looks at it, showing how a term sounds, marking a rare and important moment, and supporting readers who prefer or need to listen.

Keep the mascot still when the clip would only repeat nearby text, when the reader is solving a problem or using a MicroSim, or when the motion would compete with a diagram. The research benefit of on-screen characters is small on average, so the default choice is the still picture.

**Example:** "Look at the hinge" spoken while the mascot points at the hinge saves the reader a search. The same mascot bouncing beside a formula only asks to be watched. [Chapter 2](chapters/02-learning-research/index.md) turns this into a decision sequence, and the [Director's Decision Desk](sims/animate-or-not-desk/index.md) lets you practice it.

### What does the research say about on-screen characters?

The benefits are real but modest. A 2021 meta-analysis cited in the book found a small average learning benefit from on-screen characters (*g* = 0.20), with little sign that voice or motion changed the result. A 2018 study found that agents that gesture improved near transfer (*g* = 0.39). A 2020 meta-analysis found that interesting but irrelevant details lowered learning (*g* = −0.33).

An effect size near 0.2 is usually called small, and one near 0.5 medium. These are averages across many studies, and few tested a cartoon mascot in a full textbook.

So do not promise large gains from animation. Use the findings to guide a first design, then test with your own readers. [Chapter 2](chapters/02-learning-research/index.md) explains how to read this evidence, and the [meta-analysis chart](sims/mascot-evidence-chart/index.md) compares the results side by side.

### What are Mayer's multimedia principles, and how do they apply to a mascot?

Multimedia learning principles are research-based guidelines for lessons that combine words and pictures. They rest on the idea that each channel of the mind has limited room. Several apply directly:

- **Modality:** words that accompany a picture often teach better spoken than printed
- **Redundancy:** identical words in speech and print beside a picture usually help less than either alone
- **Personalization:** conversational wording tends to help
- **Coherence:** leave out material that does not serve the goal
- **Signaling:** show where to look
- **Image:** merely showing the speaker does not by itself help
- **Embodiment:** a character that behaves in humanlike ways, such as gesturing and looking, helps more

**Example:** A mascot that reads a paragraph aloud beside that same paragraph strains redundancy. One that says two key words while pointing at a diagram uses signaling and embodiment. Captions remain available for reader access. See [Chapter 2](chapters/02-learning-research/index.md).

### What is the difference between keyframes, in-betweens, and easing?

**Keyframes** record the important positions of a movement, each pairing a time with the character's values at that moment. **In-betweens** are the frames that fill the gaps. In a traditional studio an assistant draws them; in a browser, software computes them. **Easing** decides how fast the movement runs at each point, typically starting gently, ending gently, or both.

Plan the keyframes first. If the story is not clear when you flip between them with no smoothing, smooth motion will not rescue it.

**Example:** An arm raise might have one keyframe with the arm down at 0 seconds and one with it up at 0.5 seconds. The code computes every in-between. With no easing the arm moves like a garage door; with ease-out it answers the cue at once and lands softly. See [Chapter 3](chapters/03-principles-of-animation/index.md) and try the [Easing Curve Race](sims/easing-curve-race/index.md).

### What is the difference between frame rate, timing, and spacing?

**Frame rate** is the number of still images shown each second. It sets how finely time is sliced. **Timing** is how long an action takes and when it starts, including the pauses around it. **Spacing** is how far something moves from one frame to the next, which determines how the trip's distance is shared out over its duration.

The three are often confused. Raising the frame rate does not make a sluggish movement faster. It shows the same slow movement in finer slices.

**Example:** A half-second wave is a timing decision. Drawing it at 30 or 60 frames a second is a frame rate decision. Clustering the positions near the start and end, so the hand speeds up through the middle, is a spacing decision. [Chapter 3](chapters/03-principles-of-animation/index.md) covers all three, and the [Frame Rate and Jump Size Lab](sims/frame-rate-jump-lab/index.md) shows how they interact.

### Which animation principles matter most for a mascot?

The classic principles all appear in [Chapter 3](chapters/03-principles-of-animation/index.md): squash and stretch, anticipation, follow-through, overlapping action, motion arcs, secondary action, staging, exaggeration, and character appeal. For a small textbook mascot, a few do most of the work:

- **Staging** makes the idea unmistakable, including keeping everything else still
- **Anticipation** readies the viewer's eye for the main movement
- **Motion arcs** make limbs look jointed rather than sliding
- **Exaggeration** helps a gesture read on a small screen
- **Held poses** give the viewer time to read what a pose means

**Example:** Before a point to the right, the hand dips slightly left, then swings out along a curve and holds. The reader's eye follows the arc to the diagram and stays there. Test yourself with the [Name That Principle poster](sims/animation-principles-poster/index.md).

### What are the three levels of mascot animation?

They are three ways to build a talking mascot, ranked by effort:

| Level | How it works | Good for |
|---|---|---|
| Pose swap | Switch between still pictures, with small bobs, tilts, and fades | Quick promos and short tips |
| Hybrid | Keep the original picture, cover the painted mouth and eyes, and draw moving ones on top | Characters with fur, shading, or texture that is hard to trace |
| Full vector rig | Every part is an SVG shape that can move or change form | Characters used often, with many gestures |

Start low. A pose swap version of a clip takes minutes and shows whether the script and timing work before you spend a weekend on elbows.

**Example:** A furry otter with soft shading is a natural hybrid: keep the painted otter and animate only the mouth and eyelids. A flat-color robot that points and shrugs in every chapter earns a full rig. Try the [level picker](sims/animation-level-picker/index.md).

### What is SVG, and why is it used for mascots?

SVG is the web's standard plain-text format for vector graphics. A vector image describes shapes, so the browser draws it crisply at any size. A raster image, such as a PNG, is a fixed grid of colored pixels.

SVG suits a mascot because every part can stay a separate, named element. Code can rotate an arm, swap a mouth, or move a pupil without touching anything else. The files are also readable text that you can keep under version control. An HTML canvas, by comparison, remembers only painted pixels.

**Example:** A group with the id `left-arm` can be turned with a single `rotate` transform around the shoulder. The same arm inside a flattened PNG cannot be moved at all without cutting it out and repairing what was behind it. [Chapter 4](chapters/04-svg-graphics-for-characters/index.md) teaches the format, and the [viewBox explorer](sims/svg-viewbox-explorer/index.md) shows its coordinates.

### What is a character rig?

A character rig is a drawing organized so that its parts move independently and predictably. It combines separate body pieces, a **part hierarchy** that records which piece carries which, **pivot points** that pieces turn around, and pose rules. All positions are measured from the **rest pose**, the home position with nothing transformed.

In a hierarchy, children ride with parents. Turn the upper arm and the forearm and hand come with it, while the forearm can still bend at its own joint.

**Example:** To wave, rotate the upper arm at the shoulder, then rotate the forearm back and forth at the elbow. The hand needs no instructions about where to be, because its parents take it there. Once poses are stored as differences from the rest pose, one player can run many mascots. See [Chapter 7](chapters/07-rigging-a-character/index.md) and the [rig workbench](sims/rig-hierarchy-workbench/index.md).

### What is an animation loop?

An animation loop is code that runs repeatedly. Each pass works out what the character should look like now and draws one frame, usually once per screen refresh. In a browser you drive it with `requestAnimationFrame`, which calls your function just before the next repaint.

The important habit is to compute the pose from **time**, not from the previous frame. That gives frame independence, so movement takes the same real time on every device, and it lets you draw any moment directly.

**Example:** Adding 3 degrees per frame raises an arm 90 degrees in half a second at 60 frames a second, a quarter second at 120, and a full second on a struggling machine at 30. Computing the angle from elapsed time gives every reader the same half second. See [Chapter 8](chapters/08-browser-animation-javascript/index.md) and the [Great Beaver Race](sims/frame-independence-race/index.md).

### What are phonemes and visemes?

A **phoneme** is one of the smallest units of sound that can change a word into another, such as /b/ and /m/ in *bat* and *mat*. A **viseme** is a visually distinct mouth position that stands for one or more sounds that look alike. Phonemes are what you hear; visemes are what you see.

The relationship is many-to-one. English has many more phonemes than the mouth has clearly different appearances, so a small set of drawings can serve them all.

**Example:** /p/, /b/, and /m/ sound different, but all three close both lips completely, so they share one closed-mouth viseme. Say "pat," "bat," and "mat" in a mirror and the opening move looks the same. [Chapter 10](chapters/10-sounds-of-speech/index.md) covers the sounds, and [Chapter 15](chapters/15-lip-syncing/index.md) maps them to mouth shapes.

### What is the nine-shape mouth chart?

It is a standard set of mouth drawings used by many two-dimensional animators, labeled A to H plus X:

| Shape | Mouth | Main sounds |
|---|---|---|
| A | Closed, lips pressed | M, B, P |
| B | Slightly open, teeth together | Most consonants; EE |
| C | Open | EH, AE |
| D | Wide open | AA |
| E | Slightly rounded | AO, ER |
| F | Puckered | UW, W |
| G | Upper teeth on lower lip | F, V |
| H | Open, tongue raised | L |
| X | Closed and relaxed | Silence |

The letters are only labels. Shape A has nothing to do with the letter A.

**Example:** With only six shapes, you can use B in place of G, C in place of H, and A in place of X. Add G first when you have time, since teeth on the lip is the most noticeable. See [Chapter 15](chapters/15-lip-syncing/index.md).

### How does a mascot know when to move its mouth?

It follows a timing file made before publication. First you produce the voice recording. Next you find the start and end of each speech sound, either from the speech model itself or with a forced aligner. Each phoneme is then mapped to a mouth shape, and rules tidy the result into a **mouth timeline**: a list of drawings and the times by which each must arrive.

While the clip plays, the player reads the audio's current position and draws the matching shape. It does no listening and no guessing.

**Example:** For the word *map*, the timeline calls for a closed mouth slightly before the /m/ is heard, then an open shape for the vowel, then closed again for the /p/. [Chapter 14](chapters/14-timing-speech-and-gestures/index.md) covers timing, and [Chapter 15](chapters/15-lip-syncing/index.md) builds the timeline.

### What is text-to-speech?

Text-to-speech is software that turns written words into spoken audio. A modern system cleans the text, finds its sounds, plans the delivery, and produces a waveform. Neural speech models learn this from many hours of recorded talking, so they generate audio from learned patterns instead of gluing recorded fragments together.

Each step can fail in its own way: a number read oddly, a name pronounced from its spelling, or a flat delivery of an excited line. In this book, speech is generated once, when the book is built, and saved as a file. Readers never download the model.

**Example:** A local model such as Kokoro turns "Welcome to chapter one!" into an audio file on your own computer. A commercial service does the same on its servers for a fee. [Chapter 12](chapters/12-generating-speech-with-ai/index.md) compares the two approaches.

### What is forced alignment?

Forced alignment finds when each word and sound occurs in a recording when you already know what was said. It stretches the known text's phonemes along the audio, keeping them in order. An **acoustic model** estimates how likely each slice of audio is to be each sound.

It differs from speech recognition, which has to work out the words itself. Because the aligner is told the words, it never doubts your script.

**Example:** You generate "Check the hinge" with a cloned voice that reports no timing. You give PocketSphinx or the Montreal Forced Aligner the audio and that exact text, and it returns start and end times for each word and phoneme. If your script has a sentence the recording lacks, it will stretch the rest to cover the gap with complete confidence. See [Chapter 14](chapters/14-timing-speech-and-gestures/index.md).

### What is a gesture map?

A gesture map is a data list connecting words in a script to named movements, so an author can change the acting without editing code. The words that start a movement are called **gesture trigger words**, and they are chosen because their meaning can be shown, such as a greeting or a word about place or size.

Keep the map separate from the player, and be restrained. Most words should have no movement at all, because motion draws the eye whether or not it helps.

**Example:** A map might connect "hello" to a wave and "here" to a point. The player looks up when "here" is spoken in the timing file and starts the point early enough that the arm arrives on the word. [Chapter 14](chapters/14-timing-speech-and-gestures/index.md) explains the method, and the [Gesture Cue Timeline](sims/gesture-cue-timeline/index.md) lets you place one.

### What is a clip player?

A clip player is a reusable component that loads a clip, runs the clock, shows captions, and tells a character what moment to draw. It provides buttons to play, pause, stop, and mute. It knows about sound and time, while the rig knows about drawing, and messages connect them.

That separation means one player can run many mascots. In this design the character usually lives in a sandboxed iframe, and the textbook page talks to it with `postMessage` using a small, versioned set of messages.

**Example:** The page sends the framed mascot the current time of the audio; the mascot computes its mouth, eyes, and arms for that time and draws them. Swap in a different rig that follows the same rules and the player does not change. [Chapter 16](chapters/16-building-the-clip-player/index.md) builds it step by step.

### What is the opt-in playback rule?

No clip plays and no sound starts unless the reader clicks a control that plays it or has turned on auto-play in the book's preferences. Opening a page, scrolling, hovering, and moving keyboard focus do not count as asking.

Every new reader starts with auto-play off for both motion and sound. A mascot stays a still picture until played, with no blinking or waving for attention. Pause, stop, and mute stay visible during playback, captions are on by default, and only one clip plays at a time. If a preference is missing or unreadable, the book behaves as if auto-play is off.

**Example:** A student opens Chapter 3 in a silent classroom. The mascot waits, showing a Play button that says the clip has sound and how long it lasts. Nothing else happens. See [Chapter 17](chapters/17-reader-choice-accessibility/index.md).

### How does the same mascot become a promotional video?

The character, voice, and timing data are reused, and only the delivery changes. A **headless browser**, which runs without a window, draws the animation one frame at a time. A clock is stepped forward a fixed amount for each frame and a picture is saved, so even a slow computer produces a smooth film. FFmpeg then turns the pictures into a video and adds voice and music.

This works only with deterministic rendering: a given time always produces the same picture.

**Example:** At 30 frames a second, a 30-second promo is 900 saved pictures. The same scene can be laid out in portrait at 1080 × 1920 and in landscape at 1920 × 1080, with burned-in captions for viewers watching muted. See [Chapter 18](chapters/18-rendering-promotional-videos/index.md).

### What does the complete mascot workflow look like?

The workflow runs as twelve steps:

1. Prepare the seven poses and choose a master drawing
2. Generate a reference clip (optional)
3. Separate the character into parts
4. Vectorize the parts into named SVG layers
5. Rig the parts around pivot points
6. Draw mouth shapes and gesture poses
7. Write a short script
8. Synthesize the voice
9. Align the recording to get word and sound times
10. Animate from that timeline
11. Embed the clip in a page or render a video
12. Check quality, accessibility, file size, and learning value

Steps 1 to 6 happen mostly once per character, and steps 7 to 12 repeat for each clip.

**Example:** Adding a new warning clip to a finished mascot means writing a line, generating and aligning it, and testing it. No redrawing is needed. [Chapter 20](chapters/20-automation-rights-capstone/index.md) connects the steps into a repeatable build.

### What are the basic building blocks of an SVG drawing?

The SVG coordinate system starts at the top left, with x growing to the right and y growing downward. On that grid you place SVG basic shapes, such as `<rect>`, `<circle>`, `<ellipse>`, and `<polygon>`, or draw any outline with SVG paths. A path follows path commands, single letters with numbers that move the pen, draw lines or Bezier curves, and close the shape. Control points pull a curve toward themselves without necessarily lying on it.

Appearance comes from fills and strokes, with gradients for smooth color blends. SVG groups bundle shapes so they move together, layer order decides what covers what, and clip paths or SVG masks limit what shows.

**Example:** A pupil is a circle, clipped to the eye white so it never escapes. Move it earlier in the file than the white and it disappears, because later shapes paint over earlier ones. See [Chapter 4](chapters/04-svg-graphics-for-characters/index.md).

### How does a still picture become a moving character?

Animation is a series of still pictures shown quickly enough that the viewer perceives motion. Persistence of motion is the experience of seeing one continuous movement from those separate frames. Nothing on the screen actually travels.

A mascot can be animated with very few drawings. Limited animation holds poses, reuses parts, and moves only what must move. Pose-to-pose animation plans the important positions first and fills in the movement afterward. Pose swap animation goes further still and replaces one whole picture with another, with no computed movement between them.

**Example:** A tip clip can hold the neutral pose, swap to the tip pose on the key word, add a small bob, and swap back. Pose registration keeps the two pictures at the same scale and anchor, so your mascot does not leap sideways when it gets an idea. See [Chapter 3](chapters/03-principles-of-animation/index.md).

### How do AI image tools help create mascot art?

Text-to-image generation creates a picture from a written description, so the same request can give different results. Image-to-image generation starts from a picture you supply, which is far better for keeping a character consistent. Good prompt writing states what to make and within what limits, and reviewing AI output means checking the result against that request.

After generating, you use background removal to get a transparent background, image trimming to crop empty borders, segmentation masks to mark parts, and inpainting to fill what a moving part uncovers. The Segment Anything Model can propose those masks from a few clicks.

**Example:** To free Slate's arm, click it to get a mask, save the arm as its own piece, then inpaint the board behind it. Otherwise the first wave reveals a hole. See [Chapter 5](chapters/05-character-art-with-ai/index.md).

### What is a reference clip, and what is it used for?

A mascot reference clip is a short video of the master drawing speaking, made once per character with image-to-video generation. It is study material only, and the finished character contains no video.

It serves three purposes. A short piece of the soundtrack can become the reference voice sample. Video frame extraction gives still images for mouth frame selection, so each mouth drawing is traced from a moment where the character really makes that sound. Gesture frame tracing uses other frames to set arm angles and hand shapes.

**Example:** A reference clip prompt might name the character and scene, give one exact line full of M, F, and vowel sounds, ask for no music, and ask that the character stay in one place. That makes frames easy to compare. The step is optional. See [Chapter 5](chapters/05-character-art-with-ai/index.md).

### How do a mascot's eyes and hands show attention and feeling?

Blinking is a quick closing and reopening of the eyelids, and blink timing should be irregular. Gaze direction moves both pupils together, and gaze as an attention cue uses that look to guide the reader to something. An eye rig, eyelid shapes, and eyebrow expression let a few small parts suggest surprise, doubt, or concern. A head tilt suggests curiosity, and breathing motion keeps a still body from looking frozen.

Hands switch between a few hand shapes. Arm movement, pointing gestures, and a gesture library of named performances do the rest. Stress nods dip the head on emphasized syllables.

**Example:** Slate glances at a diagram, lifts one brow, then points. Gesture restraint means the next sentence gets no gesture at all. See [Chapter 9](chapters/09-eyes-hands-body-language/index.md).

### Which speech sounds matter for lip sync?

Spoken language sounds are not the same as letters, so graphemes can mislead you. Vowels are made with air flowing freely and shape the open mouth. Consonants block or narrow the air, and bilabial consonants close both lips. Diphthongs glide from one position to another within one syllable.

Syllables and word stress give speech its beat, prosody supplies the melody and pauses, and coarticulation means neighboring sounds overlap, so the mouth starts preparing the next one early.

**Example:** The word *boy* begins with closed lips and then glides through a diphthong, so the mouth moves from shut to rounded to slightly spread. Spelling gives little hint of that glide. You do not need a linguistics degree, only a mirror and some patience. See [Chapter 10](chapters/10-sounds-of-speech/index.md).

### How does a textbook page play a mascot clip?

An HTML audio element or the Web Audio API plays the voice and holds the time. Playback controls let the reader play, pause, stop, and mute, and captions show the words. Textbook page embedding usually uses iframe embedding, so the character lives in its own document. Window messaging carries a small mascot message protocol between them.

Player and rig separation keeps sound and timing apart from drawing. Lazy loading delays downloads until needed, and browser caching avoids fetching the same file twice. A self-contained clip file can instead pack character, script, timing, and audio into one HTML file.

**Example:** A chapter shows the still mascot with a Play button. The character's files are fetched once and reused by later clips on static website hosting. See [Chapter 16](chapters/16-building-the-clip-player/index.md).

### What web skills does the book build on?

It assumes HTML page structure for the content, CSS styling for appearance, and JavaScript programming for behavior. You also meet the Document Object Model, DOM events, JavaScript promises, the JSON data format, browser developer tools, command line basics, and static website hosting.

A useful distinction is build time and run time. Build time happens on the author's computer, where voices are generated and files prepared. Run time happens in the reader's browser, which only plays what was built.

**Example:** A secret API key for a speech service belongs at build time, on your computer. If it appears in page JavaScript, anyone can read it with developer tools, and soon you may be reading a bill. These topics are reviewed, not taught from zero, in [Chapter 1](chapters/01-meet-the-talking-mascot/index.md).

## Technical Detail Questions

### What is the difference between a pivot point and a transform origin?

A **pivot point** is a rigging idea: the position a moving piece turns around, placed where a real joint or hinge would be and recorded as a pair of drawing coordinates. A **transform origin** is the mechanism: the fixed point around which SVG or CSS applies a rotation or scale, which stays put while everything else moves.

In practice, you set the transform origin, or write the rotation center into the SVG transform, so that it matches the pivot recorded in your rig data.

**Example:** `rotate(30, 140, 90)` turns an element 30 degrees around the point (140, 90). If that is the shoulder, the arm swings. If it is left out, SVG turns the element around the origin of its coordinate system, and the arm orbits off toward somewhere else entirely. Test with a large angle, because a wrong pivot looks fine at 0 degrees. See [Chapter 4](chapters/04-svg-graphics-for-characters/index.md).

### What is the difference between forward and inverse kinematics?

**Forward kinematics** computes where the end of a chain of parts lands from the angles chosen at its joints, working outward from the first joint. **Inverse kinematics** works backward: you choose where the end should be, and solve for the joint angles that get it there.

Forward kinematics is simpler and always gives one answer. Inverse kinematics is handy when the target matters more than the angles, although a target may be out of reach or reachable in more than one way.

**Example:** "Rotate the shoulder 40 degrees and the elbow 20 degrees, and see where the hand ends up" is forward. "Put the fingertip on that label" is inverse, and the code must find angles that manage it, perhaps choosing between elbow up and elbow down. [Chapter 7](chapters/07-rigging-a-character/index.md) explains both.

### What is path morphing, and when does it work?

Path morphing changes one outline gradually into another by blending the corresponding numbers in two sets of SVG drawing commands. It works smoothly only when the paths match: the same commands, in the same number and order, the same winding direction, and the same starting point.

This is why tracing seven poses separately does not give you a morphable character. Each trace has different shapes with different numbers of points.

**Example:** Make each new mouth shape by duplicating the previous one and moving its points, without adding or deleting any. Then "closed" can flow into "wide open." If a morph twists through itself instead, the two paths probably run in opposite directions or start in different places. See [Chapter 7](chapters/07-rigging-a-character/index.md) and try [Morph or Muddle](sims/path-point-matcher/index.md).

### What do image tracing tools actually do?

Image tracing converts a pixel picture into vector shapes that paint roughly the same image, without knowing what the image depicts. A tracer typically reduces the colors, finds edges between regions, fits lines and curves to them, and stacks the resulting shapes.

Because it has no idea that one blob is an arm, the output is unnamed and often has too many points, small specks, and hairline seams. Treat it as a guide, then group, name, simplify, and repair.

**Example:** VTracer handles full-color artwork, while Potrace works on black-and-white images and produces very smooth curves. A small source picture should be enlarged first so the tracer has more pixels to judge edges by. [Chapter 6](chapters/06-tracing-pictures-to-paths/index.md) compares the tools and methods, and the [Method picker](sims/tracing-method-picker/index.md) helps you choose.

### What is the difference between sample rate, bit depth, and bit rate?

**Sample rate** is how many measurements of the sound are taken each second. It limits the highest frequency a recording can hold to just under half that number. **Bit depth** is the number of bits in each measurement, which sets how quiet the added hiss is. **Bit rate** is how many bits each second of *compressed* audio uses, which directly determines file size.

The first two describe the uncompressed recording. The third describes what you ship.

**Example:** For speech, the book works with 24 kHz, 16-bit, mono WAV files, then compresses once at the end to Opus at about 24 kbps. At that bit rate, 30 seconds of speech is about 90 KB. [Chapter 11](chapters/11-digital-audio-basics/index.md) explains each setting, and the [Glossary](glossary.md) gives short definitions.

### Which audio format should I use for mascot speech?

Work in uncompressed WAV while you edit, and compress once at the end. Opus is a modern, royalty-free format that keeps speech clear at very low data rates, and about 24 kbps is the book's starting point. MP3 and AAC are widely supported alternatives; AAC usually sounds better at the same rate and is the usual choice inside MP4 video.

Do not trust the number alone. Listen to your own voice at several bit rates, without knowing which is which.

**Example:** "Hello, moon" sounds fine at almost any setting. Hissing consonants fall apart first, so audition a line such as "Six frogs sit still" and let the frogs decide. Also finish all trimming *before* you measure word times, because cutting the file later shifts every one. See [Chapter 11](chapters/11-digital-audio-basics/index.md).

### What is loudness, and why measure it in LUFS?

Loudness is how strong a sound seems to a listener. It depends on average energy over time and on the ear's sensitivity more than on the highest instant. A **peak** is that highest instant, and exceeding the digital ceiling causes clipping, a harsh crackle.

LUFS is the scale for perceived level relative to the digital maximum, where one unit of difference equals one decibel. Matching clips by LUFS keeps one greeting from whispering while the next one shouts.

**Example:** Video sites commonly adjust uploads toward −14 LUFS with true peaks no higher than about −1.5 dBTP, so a promo mixed to those targets arrives close to how you intended. Within a book, choose one level and apply it to every clip. [Chapter 11](chapters/11-digital-audio-basics/index.md) shows how to do it with FFmpeg.

### What are ARPAbet and IPA?

Both are ways of writing down speech sounds, because spelling is a poor guide to them. The **International Phonetic Alphabet (IPA)** has one symbol for each speech sound across all languages, and dictionaries often use it. **ARPAbet** writes English sounds with one or two ordinary capital letters each, and adds a digit to every vowel to mark stress, which makes it easy to type and to process in code.

**Example:** The word *hello* can be written in ARPAbet as `HH AH0 L OW1`. The 1 shows that the second syllable carries the main stress, and the 0 shows that the first is unstressed. A pronunciation dictionary lists words with sounds like these, and grapheme-to-phoneme conversion predicts them for words that are not listed. See [Chapter 10](chapters/10-sounds-of-speech/index.md).

### What is the difference between a preset voice, a cloned voice, and an original voice?

A **preset voice** ships with a speech system and is chosen by name. It needs no recording and no setup, but other projects may sound the same. A **cloned voice** makes a model speak like the voice in a supplied sample, now possible from a few seconds of audio. An **original voice** is designed from a description, so that no real person is imitated.

Cloning is a technique and originality is about whose voice it is, so the two can combine: design an original voice once, save a sample, and clone that sample for every later line.

**Example:** Kokoro's presets are a quick way to test a script. For a mascot that must sound like nobody else, describe its age, pitch, pace, and energy, create a sample, and reuse it. See [Chapter 13](chapters/13-a-voice-for-each-mascot/index.md).

### How are Kokoro, Piper, and Chatterbox Turbo different?

All three generate speech on your own computer.

| Model | Strength | Keep in mind |
|---|---|---|
| Kokoro | Small (about 82 million parameters), Apache-2.0, preset voices, reports its own word timing | You choose a preset rather than supplying a voice |
| Piper | Very light, runs offline on modest hardware | Engine is GPL-3.0; voices are licensed separately |
| Chatterbox Turbo | Speaks in the voice of a sample, MIT, supports sound tags such as `[laugh]` | English only, gives no timing, watermarks output |

**Example:** Choose Kokoro when a preset voice is good enough, since it also saves you the alignment step. Choose Chatterbox Turbo when the mascot needs its own voice, then run a forced aligner on the saved recording. Check licenses again before you publish. See [Chapter 12](chapters/12-generating-speech-with-ai/index.md) and [Chapter 13](chapters/13-a-voice-for-each-mascot/index.md).

### What is in a clip timing file?

A clip timing file is a structured record, in JSON, of everything the player needs to know about one line of speech: the caption text, the words, the speech sounds, and the start and end time of each, usually in milliseconds from the start of the audio.

It describes the speech, not the character. That means any mascot can perform it, and any tool that writes the agreed structure can feed the same player.

**Example:** For the line "Look here," the file holds the caption, a start and end time for *Look* and for *here*, and a list of phonemes with their own times. The player uses words to start gestures and phonemes to choose mouth shapes. If you trim the audio afterward, regenerate the file, because every time in it is measured from the original start. See [Chapter 14](chapters/14-timing-speech-and-gestures/index.md).

### What are the ways to get word and sound times?

The book compares four:

| Method | Needs the script? | Gives phonemes? | Typical use |
|---|---|---|---|
| Model-reported times | Yes | Some models | Kokoro clips |
| Forced alignment | Yes, exact | Yes | Cloned voices and human recordings |
| Speech recognition | No | Usually not | Interviews and checking takes |
| Spelling-based estimate | Yes | No | Drafts and emergencies |

Words are enough for triggering gestures. Phonemes are needed for mouth shapes.

**Example:** If your speech model already planned how long each sound lasts, use its times. If you generated the line with a model that returns only audio, align it. Sharing the duration among words by letter count is a last resort: *queue* has five letters and very little to say for itself. [Chapter 14](chapters/14-timing-speech-and-gestures/index.md) explains how to check accuracy, and the [timing method chooser](sims/timing-method-chooser/index.md) helps you pick.

### Why does the player read time from the audio?

Because the sound is what the reader hears, so it is the only clock that matters. Audio clock synchronization means every animation time comes from the playing audio's own position, never from a frame count or a separate timer.

A separate timer drifts. It keeps running while the audio stalls, and it does not know that the reader pressed pause or that a slow laptop skipped frames. Reading the audio's position fixes all of these at once.

**Example:** On each animation frame, the player reads `audio.currentTime` and asks the rig to draw that moment. If the network stalls for a second, the time stops advancing and the mouth waits politely. A player that counted frames would keep chatting in silence, then finish early or late. [Chapter 16](chapters/16-building-the-clip-player/index.md) shows the code.

### What is a sandboxed iframe, and why put a mascot in one?

An iframe shows one web page inside another. The mascot then lives in its own document, safe from the textbook page's styles and identifiers. The `sandbox` attribute removes nearly all of the framed page's powers and grants back only those you list.

The two sides communicate with `postMessage`. Each should check who sent every message.

Be careful with permissions: for a page served from your own site, do not combine `allow-scripts` with `allow-same-origin`, because together they let the framed page remove its own sandbox. Use `allow-scripts` alone and send the mascot what it needs.

**Example:** A sandboxed mascot cannot use the site's cookies, so the textbook page reads the reader's preferences and passes them in by message. See [Chapter 16](chapters/16-building-the-clip-player/index.md).

### How are reader preferences stored?

The book-wide preferences panel saves four settings in first-party cookies: mascot animation, mascot sound, captions, and how long to remember the choices. Motion and sound are separate. The cookies hold only the settings, with no name, identifier, or reading history.

Session cookies are the default, so one student's auto-play choice is less likely to surprise the next person on a shared computer. The reader can choose to remember choices on the device, and a Reset button is provided. The cookie path is limited to the folder where that copy of the book is deployed, and its name includes a short book ID.

**Example:** A biology book at `/biology/` and a physics book at `/physics/` on one server keep separate settings, so turning sound on in one leaves the other quiet. See [Chapter 17](chapters/17-reader-choice-accessibility/index.md) and the [Glossary](glossary.md).

### What are the WCAG rules for audio and movement?

Two success criteria matter especially. **1.4.2 Audio Control** requires a way to pause, stop, or separately adjust the volume of any sound that plays automatically for more than 3 seconds. **2.2.2 Pause, Stop, Hide** requires a way to pause, stop, or hide movement that starts automatically, lasts more than 5 seconds, and sits beside other content.

This book's opt-in rule is stricter: nothing starts unless the reader asks. You should also respect the reduced motion preference, support the keyboard and screen readers, and provide captions and transcripts.

**Example:** A device set to reduce motion keeps automatic animation off even for a reader who has opted in, while the Play button still works. [Chapter 17](chapters/17-reader-choice-accessibility/index.md) walks through the checks, and these two criteria are only part of full accessibility conformance.

### How do I compare the automatic tracing tools and methods?

The VTracer tool is open source and handles full-color artwork. The Potrace tool traces black-and-white images into very smooth curves. The Trazor tool traces color in a cutout mode that fits each shared edge once. Commercial vectorizers can give smoother results for a fee. AI-generated SVG has named groups, but its coordinates are chosen without seeing the rendered picture.

The alternatives are guided hand tracing in the Inkscape editor and agent-drawn vector shapes checked by camera lucida tracing, which keeps the original in view. A tracing method comparison weighs likeness, file size, ease of rigging, and effort.

**Example:** For flat art, run VTracer to get measurements, then redraw each part by name. Image upscaling first gives the tracer more pixels to work with. See [Chapter 6](chapters/06-tracing-pictures-to-paths/index.md).

### What happens inside a tracer?

Color quantization reduces the picture to a few flat colors. Edge detection finds where one region ends and another begins. Corner detection decides which bends are sharp on purpose, and curve fitting replaces jagged pixel boundaries with lines and curves. Some code uses Catmull-Rom splines, which pass through every supplied point and are converted to cubic curves.

The shapes are then arranged as stacked and cutout layers. Speckle removal drops tiny patches, path simplification reduces the path point count, and SVG optimization trims decimals and editor notes. Path winding direction records which way an outline travels.

**Example:** A tracer given a slightly blurry orange shoe may find three oranges and draw three shapes. An exact palette turns them back into one shoe. See [Chapter 6](chapters/06-tracing-pictures-to-paths/index.md).

### How are poses and shape changes stored in a rig?

A rig data format describes parts, parents, pivot points, limits, and poses, while the shapes stay in the drawing. The rest pose is the home position. Pose deltas record only what differs from it, and a pose library collects them under names. Rig naming conventions let code guess an identifier correctly.

Most parts move by parent-child transforms and joints, with hidden joint overlap covering gaps and rig draw order deciding what is in front. When a shape must bend, you can use shape-based deformation between stored drawings, bone-based deformation with weighted segments, or matching path points for morphing.

**Example:** A "tip" pose might list only a raised arm and a tilted head. Everything unlisted stays at rest. See [Chapter 7](chapters/07-rigging-a-character/index.md).

### Which browser animation technique should I use?

Use CSS keyframe animation or CSS transitions for simple declared motion. The Web Animations API runs keyframes from JavaScript and returns an object you can pause and seek. For a rig driven by speech, time-based drawing is the strongest fit: one function takes a time and returns the whole pose, using linear interpolation and easing functions.

Spring motion overshoots and settles naturally, path morphing changes outlines, and state machines keep track of conditions such as idle and speaking. Animation libraries, including the Anime.js library, GSAP library, and Rive editor runtimes, save effort but add download size.

**Example:** A button that fades when pressed is a CSS transition. A mouth locked to audio is time-based drawing. Check animation performance on a modest laptop either way. See [Chapter 8](chapters/08-browser-animation-javascript/index.md).

### How do I direct the delivery of a synthetic voice?

Start with the words and punctuation, then adjust settings. Speaking rate sets how fast the voice talks and helps you predict a clip's length. Voice emotion comes from pitch, pace, loudness, and pauses together. Pronunciation control covers rewording, respelling, phonemes, and lexicons, and Speech Markup Language adds instructions such as pauses in engines that support it.

Some models accept vocal sound tags such as `[laugh]`. Because results vary, make multiple voice takes and save the best one. Writing for the ear does more than any slider.

**Example:** "Wait. Look at the hinge." sounds far more deliberate than one long sentence with the same words. Remove sound tags from the text you give an aligner, or it will hunt for someone saying "chuckle." See [Chapter 12](chapters/12-generating-speech-with-ai/index.md).

### How do I clean up and convert a voice recording?

A waveform shows sound over time, which makes problems easy to spot. Remove steady background noise where you can, use silence trimming at the start and end, and check audio peaks and clipping. Set loudness in loudness units (LUFS). Keep speech in mono, because audio channels double the data in stereo.

Work in uncompressed audio and apply lossy audio compression only once, at the end. The audio bit rate sets the file size. FFmpeg audio conversion can inspect, trim, level, and re-encode from the command line, producing the Opus audio format or MP3 and AAC formats.

**Example:** Speech bit rate selection means listening blind to one demanding line at several rates and keeping the smallest that still sounds clear. See [Chapter 11](chapters/11-digital-audio-basics/index.md).

### What rules turn phonemes into a believable mouth?

Phoneme-to-viseme mapping picks a mouth category for each sound, and mouth shapes are your character's drawings of those categories. Mouth layers stack the dark interior, tongue and teeth layers, and lips. Jaw movement follows how open each sound is.

Then timing rules apply. Minimum shape duration stops flicker, mouth lead time starts the movement slightly before the sound (the example characters lead by 45 to 80 milliseconds), silence mouth closing returns to the rest mouth in real pauses, and mouth shape blending smooths changes between two drawings. The lip closure rule outranks blending.

**Example:** If a phoneme starts at 500 ms and the lead is 60 ms, its shape arrives by 440 ms. The finished list is the mouth timeline. See [Chapter 15](chapters/15-lip-syncing/index.md).

### What are video codecs and containers?

Video codecs are methods for compressing moving pictures, mostly by storing full images occasionally and the changes in between. Video containers are file formats, such as `.mp4` and `.webm`, that hold picture, sound, and caption streams and keep them aligned. The codec is how the content is squeezed; the container is the box it travels in.

For broad playback, the book uses H.264 video with AAC audio in an MP4 file. FFmpeg video encoding builds it from frame-by-frame capture output.

**Example:** You render numbered PNG files, encode them into a silent video, then join voice and ducked music in a second step. Changing the music then does not require rendering the pictures again. A contact sheet lets you check many frames at a glance. See [Chapter 18](chapters/18-rendering-promotional-videos/index.md).

## Common Challenge Questions

### Why does my mascot's arm fly off when I rotate it?

The pivot is almost certainly in the wrong place. A rotation turns every point around one center. If that center is at the corner of the drawing or the middle of the arm, the arm orbits or slides instead of swinging from the shoulder.

Fix it in this order:

- Draw a small dot at the pivot while you debug, and move it onto the joint
- Set the rotation center or transform origin to those coordinates
- Check that the arm is in the right place in the part hierarchy, so the forearm and hand are its children
- Remember that in SVG, y increases *downward*

**Example:** Test at 90 degrees, not 5. A slightly wrong pivot hides at small angles and confesses immediately at large ones. If a gap opens at the joint instead, add rounded hidden overlap under the neighboring part. Try [Find the Pivot](sims/svg-pivot-finder/index.md) and read [Chapter 7](chapters/07-rigging-a-character/index.md).

### Why is my mascot's mouth open on M, B, or P?

These bilabial consonants require both lips to close completely, and a gap of even a couple of pixels reads as a mistake. Three things commonly cause it:

- **Blending** eats the short closed moment from both sides
- **Loudness-driven mouths** open on any loud sound, and /m/ is loud enough to fool them
- **The closed drawing** itself leaves a small gap

The fix is the lip closure rule: show a fully shut mouth for every *M*, *B*, and *P* for at least one displayed frame, and let nothing override it. Hold the closed shape first, then blend. Drive the mouth from phonemes rather than volume.

**Example:** Step through "Bouncing beavers blow big bubbles" frame by frame. Every *B* should show shut lips at least once. If the frames never do, check the blend window before you redraw anything. See [Chapter 15](chapters/15-lip-syncing/index.md).

### My lip sync is off. How do I find the cause?

Look at the *pattern* of the error before changing anything. Compare the first word, the last word, and one *M*, *B*, or *P*.

| What you see | Likely link |
|---|---|
| Wrong by the same amount throughout | Offset from trimming, or a lead applied twice |
| Fine at first, steadily worse | A frame counter, timer, or wrong sample rate |
| Good timing, wrong shapes | Phoneme mapping, or the wrong text was aligned |
| Right shapes, open lips on *M* | Drawing or blending |
| Correct in one browser only | Playback or output delay |
| Nothing moves | Messages between page and mascot |

**Example:** A 10-second clip that starts well and ends 0.9 seconds late is drifting. A ratio of 10.9 to 10 is close to 48 to 44.1, which points to a file recorded at one sample rate and timed as another. Practice with [Chapter 16](chapters/16-building-the-clip-player/index.md).

### Why does my mouth animation flicker or chatter?

Usually the shapes are changing faster than anyone can read them, or the mouth is closing in every tiny gap between words. Natural speech has many very short sounds, and drawing each one faithfully produces a mouth that looks like it is shivering.

Three rules calm it down:

- Give each shape a minimum duration of about 70 milliseconds
- Close the mouth only during real pauses, ignoring tiny gaps between words
- Blend between two shapes at a time, never more

The one exception to any tidying is lip closure: *M*, *B*, and *P* must still be seen.

**Example:** A burst of consonants such as the *st* in "stop" may not need two separate drawings. Keep the one that matters visually and drop the one that would flash by. [Chapter 15](chapters/15-lip-syncing/index.md) builds the timeline rules, and the [mouth timeline repair sim](sims/mouth-timeline-repair/index.md) lets you practice.

### Why does the speech model mispronounce some words?

The model is predicting sounds from spelling, and English spelling is an unreliable witness. Common troublemakers are acronyms, names, technical terms, heteronyms (same spelling, different sound), numbers, symbols, and code.

Try the simplest fix first:

1. Reword the sentence
2. Respell the word the way it should sound, in the text sent to the voice only
3. Supply phonemes or a lexicon entry, where the model supports it
4. Use speech markup such as SSML, where the engine supports it

Keep the caption spelled correctly, whatever you feed the voice.

**Example:** "SQL" may come out as letters or as "sequel." Decide which your readers expect, write that into the script for the voice, and listen to the take. [Chapter 10](chapters/10-sounds-of-speech/index.md) explains why this happens, and the [pronunciation spotter](sims/pronunciation-trouble-spotter/index.md) helps you predict trouble.

### Why will the sound not play even though the reader turned on auto-play?

Browsers have their own autoplay policy, which restricts sound on a page before the reader has interacted with it. The details vary between browsers and change over time, and a preference stored by your book cannot override them.

The right response is **autoplay fallback**: if playback is refused, show the ordinary Play button. Do not try to work around the block.

Also check that the reader's preferences arrived at all. Cookies may be blocked when a learning management system shows the book inside a frame from another site, and then the quiet defaults apply.

**Example:** In code, calling `audio.play()` returns a promise. If it rejects, catch the failure, leave the mascot still, and show Play with the clip's length. The reader clicks once and everyone is happy, including the browser. See [Chapter 17](chapters/17-reader-choice-accessibility/index.md).

### Why does my mascot work on my computer but vanish after publishing?

The usual culprit is a path that assumed one web address. A book may be deployed on a school server, a public site, or a folder beside other books, so the player must find the book's location when the page loads and never contain a fixed address.

Check for:

- Links that begin with a slash, which point to the server's root, not your book
- A hard-coded domain or repository name in the player or stored settings
- Differences in capital letters in file names
- A sandboxed frame that a server refuses to give separate files to, which a self-contained clip file avoids

**Example:** Before publishing, copy the built site into a folder with a strange name, such as `test-books/week 3/`, and serve it from there. If the mascot still talks, your paths are relative. See [Chapter 16](chapters/16-building-the-clip-player/index.md).

### Why does the traced SVG have thousands of points and odd gaps?

The tracer followed the pixels, including their jagged edges, soft shading, and compression noise. It also fits each side of a shared border separately, which leaves hairline seams.

Work through the cleanup in order:

- Start from flat-color art with clear outlines, enlarged if it is small
- Reduce colors to an exact palette and remove speckles
- Simplify paths within a tolerance, checking the likeness
- Stack complete shapes rather than fitting them side by side, or use a tracer that shares edges
- Redraw the important parts over the trace

**Example:** A good point sits where the outline changes character, such as a corner or the top of a curve. A point in the middle of a smooth stretch is an extra with no lines. [Chapter 6](chapters/06-tracing-pictures-to-paths/index.md) covers the repair, and [Points Versus Potato](sims/path-simplification-lab/index.md) shows how far you can simplify before your mascot becomes a vegetable.

### Why does the character look different in every AI-generated pose?

Image generators start from random noise and have no memory of your character, so proportions, colors, and features drift. You keep consistency by giving the tool more to hold on to and by checking each result.

- Write a character reference sheet and supply it with the request
- Use image-to-image generation from an approved picture instead of text alone
- State what must stay the same, not only what should change
- Change one instruction at a time, so you know which edit helped
- Compare against a checklist before accepting

**Example:** "The same character, now waving. Keep the body shape, colors, hinge on the left, and orange shoes exactly as shown" gives far better results than "a waving clapperboard." Do not accept the tool's claim that it complied; count the fingers yourself. See [Chapter 5](chapters/05-character-art-with-ai/index.md).

### Why does a white halo appear around my cut-out character?

Pixels along the outline are partly transparent, and they still carry some color from the old background. On a white page the fringe is invisible. On a dark page it glows.

To fix it, apply edge color cleanup, which restores the outline's true hue in those partly transparent pixels. Better still, generate the art on a plain background that contrasts with every color in the character, so that background removal has an easier job. Keep the original picture, because a removal model can also bite chunks out of parts that resemble the background.

**Example:** View every cutout on both a white and a near-black background before tracing it. Readers using dark mode will certainly do the second test for you. The [Halo Hunter](sims/edge-halo-hunter/index.md) lets you practice finding fringes, and [Chapter 5](chapters/05-character-art-with-ai/index.md) explains the cleanup.

### Why do my gestures look late or get cut off?

A gesture has a moment that carries its meaning, such as the instant a pointing arm arrives. If you start the movement *on* the word, that moment comes after it. Subtract the time from the gesture's start to its stroke from the word's time, which gives the gesture lead time.

Cut-offs happen when two movements want the same arm at once. Collision rules settle it: the book's starting rule is to let the first one win, and to use fewer gestures.

**Example:** If a point reaches its target 0.4 seconds after it begins and *here* is spoken at 2.0 seconds, start the point at 1.6 seconds. A point arriving after "here" looks as though the mascot just remembered where here was. See [Chapter 14](chapters/14-timing-speech-and-gestures/index.md) and the [gesture collision lab](sims/gesture-collision-lab/index.md).

### Why does my mascot look robotic or restless?

A robotic mascot usually moves at constant speed, blinks like a metronome, or freezes completely between lines. A restless one moves too much, too often.

For more life during a clip, use easing, curved arm paths, a slight breathing motion, small head tilts, and blinks at irregular gaps of roughly 2 to 6 seconds. For more calm, halve the movement of eyes and brows, and give most words no gesture. Idle motion should run only while a clip plays and stop on pause, stop, and end.

**Example:** A 1 percent breath on a character 200 pixels tall changes its height by 2 pixels, enough to notice over a few seconds without pulling the eye from a sentence. Tune it in the [Idle Motion Tuning Bench](sims/idle-motion-bench/index.md) and read [Chapter 9](chapters/09-eyes-hands-body-language/index.md).

### What should I do when a tool cuts away part of my character or draws it wrong?

AI drawing errors include wrong finger counts, mirrored features, merged shapes, stray text, and fake transparency. Background removal can also bite a chunk from a pale part that matches the background.

Catch problems early, because each later stage makes them costlier. Regenerate on a contrasting background, fix one prompt instruction at a time, or repair from the original picture, which you should always keep. Art that merges an arm into the body lacks limb separation, so ask for visible space. Clear outlines and a flat color art style make every later step easier.

**Example:** A cream hand on a white background disappears after cutting out. Ask for a plain green background that no part of the character uses, and run the removal again. See [Chapter 5](chapters/05-character-art-with-ai/index.md).

### Why do the reader's settings disappear between visits or pages?

Several things are working as designed or as browsers dictate. Session cookies are discarded when the browsing session ends, and they are the default. Persistent cookies last longer only if the reader chooses to be remembered. Some browsers limit the life of browser cookies set by JavaScript, and embedded cookie limits can block them when the book sits in a frame from another site.

If settings vanish from page to page, check the cookie path and lifetime. Without an explicit path, a setting may apply to only one folder.

**Example:** A reader turns captions off in Chapter 1 and finds them back on in Chapter 2. The path was probably left out. Whatever happens, the quiet default settings apply, which is the safe failure. See [Chapter 17](chapters/17-reader-choice-accessibility/index.md).

### Why are my word or sound times wrong?

The usual cause is a mismatch between the script and the recording. A forced aligner trusts your script, so a missing sentence, an unexpanded number, or a sound tag stretches everything around it. Trimming the audio after timing shifts every value.

Check alignment accuracy by marking about 20 words by hand and comparing. Errors that all lean one way can be fixed with one offset; scattered errors cannot. Speech recognition timing may transcribe the wrong words, and spelling-based timing is only an estimate.

**Example:** Look for word timestamps lasting over a second or under 30 milliseconds. Those are where the script and the recording disagree, so fix the text and run the PocketSphinx aligner or Montreal Forced Aligner again. See [Chapter 14](chapters/14-timing-speech-and-gestures/index.md).

## Best Practice Questions

### How do I write a good script for a mascot clip?

Write for the ear. A listener hears the line once, in order, and cannot look back. Give each clip one job, use short, familiar, conversational sentences, and tell the reader where to look if there is something to see. A useful shape is a hook, a point, and a handoff back to the page.

Add something the page does not already say. A summary of key words, a pointer to a diagram, or a question is worth hearing. A reading of the paragraph above is not.

**Example:** Instead of "In the following diagram, it can be observed that the pivot is located at the shoulder," say "Find the shoulder. That little dot is where the arm turns. Now drag it and watch." Read your draft aloud before generating it. See [Chapter 12](chapters/12-generating-speech-with-ai/index.md).

### How many animated clips should a chapter have?

As a starting rule, plan no more than one to three short clips per chapter, and keep every other mascot appearance still. This is a design judgment, not a research result, so adjust it after testing with readers.

The reasons are cost to attention. Novelty fades with repetition, interesting extras can distract, and each clip in a shared room may disturb someone. Choose moments where the movement or sound does real work.

**Example:** A chapter might animate a welcome and one explanation that points at a diagram, while its tips and celebration stay as still poses. If a clip would not be missed, cut it. The text must always teach everything without it, so a reader who never presses Play loses nothing essential. See [Chapter 2](chapters/02-learning-research/index.md) and [Chapter 17](chapters/17-reader-choice-accessibility/index.md).

### Which animation level should I choose for my mascot?

Choose the lowest level that does the job your clips need, then move up only when you have a reason.

Ask three questions. Does the character need gestures that bend or change shape? Can its art be traced faithfully? Will it be used often enough to repay the work?

- Few short clips with no mouth detail: **pose swap**
- Textured or shaded art that needs speech: **hybrid**
- Flat art, frequent use, and many gestures: **full vector rig**

**Example:** You have a shaded watercolor owl and three clips to make. A hybrid keeps the owl looking like itself, with a drawn beak and eyelids on top. Tracing it into a full rig would cost a great deal and might lose what readers like. Build a pose swap draft first to test the script. See [Chapter 3](chapters/03-principles-of-animation/index.md).

### How should I prepare art so that it is easy to animate?

Ask for animation-ready art from the start. Use flat colors, clear outlines of even thickness, limbs separated from the body with visible space, an uncovered face, and a truly transparent background. Approve one **master drawing** and measure every part, pivot, and gesture against it.

Then give each moving part its own meaningful name, add hidden overlap at joints, and paint in the areas that a moving part will uncover.

**Example:** A mascot drawn with its hand resting on its cheek looks charming and rigs badly, because moving the hand leaves a hole in the face. A version with arms held slightly away from the body costs one extra prompt today and saves a redraw later. Build yours in the [prompt builder](sims/mascot-prompt-builder/index.md) and read [Chapter 5](chapters/05-character-art-with-ai/index.md).

### How do I choose between an open-source and a commercial tool?

Ask the same five questions for each step:

1. Does an open-source tool reach acceptable quality for this character?
2. How much repair time would the paid tool save?
3. Does its license allow use in a free textbook *and* in a promotional video?
4. Can the result be saved so the published page does not depend on the service?
5. Can the step be repeated next year if the price, model, or company changes?

Also remember that free is not the same as open source. Some libraries cost nothing but remain proprietary, under their maker's terms.

**Example:** A paid voice service that lets you download audio you may reuse can be a sound choice. A tool whose output only plays from its own servers fails question four, however lovely it sounds. See [Chapter 20](chapters/20-automation-rights-capstone/index.md).

### How do I keep file sizes small?

Set a size budget before building, and check it every time the files are produced. Then work on the largest items first:

- Download the character once and reuse it for every clip
- Keep paths simple and optimize the SVG without removing the IDs your rig uses
- Compress speech once, to about 24 kbps Opus
- Keep videos out of the book and its Git repository
- Load mascot files lazily and let the browser cache them
- Serve text files with compression

**Example:** The capstone allows a character under 200 KB compressed and under 50 KB per textbook clip. If a clip is over, its audio is the first place to look: shorten the line before lowering the bit rate. Try the [speech file size budget](sims/speech-file-size-budget/index.md) and read [Chapter 19](chapters/19-testing-quality-and-learning/index.md).

### How should I handle sound in a classroom?

Assume your sound is never private. Keep it off until a reader asks, caption every clip, and make each one understandable silently.

| Setting | Suggested use |
|---|---|
| Whole class, teacher's screen | The teacher presses Play once for everyone |
| Silent reading or individual work | Sound off with captions, or headphones if allowed |
| Computer lab | Headphones, with sound started by a click |
| Small groups | One device per group at low volume, or captions only |
| Home study | The reader's choice, including auto-play |

Headphones help but do not solve the problem. Some schools forbid them, some students lack them, and a web page cannot reliably tell whether they are plugged in. Noise can be especially disruptive for some groups of children. See [Chapter 17](chapters/17-reader-choice-accessibility/index.md).

### How do I respect consent and disclosure when using AI voices?

Never clone a real person's voice without their clear permission, covering the intended use, how long it lasts, whether new lines may be made, how to withdraw, and any credit or payment. An original designed voice avoids imitating anyone.

Tell your audience the speech is AI-generated, in plain words where they will notice. Leave audio watermarks in place; they help software detect synthetic sound, while disclosure helps people. Check the terms of each model and service, because code, weights, and voices can be licensed differently.

**Example:** A line under the Play button reading "Voice generated with AI" costs a few words. Borrowing a colleague's voice "just for the demo" needs their written agreement first, however cute the mouth is. See [Chapter 13](chapters/13-a-voice-for-each-mascot/index.md).

### How do I review a clip before releasing it?

Run the same short check every time, so that you catch problems rather than admiring your work.

1. Watch at full speed with sound: does it feel like one act?
2. Watch muted: does every gesture still mean something, and do captions tell the story?
3. Step through frame by frame: do lips close on *M*, *B*, and *P*?
4. Check size against the budget
5. Operate it with the keyboard only and with a screen reader
6. Confirm that nothing moves or sounds until requested

Let automated tests guard the parts a machine can judge, such as silence on page load and file size.

**Example:** After writing a test, break the player on purpose. A test that still passes is a cardboard cutout of a guard. See [Chapter 19](chapters/19-testing-quality-and-learning/index.md).

### How can I test whether my mascot helps students learn?

Compare groups who differ in one planned way. A useful design has three: a still picture, a still picture with voice, and an animated character with voice, all using the same lesson. That separates the effect of the voice from the effect of the movement. Assign learners at random, write the plan first, and measure both retention and transfer.

Be realistic about size. A rough rule is 16 divided by the effect size squared learners per group: about 64 for a medium effect of 0.5, and 400 for a small effect of 0.2.

**Example:** With 30 students you cannot settle a small gain, but think-aloud testing can reveal that nobody noticed the Play button. Collect as little student data as possible and get the required approval and permission. See [Chapter 19](chapters/19-testing-quality-and-learning/index.md).

### How do I rebuild clips without redoing everything?

Keep a batch manifest, an editable list of every clip and its settings, separate from the build script. For each clip, compute a fingerprint (a hash) of everything that affects the sound: the text, voice, model, and settings. Name the saved audio after it. If a file with that name exists, reuse it; otherwise generate it.

Keep the source files in Git, and keep large outputs such as videos and voice caches out, backed up elsewhere.

**Example:** You fix one typo in one of 60 lines. That line gets a new fingerprint, so only it is regenerated and realigned, and the other 59 are reused. This matters because a speech model may give a slightly different performance on each run. See [Chapter 20](chapters/20-automation-rights-capstone/index.md).

### How do I plan a thirty-second promo?

Give the promo one job: making the viewer want to try one thing. Write a thirty-second script of at most about 75 words, preferably 60 to 70. Put an opening hook in the first two or three seconds, then build promo storyboards, one row per scene with the line, picture, and on-screen text.

Design for a muted phone. Use burned-in captions, keep important items inside safe layout areas, and plan both portrait and landscape formats. Add background music with music ducking under speech, and mix toward online loudness targets.

**Example:** A mascot-narrated promo opens with the character's arm sweeping a diagram into view, not with a title card. Finish with a clear video title and description before video publishing. See [Chapter 18](chapters/18-rendering-promotional-videos/index.md).

### How can I decide whether a particular moment should be animated at all?

Start from learning goals: say what the reader should be able to do afterward. Then ask the "when to animate" decision questions, beginning with the still mascot and making motion and voice earn their place. Consider cognitive load, audience fit, and the book's mascot placement rules.

Watch for the seductive details effect, where interesting but irrelevant material lowers learning, and the novelty effect, where early excitement fades. The coherence principle says to cut what does not serve the goal, and the segmenting principle favors short, learner-paced pieces.

**Example:** "After this clip, the reader can find the pivot on an arm" justifies a pointing clip. "After this clip, the reader has seen a dance" does not. Voice-only narration may be the better middle choice. See [Chapter 2](chapters/02-learning-research/index.md).

### What should I check for accessibility before publishing?

Digital accessibility means people with disabilities can use what you made. Check keyboard access with Tab and Space, and screen reader support through clearly named controls. Provide clip transcripts and captions, honor the reduced motion preference, and keep separate motion and sound settings. WCAG Audio Control and WCAG Pause Stop Hide set minimum requirements.

Apply the text completeness rule: the page teaches everything needed without the clip. Read-aloud support can help readers who choose it.

**Example:** Make three passes over a page: one with no mouse, one with no sound, and one with a screen reader and your eyes closed. The book puts this at about fifteen minutes, and it finds most of what is wrong. See [Chapter 17](chapters/17-reader-choice-accessibility/index.md).

### What should I keep so a mascot can be rebuilt later?

Keep a mascot source package: one folder with the artwork, rig, voice sample, prompts, and credits. Put source files under Git version control, and list large files outside Git in `.gitignore` while backing them up elsewhere. Build scripts turn sources into finished files, batch manifests list what to produce, and text hashing lets you regenerate changed clips only.

Record model names, versions, and terms. A hosted service can change or close, but your book carries on.

**Example:** A year later you want a new warning clip in the same voice. With the saved sample, settings, and manifest, it takes one new line. Without them, your mascot may return sounding like a different clapperboard. See [Chapter 20](chapters/20-automation-rights-capstone/index.md).

## Advanced Topic Questions

### How would I design one player that runs a whole cast of mascots?

Separate what is shared from what belongs to a character. The player handles audio, time, captions, controls, and preferences. Each mascot supplies artwork, a rig data file, poses, mouth shapes, a gesture map, and a voice sample. They agree on naming conventions, a rig data format, a clip timing format, and a small versioned message protocol.

A manifest then lists every clip with its character, so one build serves the whole cast.

**Example:** A new beaver mascot joins. You add its source package, including a mouth set adapted for buck teeth and a gesture library suited to its personality, and add its lines to the manifest. The player code does not change. If you find yourself writing `if (mascot === 'beaver')` in it, the difference probably belongs in the rig data. See [Chapter 20](chapters/20-automation-rights-capstone/index.md).

### How should I adapt lip sync to a beak, muzzle, or robot screen?

Keep the visual landmarks and change the anatomy. Viewers need to see closed for *M*, *B*, and *P*, open for wide vowels, rounded for sounds such as "oo," and, where the face allows, teeth on lip for *F* and *V*. Decide what each landmark looks like on your character, then map phonemes to those drawings.

**Example:** A beak cannot press lips together, but it can shut tightly. A robot screen can show a flat line, an oval, and a circle. A beaver's front teeth should stay attached to the upper jaw while the lower jaw moves, rather than sliding around like a loose drawer. A character with fewer possible shapes can still read well if closure and openness are clear. Film or generate a reference, and review it muted. See [Chapter 15](chapters/15-lip-syncing/index.md).

### How do I blend several movements without them fighting each other?

Treat each source of movement as an animation layer that proposes values only for the parts it cares about: breathing for the body, blinking for the lids, speech for the mouth, gestures for the arms. Then decide conflicts by rule. **Priority** lets one source win a part outright. **Weighted blending** averages proposals in proportion to their importance, with crossfades to avoid jumps.

Averaging suits bodies and arms. It is dangerous for mouths, because mixing shapes can leave the lips slightly open.

**Example:** During a sentence, idle sway and a point both want the arm. The point gets higher priority and fades in over a short crossfade, while breathing continues underneath. When an *M* arrives, lip closure overrides any expression affecting the mouth for that moment. Explore the [Layer Referee](sims/layer-priority-mixer/index.md) and [Chapter 9](chapters/09-eyes-hands-body-language/index.md).

### Which parts of the workflow should I hand to an AI agent, and where should a person check?

Let machines measure, convert, name, and repeat. Keep people for truth, taste, rights, and kindness. A coding agent can write rigs, players, build scripts, and tests, and can redraw parts as SVG under direction. An **agent skill** records how your project does a job so it is done the same way each time.

Place human review points where mistakes are costly or judgment is needed: after the master drawing, the traced art, the script, the chosen voice take, and before publication.

**Example:** An agent that reports "All images trimmed successfully" has made a claim, not a demonstration. Ask for rendered output, and look at it, since an agent reading only code cannot see that an ear is missing. If you are approving without looking, the checkpoint is in the wrong place. See [Chapter 20](chapters/20-automation-rights-capstone/index.md).

### How would I evaluate whether my rights cover a mascot project?

List every ingredient and check each one's terms separately: the original artwork, the traced rig, the speech model's code and weights, the voice, any hosted service, software libraries, music, and fonts.

A rig is an adaptation of the artwork, so it follows the artwork's license. Give code a software license and art a creative one. Watch for noncommercial and no-derivatives conditions, copyleft obligations on distributed software, and service terms about ownership, voice reuse, and rights after cancellation.

**Example:** Artwork under CC BY-NC-SA can be rigged for a free textbook with credit and shared alike, but using it to promote a paid product is a different question. Attribution names the title, author, source, and license, and says what changed. When terms are unclear, ask the owner before you build. See [Chapter 20](chapters/20-automation-rights-capstone/index.md).

### How could I adapt this workflow to another language?

The structure carries over, but each language-dependent piece must be checked. You need a speech model and voice that support the language, an aligner or model timing with the right sounds, a pronunciation dictionary, and a phoneme-to-mouth-shape mapping that covers sounds English lacks. Fonts, caption line breaks, and script direction need attention too. Gestures and idioms may mean something different to a new audience.

Note that Chatterbox Turbo speaks only English. A related multilingual Chatterbox model covers more than 20 languages, and the Montreal Forced Aligner offers models for many.

**Example:** To create one clip in two languages, keep the same rig and gesture library, then generate a separate script, recording, and timing file for each. Do not reuse the English times. Ask a fluent speaker to review pronunciation and mouth shapes before release. See [Chapter 14](chapters/14-timing-speech-and-gestures/index.md).

### How do the common software and content licenses differ for a mascot package?

Artwork and code licensing usually needs two kinds of terms. Open-source licenses let others use, change, and share software. Permissive licenses ask little beyond keeping the notice, while copyleft licenses require distributed derived versions to stay under the same terms. Creative Commons licenses suit artwork, with artist attribution and optional conditions such as noncommercial or share-alike.

Some tools are free but proprietary software, and AI model licenses may treat code, weights, and voices differently. AI service terms govern hosted tools.

**Example:** An engine under GPL-3.0 can be fine for generating audio on your computer, but distributing the engine itself brings obligations. Read each license for your actual use, and get advice when money or doubt is involved. See [Chapter 20](chapters/20-automation-rights-capstone/index.md).

### How would I design a study of my mascot's effect on learning?

Write a mascot learning study plan before collecting anything: question, groups, measures, sample, protections, and the decision you will make from the result. Learning experiments change one thing and hold the rest equal. A three-group comparison covers still picture, still picture with voice, and animated character with voice. Use sample size planning, and measure retention and transfer.

Add mute and replay measures for what readers actually do, and think-aloud testing to learn why. Observing classroom distraction catches costs to students who are not using the clip. Protect student data privacy throughout.

**Example:** If animation beats the still picture but not the voice group, the voice did the work and you can save the effort of rigging. See [Chapter 19](chapters/19-testing-quality-and-learning/index.md).

### How do I choose a voice model for an unusual requirement?

Work through voice model selection in order. Does a preset suffice? Is a unique voice needed? Does the language differ? Is the hardware old? Is payment justified? Weigh local and hosted models, and CPU and GPU processing, which affects speed rather than quality.

For voice and character matching, write a voice description covering pitch, pace, energy, texture, accent, and attitude. Original voice design or Seedance voice creation can produce a reference voice sample. Voice cloning then reuses it with the Chatterbox Turbo model. Commercial voice services and viseme speech services are alternatives.

**Example:** An old lab computer and a simple narrator role point to the Piper speech engine. A distinctive cast points to designed voices. See [Chapter 13](chapters/13-a-voice-for-each-mascot/index.md).

### What ready-made lip sync tools could replace parts of this pipeline?

The Rhubarb Lip Sync tool turns a recording directly into timed mouth shapes A to H and X, with no separate aligner. Viseme speech services return mouth-position codes with the audio, which you then map to your drawings. Adobe Character Animator animates a layered puppet live from a microphone and webcam, but its output suits video rather than clips inside a book.

For characters you cannot trace, mouth overlay on pictures draws a moving mouth over a patch on a hybrid picture plate. Mouths for unusual faces need their own landmark drawings.

**Example:** Prototype with Rhubarb in an afternoon, then review the lips on M, B, and P. If they are not reliably closed, apply your own rules or move to phoneme alignment. See [Chapter 15](chapters/15-lip-syncing/index.md).
