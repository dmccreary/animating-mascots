---
title: "Meet the Talking Mascot"
description: "Introduces textbook mascots, their seven standard poses, and the case for lightweight animation, along with the web foundations that the rest of the book builds on."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 11:21:11"
version: 1.11
---

# Meet the Talking Mascot

## Summary

This chapter introduces textbook mascots, their seven standard poses, and the case for lightweight animation, along with the web foundations that the rest of the book builds on. It explains why a small file matters when a classroom shares one connection, and it states the book's first rule: sound never plays unless the reader asks for it. It also reviews the web skills used in later chapters. After this chapter, students will be able to describe what makes a mascot recognizable and compare the download cost of a video with that of an animation drawn in the browser.

## Concepts Covered

This chapter covers the following 23 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Intelligent Textbooks | 1962 |
| Textbook Mascots | 1958 |
| Seven Standard Poses | 1059 |
| Character Identity | 849 |
| Character Tone of Voice | 22 |
| Pedagogical Agents | 30 |
| HTML Page Structure | 3931 |
| CSS Styling | 15 |
| JavaScript Programming | 489 |
| Document Object Model | 178 |
| DOM Events | 88 |
| JavaScript Promises | 6 |
| JSON Data Format | 45 |
| Browser Developer Tools | 4 |
| Command Line Basics | 69 |
| MicroSims | 1 |
| Static Website Hosting | 20 |
| Network Bandwidth | 141 |
| Text Compression | 5 |
| Video Delivery Costs | 31 |
| Build Time and Run Time | 12 |
| Animation | 1173 |
| Lightweight Animation | 31 |

## Prerequisites

This chapter assumes only the prerequisites listed in the [course description](../../course-description.md).

---

!!! mascot-welcome "Hello! I'm Slate."
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    I'm Slate, a clapperboard, and I care about timing more than anyone at this party. You will see me throughout the book, and I always show up for a reason:

    1. **Welcome:** I open each chapter and tell you what you will be able to make.
    2. **Think:** I stop you at an idea worth chewing on.
    3. **Tip:** I hand you a shortcut.
    4. **Warn:** I point at the banana peel before you reach it.
    5. **Encourage:** I turn up when the work gets hard.
    6. **Celebrate:** I throw confetti, which I then have to sweep up.

    I also pose for a lot of the diagrams and slip in the odd aside, because I work for free. By the end of this chapter you will have made me wave from inside a web page. Sound and picture, together! And here is my promise: if I have no reason to be on the page, I am not on the page.

At the moment, Slate cannot talk. Slate cannot blink either, and has been holding that smile since the
artwork was finished. Slate is seven still pictures and a dream.

This book is about fixing that. You will learn how to take a flat drawing of a character and give it a
voice, a mouth that keeps up with the voice, and hands that know what to do with themselves. You will
do it in a web page, with files small enough for a whole classroom to download at once.

You already know HTML, CSS, and JavaScript, so this chapter spends its time on what is new: what mascots
are for, what makes one recognizable, and why the size of a file can decide whether a lesson works. Then
it reviews the web skills you have, from the point of view of a clapperboard who would like to wave.

## A Book That Answers Back

An **intelligent textbook** is a digital textbook that does something in response to its reader. A printed
book treats everyone the same way. It cannot tell whether you are fascinated, lost, or using it to
flatten a poster. An intelligent textbook can let you search it, test yourself, change a simulation, or
follow a path suited to what you already know.

"Intelligent" covers a wide range, so it helps to think in five levels:

- **Level 1, static:** Text and pictures on a screen. It is a printed book that needs charging.
- **Level 2, interactive:** Links, search, quizzes, and simulations that the reader can change.
- **Level 3, adaptive:** The book adjusts what comes next, based on how the reader is doing.
- **Level 4, chatbot:** The reader can ask questions in ordinary language and get answers.
- **Level 5, autonomous:** An AI system builds lessons for one reader as it goes. This level is still mostly a
  goal rather than a product.

Moving up is not always better. Each level costs more to build, and from Level 3 on, the book usually needs
to keep records about its readers, which raises real privacy questions. A clear Level 2 book beats a
confused Level 4 book that answers every question wrongly and with great confidence.

Explore the five levels in this infographic. Hover over or tap each step, and ask yourself what the book
would have to know about you to work at that level.

#### Diagram: Five Levels of Intelligent Textbooks

<iframe src="../../sims/book-levels/main.html" width="100%" height="621px" scrolling="no" title="Interactive diagram of the five levels of intelligent textbooks"></iframe>

[Run the Five Levels of Intelligent Textbooks Fullscreen](../../sims/book-levels/main.html){ .md-button }

<details markdown="1">
<summary>Five Levels of Intelligent Textbooks (reused MicroSim)</summary>
Type: infographic
**sim-id:** book-levels<br/>
**Library:** p5.js<br/>
**Status:** Reused<br/>
**Source:** https://dmccreary.github.io/intelligent-textbooks/sims/book-levels/<br/>
**Source Repo:** https://github.com/dmccreary/intelligent-textbooks/tree/main/docs/sims/book-levels<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare what a textbook offers its reader at each of the five levels.

Reused from the MicroSim catalog (WHAT match score 0.77). A copy is stored in this book so that it works wherever the book is hosted.
</details>

### This Book Is Its Own Example

The book you are reading is a Level 2 book. Here is what is under the hood:

- **A learning graph.** This is a map of the ideas in the book and which ones depend on which. It has 396
  concepts joined by 733 dependencies. It is the reason you will not be asked to sync a mouth before
  you have met one. You can wander around it in the
  [Learning Graph Viewer](../../sims/graph-viewer/index.md).
- **Interactive elements.** You will meet several in this chapter alone.
- **A mascot.** You have met. There was a list.

Say you wanted to move this book up to Level 3. You would need to record which concepts each reader has
mastered, and use the learning graph to choose the next one. The graph is already here. The record keeping,
and the responsibility that comes with it, is not.

### MicroSims: Small Machines for One Idea

A **MicroSim** is a small interactive simulation, built with web technology, that teaches one idea. You
change something, and the picture responds. It usually sits inside a page in an `iframe`, so the same
MicroSim can be used in several books.

The important word is *one*. A MicroSim about pivots lets you drag a pivot. It does not also explain
color theory, however much it wants to. Mascots and MicroSims make a good team, provided that they do
not talk at the same time. If a reader is busy experimenting, the kindest thing a mascot can do is hush.

!!! mascot-tip "One Machine, One Idea"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Describe your MicroSim in a sentence that starts "The reader changes..." and ends "...and notices that..." If you need the word "also," you have two MicroSims, and they should see other people.

## Meet the Cast

### Textbook Mascots

A **textbook mascot** is a recurring character who appears at chosen moments in a book to help the reader.
Bounce, a small orange-red ball in a blue headband, belongs to a book about MicroSims. Bailey, a beaver in a
green hard hat, belongs to an ecology book. Slate belongs to this one, and has told everybody.

A mascot is easy to mistake for decoration. The difference is the job. Decoration fills an empty corner. A
mascot carries a signal: when Slate holds up both hands, you know a common mistake is coming before you
have read a word. After a chapter or two, readers learn the code, and the picture starts working faster
than the text.

A useful mascot has four qualities:

- **It recurs.** One appearance is a sticker. Twenty appearances are a relationship.
- **It has a job each time.** If you can delete it and lose nothing, delete it.
- **It fits the subject.** A beaver knows about dams. A clapperboard knows about matching sound to picture.
- **It stays out of the way.** The lesson is the star, and the mascot is the helpful person holding the door.

Here is a small test. Imagine a chapter on chemical safety with this line: *"Always add acid to water, never
water to acid."* Which of these mascots earns its place?

| Mascot appearance | Verdict |
|---|---|
| Smiling beside the title, saying "Chemistry is fun!" | Decoration. Nothing is lost without it. |
| Both hands up beside the rule, saying why the order matters | A signal. It makes the reader slow down at the right line. |
| Dancing next to the instructions | Worse than nothing. The reader is watching the dance and holding the acid. |

The second one works because its position, pose, and words all do the same job. The third is the kind of
mistake that animation makes *easier*, which is why the next chapter is about when not to animate.

!!! mascot-thinking "Would Anyone Miss Me?"
    ![Slate looking up with one hand under their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Cover the mascot with your thumb and read the page again. If nothing important disappeared, what was the mascot for? I try this on myself, and it is a very quiet way to spend an evening.

### Pedagogical Agents: The Serious Name for This

Researchers call an on-screen character that helps people learn a **pedagogical agent**. The word
*pedagogical* means "related to teaching," and *agent* means that the character acts, or seems to act, for
the learner. The group includes still cartoon guides, animated tutors, and talking virtual teachers. A
textbook mascot is one of the simplest members of the family.

What does the research say? A [2021 review of many studies](https://doi.org/10.1007/s10648-020-09587-1)
found that on-screen agents gave a small average benefit to learning. The authors saw little sign that
adding a voice or motion changed the result.

That is an awkward finding for a book about adding a voice and motion. It is also a useful one. It means
that animation is not magic dust, and that a still mascot may already be doing much of the work.
Here is how to use it when you plan:

1. **Start with the still.** Suppose Bailey points to a food web and says, "Follow the arrows."
2. **Ask what motion would add.** If Bailey's hand moves along the arrows while a voice names each animal,
   the motion shows an order that the still picture cannot.
3. **Ask what it costs.** The reader must stop, press Play, and watch.
4. **Decide.** Here the motion earns its place. If Bailey would only bounce on the spot, keep the still.

[Chapter 2](../02-learning-research/index.md) looks at the evidence in detail, including the parts that are
not on our side.

### Seven Poses, Seven Jobs

Most textbook mascots come as a set of **seven standard poses**. Each pose is a still picture of the same
character, and each has a teaching job:

- **Neutral** is the character at rest. It is used for general notes, and it is the master drawing that an
  animated version is built from.
- **Welcome** opens a chapter and answers the question "Why should I care?"
- **Thinking** marks an idea that deserves a pause.
- **Tip** offers a practical shortcut.
- **Warning** points out a common mistake and how to avoid it.
- **Encouraging** supports the reader through a hard part.
- **Celebration** marks something the reader has really achieved.

The set works like traffic signs. You do not read the word STOP letter by letter, because the shape and
color have already told you. Poses only work this way if they are used consistently. If the warning pose
sometimes means danger and sometimes means "fun fact," readers stop trusting it, and you have a crossing
guard who waves at random.

Here is a worked example. You are writing about closed-lip sounds, and you have three things to say:

1. *"Say 'mop' in slow motion. When do your lips touch?"* This asks the reader to stop and notice something,
   so it is a **thinking** moment.
2. *"Do not leave the mouth open on* M*. Use the closed shape, even for a single frame."* This names a mistake
   and its fix, so it is a **warning**.
3. *"Hold a mirror next to your screen while you check the mouth."* This is something the reader can do right
   now, so it is a **tip**.

Notice that the choice came from the purpose of each sentence, and not from which picture looked nicest.
You can see all of Slate's poses in the [mascot gallery](../../img/mascot/index.md).

This interactive poster lets you study the poses and then tests whether you can cast Slate in the right role.

#### Diagram: Slate's Seven Poses Poster

<iframe src="../../sims/seven-poses-poster/main.html" width="100%" height="468px" scrolling="no" title="Interactive poster: Slate's Seven Poses Poster"></iframe>

[View Poster Fullscreen](../../sims/seven-poses-poster/main.html){ .md-button }

<details markdown="1">
<summary>Slate's Seven Poses Poster</summary>
Type: infographic
**sim-id:** seven-poses-poster<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>
**Learning Objective:** The learner will classify eight teaching moments by the mascot pose that fits the purpose of each one.

**Prerequisites:** the seven standard poses and their jobs (defined in the section "Seven Poses, Seven Jobs" above).

**Evidence of Mastery:** The learner chooses one pose for each of the eight moments in Content. A choice is correct when it matches the "Correct pose" column. Mastery is 7 of 8 correct on the first attempt. Opening a pose to read about it is exploration, not evidence.

**Misconceptions:** (1) A pose is chosen by which picture looks best. (2) Every cheerful message is a celebration. (3) Tips and warnings are the same thing.

**Instructional Rationale:** Classifying new moments makes the learner use the purpose of each pose, which reading a list of definitions does not.

**Content:**

Explore mode shows the seven poses. Selecting one reveals its job and a sample line:

| Pose | Image | Job | Slate's sample line |
|---|---|---|---|
| Neutral | neutral.png | General notes; the master drawing for animation | "I was in the neighborhood." |
| Welcome | welcome.png | Opens a chapter and says why it matters | "Today, we make a drawing talk." |
| Thinking | thinking.png | Marks an idea worth a pause | "Why does late sound feel so wrong?" |
| Tip | tip.png | Gives a practical shortcut | "Check the mouth with a mirror." |
| Warning | warning.png | Names a common mistake and its fix | "Lips closed on M. Yes, every time." |
| Encouraging | encouraging.png | Supports the reader through a hard part | "Take two! That's how it gets good." |
| Celebration | celebration.png | Marks a real achievement | "You did it. I'll get the broom." |

Quiz mode shows these moments:

| # | Moment shown to the learner | Correct pose | Why (shown as feedback) |
|---|---|---|---|
| 1 | The first page of a chapter says what the reader will be able to build. | Welcome | It opens the chapter and gives a reason to care. |
| 2 | "Rename the layers before you animate. It will save you an hour." | Tip | It is a shortcut the reader can use right away. |
| 3 | "If you flip the character, the hinge ends up on the wrong side. Rotate it instead." | Warning | It names a mistake and gives the fix. |
| 4 | "What do your eyes do just before you turn your head?" | Thinking | It asks the reader to pause and notice an idea. |
| 5 | "Curves confuse almost everybody the first time. Try one curve before you try ten." | Encouraging | It admits the work is hard and offers a next step. |
| 6 | "You synced a whole sentence, from the first sound to the last." | Celebration | It names a specific thing the reader achieved. |
| 7 | "The clapperboard is also called a slate, which is how our mascot got a name." | Neutral | It is a side note with no warning, tip, or achievement. |
| 8 | "Great to see you! In this chapter, your mascot gets a voice." | Welcome | It is cheerful, but it opens a chapter. Nothing has been achieved yet. |

**Provenance:** Jobs come from the section "Seven Poses, Seven Jobs" in this chapter. Images are copied from docs/img/mascot/ in this repository into the sim folder. Sample lines and moments were written for this poster.

**Rules:** Each moment has exactly one correct pose. A pose can be the answer more than once; the poster tells the learner so before the quiz starts.

**Learner Activity:**

1. The learner opens any of the seven poses and reads its job and sample line.
2. The learner starts the quiz. One moment is shown at a time with all seven poses available as answers.
3. The learner commits to a pose. The poster marks the choice and shows the reason.
4. After eight moments, the learner sees which ones were missed and can review those poses.

**Feedback:** Eight moments in a fixed order, one attempt each. Correct: "Good casting!" followed by the Why text. Incorrect: "Not this time." followed by the correct pose and the Why text. A count "Correct: n of 8" is shown. The quiz can be restarted.

**Starting State:** All seven poses are visible with their names, and none is open. The question on screen is "Which Slate would you call for?"

**Chapter Anchors:** There are seven poses with the names and jobs given in this section. The neutral pose is the master drawing.
</details>

### Character Identity: How Slate Stays Slate

**Character identity** is the set of features that makes a character recognizable in every picture and every
line. If you meet Slate in a different pose, on a different page, at the size of a postage stamp, you should
think "Slate," and not "some sort of cheerful window."

Identity has three layers:

- **Look:** body shape, colors, proportions, outline, and signature features
- **Behavior:** how the character stands, moves, and reacts
- **Voice:** what the character says, how they say it, and later, how they sound

Some features are **fixed**. Slate's body is always a square indigo board. The striped stick is always hinged on
the viewer's left. Other features are **flexible**, because the character needs them to act. The eyebrows move,
the stick opens and closes, and the arms go wherever the scene requires.

Getting this list right matters more for animation than it does for still pictures. A still artist who draws the
hinge on the wrong side has made one odd picture. An animator who allows it has made a character whose hinge
jumps from one side to the other mid-sentence, which is less "charming guide" and more "haunted furniture."

AI image tools make this urgent. Ask for the same character seven times, and you may get seven cousins. One
has a new hat, one has gained a finger, and one has a nose nobody ordered. The defense is a **character
sheet**: one written document that records the fixed features exactly. Here is part of Slate's:

| Feature | Rule | Fixed or flexible? |
|---|---|---|
| Body | Square board with a thick indigo frame, `#3F51B5` | Fixed |
| Stick | Orange and cream stripes, hinged on the viewer's left | Fixed |
| Stick angle | Closed when careful, wide open when excited | Flexible |
| Hands | A thumb and three fingers | Fixed |
| Hand position | Whatever the gesture needs | Flexible |
| Face | No nose, hair, or eyelashes, and nothing covers the mouth | Fixed |

Look at the third row. The *angle* of the stick is flexible, but the *rule* for the angle is not. That is a
good pattern for any character: decide what may change, and then decide what the change means.

!!! mascot-warning "Do Not Mirror Me"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Flipping a drawing to make the character face the other way is tempting, and it moves everything that was on one side. My hinge ends up on the wrong corner, and I start opening backward. Move the arms, eyes, or stick instead, and leave the body alone.

Try writing the sheet for a character of your own. Start with a silhouette test. Fill the character in with solid
black and see whether a friend can still name it. If your mascot turns into a potato, change the shape before
you spend a day on the shading. (If your mascot *is* a potato, carry on. You are doing wonderfully.)

The next MicroSim lets you mistreat Slate in ten different ways, and asks you to decide which changes go too far.

#### Diagram: Is It Still Slate?

<iframe src="../../sims/is-it-still-slate/main.html" width="100%" height="696px" scrolling="no" title="Interactive MicroSim: Is It Still Slate?"></iframe>

[Run Is It Still Slate Fullscreen](../../sims/is-it-still-slate/main.html){ .md-button }

<details markdown="1">
<summary>Is It Still Slate?</summary>
Type: microsim
**sim-id:** is-it-still-slate<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish changes that break Slate's identity from changes that Slate needs in order to act, for ten proposed changes.

**Prerequisites:** character identity, fixed features, flexible features, character sheet (all defined in the section "Character Identity: How Slate Stays Slate" above).

**Evidence of Mastery:** For each of the ten changes, the learner commits to "Still Slate" or "Not Slate." An answer is correct when it matches the answer column. Mastery is 8 of 10 correct on the first attempt.

**Misconceptions:** (1) Any visible change breaks a character's identity. (2) Small changes never matter. (3) Mirroring a drawing leaves the character the same.

**Instructional Rationale:** Seeing each change applied and judging it before the answer appears makes the learner compare it against the rules on the character sheet.

**Content:**

| # | Change applied to Slate | Correct answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | The stick opens wide | Still Slate | The angle is flexible. Wide open means excited. |
| 2 | The hinge moves to the viewer's right | Not Slate | The hinge is always on the viewer's left. |
| 3 | The eyebrows tilt into a worried shape | Still Slate | Eyebrows are how Slate shows feelings. |
| 4 | The frame turns green | Not Slate | Indigo is part of Slate's look. Green belongs to somebody else. |
| 5 | One arm goes up to wave | Still Slate | Arm position is flexible, or gestures would be impossible. |
| 6 | Slate gains a nose | Not Slate | The character sheet says no nose. Nobody ordered a nose. |
| 7 | The mouth opens to speak | Still Slate | The mouth has to change shape. That is the whole book. |
| 8 | Each hand gains a fourth finger beside the thumb | Not Slate | Slate has a thumb and three fingers. Viewers do notice. |
| 9 | The stick snaps shut | Still Slate | Closed is a normal position. It means careful. |
| 10 | The body stretches into a tall rectangle | Not Slate | The board is square, even when Slate is standing tall. |

**Provenance:** Fixed and flexible features come from docs/img/mascot/character-sheet.md in this repository and from the table in this section.

**Rules:** One change is applied at a time to the neutral drawing. Slate returns to the neutral drawing before the next change. Each change has exactly one correct answer.

**Learner Activity:**

1. The learner sees neutral Slate and a description of the first change.
2. The learner applies the change and sees Slate altered.
3. The learner commits to "Still Slate" or "Not Slate."
4. The sim shows the reason and, for "Not Slate," the rule that was broken.
5. After ten changes, a free mode lets the learner turn all ten changes on and off in any combination and watch how quickly Slate stops being Slate.

**Feedback:** Ten changes in a fixed order, one attempt each. Correct: "Right." plus the Why text. Incorrect: "Check the character sheet." plus the Why text. A count "Correct: n of 10" is shown. The set can be restarted.

**Starting State:** Neutral Slate is shown with the first change described but not yet applied. The question on screen is "If we do this, is it still Slate?"

**Chapter Anchors:** There are ten changes. The rules about the square body, indigo frame, left hinge, thumb and three fingers, and no nose match the table in this section.
</details>

### Tone of Voice: How Slate Sounds on Paper

Long before a mascot has a sound, it has a **tone of voice**: the consistent personality in its words. Tone is
made from word choice, sentence length, humor, and attitude toward the reader. It is part of character
identity, and it is the cheapest part to get right because it needs no artwork at all.

Slate's tone is short, crisp, and good-humored, with a weakness for film words. The tone also has limits:
Slate makes fun of animation and of clapperboards, but never of a reader who is stuck.

Compare three mascots giving the same warning about saving your work:

| Mascot | How they would say it |
|---|---|
| A stern owl | "Failure to save regularly may result in loss of data." |
| Bailey the Beaver | "Save as you build! You would not wait until the dam is finished to check for leaks." |
| Slate | "Save now. There is no take two for a file you never kept." |

The fact is identical. The character is different. To find a tone for your own mascot, write one sentence of
plain advice and rewrite it three ways. Then read each one aloud. You will soon be writing for a voice actor
who never gets tired, so any sentence that makes *you* run out of breath should be cut in half.

!!! mascot-tip "Cover the Name"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Take five lines your mascot says and hide the name. If they could belong to any mascot in any book, add one habit, such as a favorite word or a short rhythm. One is enough, because five would be a comedy sketch.

## Making Things Move

### Animation: A Very Polite Lie

**Animation** is a series of still pictures, shown quickly enough that the viewer sees motion. Nothing on the
screen moves. Your brain notices that each picture is a little different from the last one and fills in the
story itself. Animators have been getting away with this for well over a century.

Each still picture is called a **frame**. The number of frames shown each second is the **frame rate**, measured
in frames per second, or **fps**. Films are traditionally shown at 24 fps. A browser usually redraws about 60 times
a second, although some screens go faster.

Suppose Slate needs to raise one arm to wave. You draw six frames, and the arm is a little higher in each one:

- At 2 fps, the six frames take three seconds. You see six separate pictures and some doubt.
- At 12 fps, they take half a second. The pictures join up, and Slate raises an arm.
- At 24 fps, they take a quarter of a second. Slate appears to be hailing a taxi.

The arithmetic is short enough to do in your head:

> **seconds = number of frames ÷ frames per second**

The frames are the same each time, and only the timing changed. That is the most important idea in animation, and
[Chapter 3](../03-principles-of-animation/index.md) is built on it: **timing is what gives a drawing its
personality.** A slow arm is sleepy, a quick one is excited, and one that arrives after the voice has finished
belongs to somebody on a bad video call.

There are two broad ways to get the frames onto a screen:

1. **Prepare them all in advance** and store them in a video file. The viewer's device plays them back.
2. **Draw them as you go.** The browser has the parts of the character and some instructions, and it works out
   each frame at the moment it is needed.

The first is like mailing someone a finished cake. The second is like mailing them the recipe, which weighs a lot
less, provided that they own an oven. For us, the oven is the web browser, and nearly every reader already has one.

Try putting Slate's frames in order yourself, and then see what the timing does to them.

#### Diagram: Wave Frame Sorter

<iframe src="../../sims/wave-frame-sorter/main.html" width="100%" height="744px" scrolling="no" title="Interactive MicroSim: Wave Frame Sorter"></iframe>

[Run Wave Frame Sorter Fullscreen](../../sims/wave-frame-sorter/main.html){ .md-button }

<details markdown="1">
<summary>Wave Frame Sorter</summary>
Type: microsim
**sim-id:** wave-frame-sorter<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/search-microsims/tree/main/docs/sims/animation-control-panel<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** organize<br/>
**Learning Objective:** The learner will organize six shuffled still frames into the order that makes Slate's arm rise smoothly.

**Prerequisites:** animation, frame, frame rate, fps (all defined in the section "Animation: A Very Polite Lie" above).

**Evidence of Mastery:** The learner places all six frames and presses Check. The order is correct when the arm angle increases from the first frame to the last. Mastery is a correct order within two attempts. Changing the frame rate is exploration, not evidence.

**Misconceptions:** (1) Animation requires something on the screen to move. (2) More frames are needed to make a motion faster. (3) Changing the frame rate changes the drawings.

**Instructional Rationale:** Organizing the frames makes the learner compare each picture with its neighbors, which is the relationship that creates the illusion of motion. Playing a wrong order shows the consequence at once.

**Content:**

Six frames of Slate. Everything is identical except the angle of the raised arm, measured from hanging straight down:

| Frame label | Arm angle (degrees) | Correct position |
|---|---|---|
| P | 0 | 1 |
| T | 25 | 2 |
| M | 50 | 3 |
| R | 75 | 4 |
| K | 100 | 5 |
| W | 125 | 6 |

The frames are first shown in this shuffled order: M, W, P, K, T, R.

Frame rates the learner can choose:

| Frame rate (fps) | Time for six frames (seconds) | Slate's comment |
|---|---|---|
| 2 | 3.00 | "I am a slideshow." |
| 6 | 1.00 | "Getting there." |
| 12 | 0.50 | "Hello!" |
| 24 | 0.25 | "TAXI!" |

The default frame rate is 12 fps.

**Provenance:** The arm angles are illustrative and were chosen to be evenly spaced. Times are computed from the Rules.

**Rules:** Seconds = number of frames ÷ frames per second. The number of frames is always 6. Playback shows the frames in the learner's current order, once per press, and then stops on the last frame. A position is correct only when its frame has the position given in the table.

**Learner Activity:**

1. The learner arranges the six frames in order.
2. The learner can play the current order at any time, right or wrong, and watch the result.
3. The learner presses Check. Frames in the wrong position are marked.
4. When the order is correct, the frame rates unlock. Before each new rate plays, the learner predicts whether the wave will take more or less time than the last one.
5. The sim shows the calculation for the chosen rate.

**Feedback:** Two attempts at the order. Correct: "Smooth! Each frame moves the arm by the same 25 degrees." Incorrect: "Slate's arm is jumping around. Compare each frame with the one before it." After the second wrong attempt, the correct order is shown. For predictions, correct: "Yes. Same drawings, new timing." Incorrect: "The six drawings did not change. A higher frame rate uses them up sooner."

**Starting State:** The six frames are shown in shuffled order and nothing is playing. The question on screen is "Can you help Slate wave without breaking an elbow?"

**Chapter Anchors:** Six frames take 3 seconds at 2 fps, half a second at 12 fps, and a quarter of a second at 24 fps.
</details>

### Lightweight Animation: Mail the Recipe

**Lightweight animation** is animation drawn by the reader's own device from a few small, reusable parts. For a
talking mascot, those parts are:

- **A drawing** of the character, made of separate pieces that can move
- **A small voice recording** for each thing the character says
- **A list of times** that says when each word and sound happens
- **A player,** which is a little JavaScript that puts the first three together

The drawing and the player are downloaded once and then reused. Each new line of speech needs only a new
recording and a new list of times.

This is not a theory. [Yaniv Ben-Ami](https://github.com/yaniv256/book-mascot-avatars) built Bounce and Bailey
this way, and you can measure the results. The whole Bounce character downloads as 94 KB. The player adds about
5 KB, and 30 seconds of speech with its times adds roughly 95 KB. That comes to 194 KB for a character who talks
for half a minute. (This book counts 1 KB as 1,000 bytes and 1 MB as 1,000,000 bytes.)

Now compare that with the still pictures. Bailey's seven poses weigh 5.6 MB. The seven pictures of Slate that you
have been looking at weigh 4.4 MB. In other words, the version that cannot talk is the heavy one.

!!! mascot-neutral "A Statement from the Clapperboard"
    ![Slate standing with a small smile](../../img/mascot/neutral.png){ class="mascot-admonition-img" }
    I have been told that I weigh 4.4 megabytes. I would like the record to show that most of it is outline, and that I am working on it. You will watch me slim down in Chapters 4 to 7.

## The Weight Problem

### Network Bandwidth: One Pipe, Thirty Readers

**Network bandwidth** is the amount of data a connection can carry each second. It is usually measured in
**megabits per second**, written **Mbps**. Watch the units, because file sizes are measured in *bytes*, and one
byte is eight bits. A 10 Mbps connection therefore moves only 1.25 megabytes per second, which is how "10" turns
into "why is this taking so long."

Bandwidth is also **shared**. A home connection may serve three or four people. A school connection serves
everybody who was just told, "Open your books to Chapter 1." To estimate the wait, multiply the file size by the
number of readers and by eight, and then divide by the bandwidth:

> **seconds = file size in megabytes × 8 × number of readers ÷ bandwidth in Mbps**

Let us try it with a class of 30 students who share a 10 Mbps connection. Everyone opens the page at once.

**A 30-second video.** The finished videos from this book's own promo workflow are between 9 and 20 MB. Take one of
10 MB:

> 10 × 8 × 30 ÷ 10 = **240 seconds**

That is four minutes. The clip lasts 30 seconds.

**A talking Bounce.** The complete character, player, and 30-second clip are 194 KB, or 0.194 MB:

> 0.194 × 8 × 30 ÷ 10 = **about 4.7 seconds**

!!! mascot-thinking "What Would You Do for Four Minutes?"
    ![Slate looking up with one hand under their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    You are fourteen, the page is blank, and your friend is sitting right there. How long before the lesson is no longer the most interesting thing in the room? That is what file size really measures.

Four minutes is long enough for a class to lose the thread, find a new one, and start throwing it at each other.
Five seconds is long enough to find the headphones.

This is an estimate, and real networks are messier. Other traffic, weak Wi-Fi, and slow servers make things
worse. A cached file, which the browser has kept from an earlier visit, makes them better. Video can also start
playing before it has fully arrived, and a small web version would be several times lighter than these
high-quality masters. Even so, the gap is about fifty times, and it does not close with a bit of tidying up.

Some of the readers who could benefit most from a free interactive book are in schools where one modest connection
serves hundreds of students. For them, file size is not a technical detail. It decides whether the page opens.

Use this MicroSim to run the race yourself. Predict each result before you press Start.

#### Diagram: Classroom Bandwidth Race

<iframe src="../../sims/classroom-bandwidth-race/main.html" width="100%" height="637px" scrolling="no" title="Interactive MicroSim: Classroom Bandwidth Race"></iframe>

[Run Classroom Bandwidth Race Fullscreen](../../sims/classroom-bandwidth-race/main.html){ .md-button }

<details markdown="1">
<summary>Classroom Bandwidth Race</summary>
Type: microsim
**sim-id:** classroom-bandwidth-race<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/information-systems/tree/main/docs/sims/bandwidth-latency-throughput<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate how long a class sharing one connection waits for a file, to within 5 percent of the model value.

**Prerequisites:** network bandwidth, Mbps, the difference between bits and bytes, shared connection (all defined in the section "Network Bandwidth: One Pipe, Thirty Readers" above).

**Evidence of Mastery:** For four challenges, the learner types a wait in seconds before the race starts. An answer is correct when it is within 5 percent of the model value, inclusive. Mastery is 3 of 4 correct within two attempts each. Free racing is exploration, not evidence.

**Misconceptions:** (1) 10 Mbps means 10 megabytes per second. (2) Each student gets the full bandwidth. (3) A talking character must be heavier than still pictures.

**Instructional Rationale:** Calculation needs practice with a check, so the learner commits to a number first. The race then makes the size of the difference visible and memorable.

**Content:**

Quantities the learner can change in free racing:

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Bandwidth | 1 | 100 | 1 | 10 | Mbps |
| Readers | 1 | 40 | 1 | 30 | students |

Items that can race:

| Item | Size (KB) |
|---|---|
| 30-second promo video | 10000 |
| Bailey's seven still poses | 5600 |
| Slate's seven still poses | 4437 |
| Talking Bounce: character, player, and a 30-second clip | 194 |
| One more 30-second clip for Bounce | 95 |

Challenges, in this order:

| # | Item | Bandwidth (Mbps) | Readers | Model wait (seconds) | Feedback when wrong |
|---|---|---|---|---|---|
| 1 | 30-second promo video | 10 | 30 | 240.0 | 10 MB is 80 megabits. Times 30 readers is 2,400 megabits. Divided by 10 Mbps, that is 240 seconds. |
| 2 | Talking Bounce | 10 | 30 | 4.7 | 0.194 MB is 1.552 megabits. Times 30 readers is 46.56 megabits. Divided by 10 Mbps, that is about 4.7 seconds. |
| 3 | Bailey's seven still poses | 10 | 30 | 134.4 | 5.6 MB is 44.8 megabits. Times 30 readers is 1,344 megabits. Divided by 10 Mbps, that is 134.4 seconds. |
| 4 | 30-second promo video | 2 | 30 | 1200.0 | The same 2,400 megabits now move at 2 Mbps. That is 1,200 seconds, or 20 minutes. |

**Provenance:** The video is an illustrative 10 MB file within the 9 to 20 MB range measured for this book's promo videos. The Bailey and Bounce sizes were measured in December 2026 and are listed in the course description under "Why Lightweight Matters"; the speech and timing sizes there are estimates. Slate's size is the total of the seven PNG files in docs/img/mascot/ on 2026-12-23.

**Rules:** Seconds = size in KB × 1000 × 8 × readers ÷ (bandwidth × 1,000,000). All readers start together and share the bandwidth equally. Nothing is cached, and no other traffic is present. The sim states these assumptions on screen. Waits of 60 seconds or more are also shown in minutes. Races are played faster than real time, and the speed-up is shown.

**Learner Activity:**

1. The learner reads a challenge and types the wait in seconds.
2. The learner starts the race. The download runs, and the model wait appears beside the learner's answer.
3. After four challenges, free racing unlocks. The learner chooses any two items, sets bandwidth and readers, and predicts the winner.
4. The learner should notice that changing the bandwidth never changes which item wins, only how long everybody suffers.

**Feedback:** Four challenges in a fixed order, two attempts each. Correct: "Right on time: <model value> seconds." First incorrect: "Not quite. Did you change bytes to bits, and count every reader?" Second incorrect: the "Feedback when wrong" text, and the challenge counts as missed. A count "Correct: n of 4" is shown. If the learner changes a quantity in free racing, the last result is cleared.

**Starting State:** Challenge 1 is shown with an empty answer box and no download running. The question on screen is "Thirty students open the same page. How long do they wait?"

**Chapter Anchors:** The chapter states 240 seconds, or four minutes, for a 10 MB video and about 4.7 seconds for a 194 KB talking character, both with 30 readers on 10 Mbps. It states that Bailey's poses weigh 5.6 MB and Slate's 4.4 MB.
</details>

### Text Compression: Sit on the Suitcase

**Text compression** makes a text file smaller by replacing repeated patterns with short references. The browser
expands it again on arrival, and not one character is lost. Web servers commonly do this for HTML, CSS, JavaScript,
SVG, and JSON, using methods called **gzip** and **Brotli**.

It works well on code because code repeats itself. A drawing written as text says `path`, `fill`, and `stroke`
hundreds of times. A PNG picture has already been compressed, so squeezing it again achieves about as much as
sitting on a suitcase that is already shut.

Here are two real files, before and after gzip:

| File | Original | After gzip | What is left |
|---|---|---|---|
| Bounce, a character drawn with code | 255 KB | 94 KB | 37% |
| Slate's neutral pose, a PNG picture | 785 KB | 783 KB | 99.8% |

You can run the same test. This command compresses a file, sends the result to a counter instead of saving it, and
prints the size in bytes. The original is not changed:

```bash
gzip -c slate.svg | wc -c
```

This is one reason the book turns pictures into SVG code. A picture that is also text can be squeezed, styled, and
moved. The habit to build is to always ask, "Is that the size on disk or the size sent over the network?" They can
be very different numbers, and only one of them keeps a classroom waiting.

### Video Delivery Costs: Popularity Is Expensive

Someone pays each time a file is delivered. **Video delivery cost** is what it takes to store video files and send
them to viewers, in money, in hosting limits, or both. The cost grows with three things: the size of each clip,
the number of clips, and the number of times they are watched. The last one is the trap. Success makes it worse.

Take a free host as an example.
[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) limits a
published site to 1 GB and sets a soft limit of 100 GB of traffic each month. Suppose your book has 100 mascot
clips:

| | 100 video clips at 10 MB | 100 lightweight clips at 95 KB |
|---|---|---|
| **Space used** | 1,000 MB, which is the entire site limit | 9.5 MB, plus about 0.1 MB for the character and player |
| **Plays that use 100 GB** | 10,000 | About 1,050,000 |
| **To change one word** | Render the clip again and upload 10 MB | Record the line again and upload about 95 KB |

Ten thousand plays sounds like plenty until you divide by 30 students. It is about 333 classes each playing one
clip.

None of this makes video bad. It is the right choice for promoting a book on YouTube, where the platform
stores the file and pays for the delivery. The rule for this book is simple: **big videos go to the video
platform, and small parts go in the textbook.** [Chapter 18](../18-rendering-promotional-videos/index.md) shows
how to make both from the same character.

!!! mascot-warning "Do Not Put the Movie in the Repository"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A large video added to Git stays in the history even after you delete it, so everyone who makes a full clone downloads your blooper forever. Keep rendered videos in a folder outside the project, and add `*.mp4` to `.gitignore` before you make the first one.

## The First Rule: Ask Before You Speak

Before we write any code, here is the rule that all of the code in this book must follow:

**Sound never starts, and a character never moves, unless the reader asks for it.**

"Asking" means pressing a control, or having turned on auto-play in the book's preferences. Opening a page is not
asking. Neither is scrolling. Moving the mouse near the mascot is not asking, even if the mascot was hoping.

The reason is easy to picture. Thirty students open the same page in a quiet room, and thirty clapperboards say
hello, each about half a second apart. The teacher will remember your book for years, but not the way you wanted.

!!! mascot-neutral "A Confession"
    ![Slate standing with a small smile](../../img/mascot/neutral.png){ class="mascot-admonition-img" }
    I make a loud noise for a living. I still wait for someone to say "action" before I do it, because a clap at the wrong moment ruins the scene for everybody.

The rule also protects individual readers. Some are using a screen reader that is already talking. Some find
unexpected motion distracting, or physically unpleasant. Some are in a library. For all of them, a quiet still
picture is the polite default, and Play is an invitation. [Chapter 17](../17-reader-choice-accessibility/index.md)
builds the preferences panel that puts readers in charge.

## Backstage: The Web Skills You Will Use

You have met most of these tools before. This section looks at them from the stage door, and asks what each one
does for a talking character. We will build one tiny page as we go. When it is finished, you will be able to click
a button and make Slate wave.

To follow along, make a folder with a subfolder named `img`. Save Slate's `neutral.png` and `welcome.png` from the
[mascot gallery](../../img/mascot/index.md) into it.

### HTML Page Structure: The Stage

**HTML page structure** is the arrangement of nested elements that says what is on a page and how the parts
belong together. If the page is a theater, HTML is the stage plan. It says that there is an actor, a caption, and a
button. It does not say what color they are or what happens when the button is pressed.

Save this as `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Say Hello to Slate</title>
  <link rel="stylesheet" href="slate.css">
</head>
<body>
  <main>
    <h1>Say Hello to Slate</h1>
    <figure id="slate" class="mascot">
      <img src="img/neutral.png" alt="Slate standing with a small smile">
      <figcaption>Slate is waiting for you.</figcaption>
    </figure>
    <button id="wave" type="button">Ask Slate to wave</button>
  </main>
  <script src="slate.js"></script>
</body>
</html>
```

Each choice here matters later in the book:

- **`<figure>` holds the actor and the caption together.** When we move, hide, or replace the character, they
  travel as one unit.
- **`id="slate"` is a name tag.** JavaScript will use it to find the character. An `id` must be used only once on a
  page, because two actors cannot answer to the same name.
- **`alt` describes the picture in words.** A reader who cannot see Slate still finds out what Slate is doing.
- **`<button>` is a real button.** It works with a mouse, a finger, a keyboard, and a screen reader, at no extra
  charge. A clickable `<div>` is a button in a false mustache, and keyboards are not fooled.
- **`<script>` comes last,** so that the character exists before the code goes looking for it.

!!! mascot-tip "Try It Without the Mouse"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Press Tab until the button is highlighted, and then press Space. If your mascot cannot be started that way, some of your readers cannot start it at all.

Nesting is the part to hold on to. The picture is *inside* the figure, which is *inside* the main area. In
[Chapter 4](../04-svg-graphics-for-characters/index.md), a character's hand will be inside its arm, and the arm will
be inside its body. That is why, when the arm moves, the hand politely goes along with it.

### CSS Styling: The Costume Department

**CSS styling** controls how elements look: size, color, position, and also rotation and movement. CSS finds elements
with a **selector** and applies a list of rules to them. In the selectors below, `.mascot` means "any element whose
class is mascot," and `.mascot.waving` means "a mascot that also has the class waving."

Two properties deserve an introduction, because you will use them constantly. `transform` moves, turns, or resizes an
element without disturbing its neighbors. `transform-origin` sets the fixed point that it turns around. Save this
as `slate.css`:

```css
.mascot {
  width: 160px;
  margin: 1rem 0;
}
.mascot img {
  width: auto;
  height: 160px;
  transform-origin: 50% 100%;
}
.mascot.waving img {
  transform: rotate(5deg);
}
```

The value `50% 100%` puts the fixed point halfway across the picture and all the way down, between Slate's feet.
Slate leans from the floor, as people do. Change it to `50% 50%` and Slate will turn around the middle, like a
rotisserie chicken. Try it once, for science. That fixed point is called a *pivot*, and it returns in
[Chapter 7](../07-rigging-a-character/index.md).

### JavaScript Programming: The Director

**JavaScript programming** is writing instructions that the browser carries out while the page is open. HTML set the
stage and CSS chose the costumes. JavaScript is the director, who says what happens, to whom, and when. In this book
it will choose mouth shapes, start the voice, and check many times a second whether everyone is still together.

You know the language, so here is the habit that matters most for characters: **describe the character's state,
and let one function draw it.** A *state* is a complete description of a situation, such as "welcome pose, waving
caption." Without this habit, one part of your code opens the mouth, another closes it, and Slate is left
chewing.

The function below takes three pieces of information: the name of a pose, a description of the picture, and the
words for the caption. It updates everything at once, so that the picture and the words can never disagree. This is
the first part of `slate.js`:

```js
const slate = document.querySelector("#slate");
const picture = slate.querySelector("img");
const caption = slate.querySelector("figcaption");
const button = document.querySelector("#wave");

function showPose(name, alt, words) {
  picture.src = `img/${name}.png`;
  picture.alt = alt;
  caption.textContent = words;
}
```

The first four lines find the actors and remember them, so that we do not have to search the building each time
we need one. Calling `showPose("welcome", "Slate waving with an open smile", "Hi!")` changes the picture, the
description, and the caption together.

Much later, `showPose` will grow into a function that takes a *time* instead of a name, and draws whatever Slate
should be doing at that instant. The idea will be the same: one description in, one complete picture out.

### The Document Object Model: The Live Set

The browser reads your HTML once. From it, the browser builds a tree of objects in memory called the **Document
Object Model**, or **DOM**. The HTML file is the blueprint, and the DOM is the actual set, with actors standing on
it. JavaScript changes the set and never touches the blueprint. That is why reloading the page puts everything back
the way it was, including Slate's dignity.

Each element becomes a **node** in the tree. A node inside another is its **child**, and the one outside is the
**parent**. For our page, the interesting part looks like this:

```text
main
├── h1            "Say Hello to Slate"
├── figure        #slate .mascot
│   ├── img       src="img/neutral.png"
│   └── figcaption  "Slate is waiting for you."
└── button        #wave "Ask Slate to wave"
```

The code uses three kinds of DOM operation, and between them they cover most of what this book needs:

1. **Find a node:** `document.querySelector("#slate")` returns the first element that matches.
2. **Change a node:** setting `picture.src` or `caption.textContent` updates the page.
3. **Change its classes:** `slate.classList.toggle("waving")` adds the class if it is missing and removes it if it
   is there. It returns `true` when the class was added.

Trace what happens when the class `waving` is added to the `figure`. The selector `.mascot.waving img` now matches the
picture inside it, so the browser applies the rotation, and Slate leans. JavaScript never mentioned an
angle. It described the situation, and CSS decided what that looks like. Keeping those two jobs apart will save you
from hunting through code for the number 5.

An SVG drawing placed directly in a page joins the DOM too, and every arm, eye, and eyebrow becomes a node. That is
the trick behind this whole book. If you can change a caption, you can raise an eyebrow.

!!! mascot-thinking "Where Do I Live, Exactly?"
    ![Slate looking up with one hand under their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Your HTML file still says "neutral," even while I am waving at you. So which one is the real me, the file or the tree? Open the Elements panel, click the button, and watch which one changes.

This interactive poster takes our page apart. Study the four parts, and then decide which one to open for each
repair job. The fourth part, a JSON file, is explained a little further on, so you may like to read that section
before you take the quiz.

#### Diagram: Anatomy of a Mascot Page Poster

<iframe src="../../sims/mascot-page-anatomy/main.html" width="100%" height="670px" scrolling="no" title="Interactive poster: Anatomy of a Mascot Page Poster"></iframe>

[View Poster Fullscreen](../../sims/mascot-page-anatomy/main.html){ .md-button }

<details markdown="1">
<summary>Anatomy of a Mascot Page Poster</summary>
Type: infographic
**sim-id:** mascot-page-anatomy<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/search-microsims/tree/main/docs/sims/html-architecture<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>
**Learning Objective:** The learner will classify eight change requests by the file that should be edited: HTML, CSS, JavaScript, or JSON.

**Prerequisites:** HTML page structure, CSS styling, JavaScript programming, Document Object Model (defined in the sections above) and JSON data format (defined in the section "JSON Data Format: The Cue Sheet" below).

**Evidence of Mastery:** The learner chooses one file for each of the eight requests. A choice is correct when it matches the "Correct file" column. Mastery is 7 of 8 correct on the first attempt.

**Misconceptions:** (1) Any visible change belongs in the HTML. (2) JavaScript should contain the size and angle of everything. (3) The words and times for a clip belong in the code.

**Instructional Rationale:** Deciding where a change belongs makes the learner use the role of each file, which is the understanding they need when they direct an AI assistant or fix a bug.

**Content:**

Explore mode shows the finished page with four parts. Selecting a part highlights what it controls:

| Part | Theater role | What it controls on this page | Text shown |
|---|---|---|---|
| index.html | The stage | The figure, picture, caption, and button | "Says what is on the page and what is inside what." |
| slate.css | The costume department | The size, the lean, and the point Slate leans from | "Says how things look, and how they look when they are waving." |
| slate.js | The director | Which pose is shown, and what happens on a click | "Says what happens, and when." |
| hello.json | The cue sheet | The caption, the sound file, and the time of each word | "Holds the facts about one clip, with no instructions." |

Quiz mode shows these requests:

| # | Request shown to the learner | Correct file | Why (shown as feedback) |
|---|---|---|---|
| 1 | "Make Slate a little bigger." | CSS | Size is appearance. |
| 2 | "Add a second button beside the first." | HTML | A new thing on the page belongs in the structure. |
| 3 | "The word 'Slate' starts at 0.80 seconds, not 0.74." | JSON | The time of a word is a fact about one clip. |
| 4 | "Show the thinking pose on every third click." | JavaScript | It is a decision about what happens, and when. |
| 5 | "Lean by 8 degrees instead of 5." | CSS | The angle is part of how waving looks. |
| 6 | "The picture has no description when the page first loads." | HTML | The starting description is an attribute of the picture element. |
| 7 | "Use a new recording for this clip." | JSON | The name of the sound file is stored with the clip's other facts. |
| 8 | "Clicking the button twice should bring back the neutral pose." | JavaScript | Responding to clicks is the director's job. |

**Provenance:** The files are the working example in the section "Backstage: The Web Skills You Will Use" and the JSON file in the section "JSON Data Format: The Cue Sheet." Requests were written for this poster.

**Rules:** Each request has exactly one correct file. A file can be the answer more than once.

**Learner Activity:**

1. The learner selects each of the four parts and sees what it controls on the page.
2. The learner starts the quiz and reads one request at a time.
3. The learner commits to a file. The poster shows the reason and highlights the affected part of the page.
4. After eight requests, the learner reviews the ones that were missed.

**Feedback:** Eight requests in a fixed order, one attempt each. Correct: "Right department." plus the Why text. Incorrect: "Wrong door." plus the correct file and the Why text. A count "Correct: n of 8" is shown. The quiz can be restarted.

**Starting State:** The finished page is shown with Slate in the neutral pose and all four parts closed. The question on screen is "Something needs fixing. Whose door do you knock on?"

**Chapter Anchors:** The lean is 5 degrees. The word "Slate" starts at 0.74 seconds. The files are named index.html, slate.css, slate.js, and hello.json.
</details>

### DOM Events: Waiting for the Cue

A **DOM event** is a message from the browser that something has happened: a click, a key press, a sound that
finished. Your code asks to be told about an event by adding a **listener**, which is a function that the browser
will call when the event arrives.

The important word is *when*. Until the cue comes, the listener does nothing at all. It is an actor standing in the
wings, which makes events the natural way to keep our first rule. If the only code that starts a voice is inside a
click listener, then the voice cannot start without a click.

Add this to the end of `slate.js`. The click listener switches the `waving` class, checks whether it was added, and
then shows the matching pose. It also changes the button's label, so that the button always says what it will do next:

```js
button.addEventListener("click", () => {
  const isWaving = slate.classList.toggle("waving");
  if (isWaving) {
    showPose("welcome", "Slate waving with an open smile",
             "Hi! I was hoping you would click that.");
    button.textContent = "Let Slate rest";
  } else {
    showPose("neutral", "Slate standing with a small smile",
             "Slate is waiting for you.");
    button.textContent = "Ask Slate to wave";
  }
});
```

Open `index.html` and press the button. Slate waves! You have made a two-frame animation that starts only when
asked. It has a caption, and it works from the keyboard. It is also the simplest version of a real technique called **pose swap**, which you will use for quick promos.

Events are also how a page finds out about sound. An audio element sends an event named `ended` when it finishes.
That is the cue to close the mouth, which is the moment many first attempts forget. The voice stops, and the
character stands there, mouth open, as if it had just remembered the oven.

Events also bring a surprise about *order*. All of the code in a listener finishes before the browser redraws the
page. Work out the order of a single click in this MicroSim.

#### Diagram: Click to Wave Tracer

<iframe src="../../sims/click-to-wave-tracer/main.html" width="100%" height="938px" scrolling="no" title="Interactive MicroSim: Click to Wave Tracer"></iframe>

[Run Click to Wave Tracer Fullscreen](../../sims/click-to-wave-tracer/main.html){ .md-button }

<details markdown="1">
<summary>Click to Wave Tracer</summary>
Type: microsim
**sim-id:** click-to-wave-tracer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** infer<br/>
**Learning Objective:** The learner will infer the order of the seven things that happen between the reader's first click and Slate's wave, given the code in this chapter.

**Prerequisites:** DOM, DOM event, listener, class, the function showPose (all defined in the sections "JavaScript Programming," "The Document Object Model," and "DOM Events" above).

**Evidence of Mastery:** Before each step is revealed, the learner chooses what happens next from the steps that remain. A choice is correct when it is the next step in Content. Mastery is 5 of the first 6 choices correct on the first attempt. The seventh step is the only one left, so it is not counted.

**Misconceptions:** (1) The page is redrawn after every line of code. (2) The listener runs once when the page loads. (3) The class changes because the picture changed.

**Instructional Rationale:** Predicting each step before it is revealed exposes the learner's mental model of events. Stepping, instead of continuous animation, keeps the code and the page visible together.

**Content:**

The code from the section "DOM Events: Waiting for the Cue" is shown, along with the page as the reader sees it. Seven steps occur after the first click:

| Order | Step shown to the learner | What the sim highlights | Why it comes next (shown as feedback) |
|---|---|---|---|
| 1 | The browser sends a click event to the button | The button | Nothing in the listener can run until there is a cue. |
| 2 | The browser calls the listener | The addEventListener line | The listener was registered earlier and has been waiting. |
| 3 | The class "waving" is added, and isWaving becomes true | The classList.toggle line | This is the first line inside the listener. |
| 4 | showPose changes the picture's source and description | The picture.src and picture.alt lines | isWaving is true, so the first branch runs, and these are the first lines of showPose. |
| 5 | showPose changes the caption | The caption.textContent line | It is the last line of showPose. |
| 6 | The button label becomes "Let Slate rest" | The button.textContent line | showPose has finished, so the listener carries on. |
| 7 | The browser redraws the page | The page | The browser waits for the listener to finish before it draws. |

The steps are offered in this shuffled order: 5, 2, 7, 4, 1, 6, 3.

**Provenance:** The code is slate.js, as printed in the sections "JavaScript Programming" and "DOM Events" of this chapter.

**Rules:** The seven steps always occur in the order given. The page shown in the sim does not change until step 7. The sim treats welcome.png as already loaded, and says that an image that is not loaded yet appears a little later.

**Learner Activity:**

1. The learner clicks the button on the sim's copy of the page.
2. The learner chooses what happens next from the steps that remain.
3. The sim runs that step, highlights the line of code, and shows the current class, picture, caption, and label values.
4. The learner repeats this for all seven steps and should notice that the values change several times while the page stays the same.
5. The learner can step through the second click, which returns Slate to neutral. This is exploration and is not scored.

**Feedback:** Seven steps, two attempts at each. Correct: "Yes." plus the Why text. First incorrect: "Not yet. What has to happen before that?" Second incorrect: the correct step and its Why text are shown. A count "Correct on the first try: n of 6" is shown at the end.

**Starting State:** Slate is in the neutral pose, the button reads "Ask Slate to wave," and no step has run. The question on screen is "You click. What happens first?"

**Chapter Anchors:** There are seven steps. All of the listener's code finishes before the browser redraws the page. The button labels are "Ask Slate to wave" and "Let Slate rest."
</details>

### JavaScript Promises: "It's in the Mail"

Some jobs take time. Fetching a file or starting a sound may take a few milliseconds or a few seconds, and the page
must not freeze while it waits. A **JavaScript promise** is an object that stands for a result that is not ready yet.
It ends in one of two ways: it is **resolved**, which means that the job worked, or **rejected**, which means that it
did not.

The keyword `await` pauses *this function* until the promise is settled, while the rest of the page carries on. If
the promise is rejected, control jumps to the `catch` block.

Here is the promise you will meet most often in this book. Calling `play()` on an audio element
[returns a promise](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play), because the browser may
say no. In this example, `audio` is an audio element, and `button` and `caption` are the ones from our page:

```js
async function sayHello() {
  try {
    await audio.play();
    button.textContent = "Pause";
  } catch (error) {
    caption.textContent = "Press Play when you are ready.";
  }
}
```

The button changes to "Pause" only after the sound has really started. If the browser blocks the sound, perhaps
because the reader has not interacted with the page, the promise is rejected with an error named `NotAllowedError`.
The reader sees a friendly caption, and Slate does not stand there miming to silence.

The common mistake is to start the mouth moving on the line *after* `play()` without waiting. On your fast laptop it
looks perfect. On a slow connection the mouth sets off alone, and the voice arrives later, out of breath.

!!! mascot-encourage "Promises Bend Everybody's Brain"
    ![Slate giving a thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If code that runs "later" makes you squint, you are in good company. You already understand the idea, because you have ordered a pizza and done something else until it came. Read `await` as "when the pizza arrives," and try the function again.

### JSON Data Format: The Cue Sheet

**JSON** is a text format for storing data as named values and lists. It holds facts and no instructions. Python can
write it, JavaScript can read it, and a person can open it and see what went wrong. That makes it the ideal way to hand
work from one tool to another.

In a theater, the cue sheet tells the crew when each thing happens. In this book, every clip has a cue sheet in JSON.
The one below names the character, the sound file, and the caption. Then it lists each word with its `start` and `end`,
in seconds from the beginning of the recording. The times here are made up for the example:

```json
{
  "character": "Slate",
  "audio": "hello.mp3",
  "caption": "Hi, I'm Slate!",
  "words": [
    { "text": "Hi", "start": 0.10, "end": 0.38 },
    { "text": "I'm", "start": 0.55, "end": 0.74 },
    { "text": "Slate", "start": 0.74, "end": 1.25 }
  ]
}
```

Read it as a director would. Slate starts speaking a tenth of a second in. There is a short pause between 0.38 and
0.55, so the mouth should close. "I'm" runs straight into "Slate" at 0.74 with no gap, so the lips must close for
the *M* and be ready for the *S* at once.

You learned all of that from three lines of data. That is why we keep the facts in JSON and out of the code. To give
Slate a new line, you change the file. The player does not change at all.

!!! mascot-neutral "Seconds, Please"
    ![Slate standing with a small smile](../../img/mascot/neutral.png){ class="mascot-admonition-img" }
    My whole career fits in the space between 0.74 and 1.25. You would be amazed at what an actor can do in half a second, and how much worse it looks when it is the wrong half.

JSON is fussy. It needs double quotes, and it allows neither comments nor a comma after the last item. If a clip refuses
to load, suspect a comma first. It is nearly always a comma.

### Browser Developer Tools: The Backstage Pass

**Browser developer tools** are panels, built into the browser, that show what a page is really doing. Open them by
right-clicking the page and choosing Inspect. Three panels do most of the work in this book:

- **Elements** shows the live DOM. Click the button on our page and watch the class `waving` appear and vanish.
- **Console** shows errors and lets you run a line of JavaScript. Try `showPose("welcome", "Slate waving", "Boo!")`.
- **Network** lists every file with its size, both as sent and after expanding. It can also imitate a slow connection.

Make a habit of that last one. Set the Network panel to a slow speed and reload your page. You are now sitting at the
back of a classroom, far from the router, and it is a humbling place to be.

### Command Line Basics: Talking to the Crew

The **command line** is a text window where you type an instruction and the computer carries it out. Many of the tools
in this book have no buttons. The voice generators, the tracing scripts, and the video renderer all wait backstage
for a typed command.

Most commands have the same shape: the name of a program, then **options** that adjust it, then the files to work on.
Look at this one:

```bash
ls -lh img
```

Here `ls` lists files, `-lh` asks for details with sizes that people can read, and `img` is the folder to look in. It
is the quickest way to find out which picture has been eating too much.

You will need one command right away. Later in the book, pages load JSON files, and browsers normally refuse to do
that for a page opened straight from your disk. The cure is a small web server on your own computer. From inside your
project folder, run:

```bash
python3 -m http.server 8000
```

This starts Python's built-in server on **port** 8000, which is the numbered door that the browser will knock on. Open
`http://localhost:8000` to see your page. Press Control+C in the terminal when you want to stop the server. On
Windows, you may need to type `py` instead of `python3`.

One rule for safety: before you run a command that you were given by a website, a chatbot, or a clapperboard, make sure
you know what each part of it does. If you do not, ask first.

### Static Website Hosting: No Kitchen Required

**Static website hosting** means storing finished files on a web server that sends them exactly as they are. The server
runs none of your code, has no database to look after, and makes no decisions. It is a vending machine: the reader
presses a button, and the same item drops out each time.

A **dynamic** site is more like a restaurant, where a program prepares each page to order. That is powerful, but someone
has to staff the kitchen, pay for it, and lock it up at night.

Static hosting suits a textbook very well:

- **It is cheap.** Many hosts serve static files at no charge, within limits.
- **It is hard to break.** There is no program on the server to crash during second period.
- **It goes anywhere.** The same folder of files works on GitHub Pages, on a district's web server, or on one computer
  in a school with no internet connection, as long as the files it needs are in the folder.

The last point has a consequence. You do not know what address your book will have. So write links that are
**relative**, which means that they start from the current page:

| Link style | Example | What happens when the book moves |
|---|---|---|
| Relative | `img/welcome.png` | It keeps working. |
| Fixed address | `https://my-school.example/book/img/welcome.png` | It breaks, or it quietly keeps depending on the old server. |

Our little page uses `img/neutral.png`, so you can copy its folder to a USB stick, hand it to a friend, and Slate
will wave there too.

### Build Time and Run Time: Rehearsal and Performance

If the server runs no code, who creates the voice and works out the times? You do, earlier.

**Build time** is when the author's computer prepares the files for the book. **Run time** is when a reader's browser
uses those files. Build time is the rehearsal, and run time is the performance.

The difference decides who waits and who pays. Suppose making a voice clip takes 20 seconds and needs a powerful
program. At build time, you wait 20 seconds, once, and have a sandwich. At run time, *every reader* would wait 20 seconds,
every time, and their school's old laptops would need to run that program.

So the rule is: **do the heavy work once, at build time, and leave only quick, light work for run time.** For one line
from Slate, it divides like this:

1. **Build time:** write the line, generate the voice, find the time of each word, and save the sound and the JSON.
2. **Run time:** load those two small files when the reader presses Play, start the sound, and draw the matching
   mouth.

!!! mascot-tip "Ask Who Is Waiting"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When you are not sure where a job belongs, picture who sits there while it runs. If it is you, with a sandwich, it is build time. If it is thirty students, move it.

This also keeps secrets safe. If a voice service needs a password-like key, the key stays on the author's computer.
Anything sent to the browser can be read by the reader, however deeply you bury it.

Try sorting these jobs yourself.

#### Diagram: Rehearsal or Performance?

<iframe src="../../sims/build-or-run-sorter/main.html" width="100%" height="567px" scrolling="no" title="Interactive MicroSim: Rehearsal or Performance?"></iframe>

[Run Rehearsal or Performance Fullscreen](../../sims/build-or-run-sorter/main.html){ .md-button }

<details markdown="1">
<summary>Rehearsal or Performance?</summary>
Type: microsim
**sim-id:** build-or-run-sorter<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>
**Learning Objective:** The learner will classify ten jobs in a talking-mascot project as build time or run time.

**Prerequisites:** static website hosting, build time, run time (all defined in the sections "Static Website Hosting" and "Build Time and Run Time" above).

**Evidence of Mastery:** The learner places each of the ten jobs in Rehearsal (build time) or Performance (run time). A placement is correct when it matches the answer column. Mastery is 9 of 10 correct on the first attempt.

**Misconceptions:** (1) The voice is generated when the reader presses Play. (2) Everything written in JavaScript happens at build time. (3) An API key hidden in the page's code is safe.

**Instructional Rationale:** Sorting real jobs makes the learner ask who does the work and when, which is the distinction that matters in later chapters.

**Content:**

| # | Job shown to the learner | Correct answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | Generate Slate's voice from a script | Rehearsal | It is slow work that needs doing only once. |
| 2 | Start the sound after a click | Performance | Only the reader's browser knows when the reader clicked. |
| 3 | Find the start and end time of every word | Rehearsal | The recording does not change, so neither do its times. |
| 4 | Choose the mouth shape for this instant | Performance | It depends on how far the sound has played. |
| 5 | Turn a PNG drawing into SVG shapes | Rehearsal | The artwork is prepared once and reused by everyone. |
| 6 | Check whether the reader has turned the sound off | Performance | It is the reader's choice, made on the reader's device. |
| 7 | Use a secret key to call a paid voice service | Rehearsal | A key sent to the browser can be read by anyone. |
| 8 | Pause the clip when the reader leaves the tab | Performance | It responds to something the reader does. |
| 9 | Save the word times as a JSON file | Rehearsal | The file is part of the finished book. |
| 10 | Move the eyelids for a blink during a clip | Performance | The browser draws the frames as they are needed. |

**Provenance:** The division of work comes from the section "Build Time and Run Time: Rehearsal and Performance" and from the workflow in the course description.

**Rules:** Each job has exactly one correct answer: five are Rehearsal and five are Performance. The sim does not tell the learner about the even split. It assumes the static site described in this chapter.

**Learner Activity:**

1. The learner reads one job at a time.
2. The learner sends it to Rehearsal or Performance.
3. The sim shows the reason. Jobs placed correctly join a picture of the author's computer or the reader's browser.
4. After ten jobs, the learner compares the two finished groups and reviews any that were missed.

**Feedback:** Ten jobs in shuffled order, one attempt each. Correct: "Places, everyone!" plus the Why text. Incorrect: "Wrong side of the curtain." plus the Why text. A count "Correct: n of 10" is shown. The set can be restarted.

**Starting State:** Both groups are empty, and the first job is waiting. The question on screen is "Does this happen in rehearsal, or in front of the audience?"

**Chapter Anchors:** Build time is called the rehearsal and run time the performance. Voice generation and word timing happen at build time.
</details>

## Before You Go

Here is what this chapter was really about, in seven lines:

- An **intelligent textbook** responds to its reader, and a **MicroSim** is a small machine for exploring one idea.
- A **textbook mascot** is a signal, not a decoration. Its **seven poses** each have one job.
- **Character identity** is a list of what never changes, along with a few rules for what does.
- **Animation** is still pictures plus timing, and the timing does the acting.
- **Bandwidth** is shared. Send the recipe, not the cake.
- **Sound and motion wait to be asked.** Always.
- HTML is the stage, CSS is the costumes, JavaScript is the director, JSON is the cue sheet, and the heavy work happens
  in rehearsal.

### Take Two: Try It Yourself

1. **Add a third pose.** Save Slate's `thinking.png` into your `img` folder and change `slate.js` so that the button
   cycles through neutral, welcome, and thinking.
2. **Weigh your page.** Open the Network panel and reload. Which file is the heaviest? Predict the answer first.
3. **Do the classroom arithmetic.** Use the total from step 2 to estimate the wait for 30 students on a 10 Mbps
   connection. Would you want to be the teacher?
4. **Start a character sheet.** Name a mascot for a subject you love. List five features that must never change and
   three that may.

??? question "Check your thinking"
    1. One approach is to keep the three poses in an array and add one to an index on each click, returning to zero
       after the last. Remember to give each pose its own `alt` text and caption. If you keep the `waving` class, add it
       only for the welcome pose.
    2. It is almost certainly a picture. The HTML, CSS, and JavaScript together come to a few kilobytes, while each
       pose is hundreds.
    3. Divide the total in kilobytes by 1,000 to get megabytes. Multiply by 8 and by 30, and then divide by 10. A page
       with 2 MB of pictures takes about 48 seconds.
    4. Give the five fixed features to a friend, without a picture, and ask for a sketch. If you recognize your mascot,
       the list is doing its job.

You now have a character that waves on request and a good idea of what it should weigh. What you do not have yet is a
reason to make it talk. [Chapter 2](../02-learning-research/index.md) asks when animation helps people learn, and when
the best thing a mascot can do is stand still and look supportive.

!!! mascot-celebration "That's a Wrap on Chapter 1!"
    ![Slate jumping with both arms raised among pieces of confetti](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You worked out why a whole class can load a talking character in seconds, and you made me wave using a button, a class, and one honest event listener. I have been waiting to do that since I was drawn. I'll get the broom.

[See Annotated References](./references.md)
