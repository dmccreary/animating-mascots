---
title: "Creating Character Art with AI"
description: "Shows how to use AI image tools to create a consistent set of mascot poses and prepare them for tracing, then turn the master drawing into one short reference clip."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 11:41:08"
version: 1.11
---

# Creating Character Art with AI

## Summary

This chapter shows how to use AI image tools to create a consistent set of mascot poses and prepare them for tracing, then turn the master drawing into one short reference clip. It covers writing prompts, using reference sheets, spotting common AI drawing errors, and separating a character from its background. The reference clip, made with an image-to-video model, later supplies the mascot's voice, mouth shapes, and gestures. After this chapter, students will be able to produce a master drawing and a matched set of poses, write a prompt for a reference clip, and pull out its key frames.

## Concepts Covered

This chapter covers the following 25 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| AI Assistants | 2353 |
| Prompt Writing | 2344 |
| Reviewing AI Output | 345 |
| Text-to-Image Generation | 1982 |
| Image-to-Image Generation | 508 |
| Character Reference Sheets | 810 |
| Character Consistency | 478 |
| Flat Color Art Style | 332 |
| Clear Outlines | 331 |
| Limb Separation in Art | 331 |
| AI Drawing Errors | 331 |
| Transparent Backgrounds | 561 |
| Background Removal | 519 |
| Edge Color Cleanup | 331 |
| Image Trimming | 41 |
| Pose Registration | 40 |
| Segmentation Masks | 187 |
| Segment Anything Model | 89 |
| Inpainting | 9 |
| Master Drawing | 477 |
| Animation-Ready Art | 330 |
| Image-to-Video Generation | 20 |
| Mascot Reference Clip | 19 |
| Reference Clip Prompt | 6 |
| Video Frame Extraction | 12 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 3: Principles of Animation](../03-principles-of-animation/index.md)
- [Chapter 4: SVG Graphics for Characters](../04-svg-graphics-for-characters/index.md)

---

!!! mascot-welcome "Casting Call"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    By the end of this chapter you will have a plan for producing a matched set of poses, a master drawing, and one short clip of your mascot talking. I have been through this process personally, and I only came out with the wrong number of fingers a few times. Sound and picture, together!

[Chapter 4](../04-svg-graphics-for-characters/index.md) showed how to describe a character with shapes. Somebody still has to decide what the character looks like. You do not need to draw well for this chapter. You need to *describe* well and *look* carefully, and those are learnable skills.

## Working With an AI Helper

### AI Assistants

An **AI assistant** is a program that you instruct in ordinary language and that responds with text, code, or images. A chat assistant answers in a conversation. A **coding agent** can also read your project's files, run commands, and change code. An **image generator** makes pictures. One product may do several of these.

An assistant is quick, tireless, and confident. The third quality is the one to manage. It produces plausible work, which is not the same as correct work. Think of it as a talented new colleague who has never seen your project and will not say "I'm not sure" unless invited to.

| Job in this chapter | Which helper | What you still do |
|---|---|---|
| Draft a character description | Chat assistant | Decide what is true of your character |
| Draw poses | Image generator | Inspect every picture |
| Trim and line up images | Coding agent | Check the results by eye |
| Make a reference clip | Video generator | Watch it frame by frame |

Worked example: you ask a coding agent to "clean up the pose images." It might trim them, resize them, or both, and it might overwrite your only originals. A better request names the files, the change, and the guard rail: "Trim the transparent border from each PNG in `img/mascot/`, leaving 4 pixels. Write the results to a new folder. Do not change the originals. Show me the sizes before and after."

### Prompt Writing

**Prompt writing** is composing the instructions you give an AI model so that the result is what you need. A good prompt is a good brief to a person: it says what to make, for what purpose, under what limits.

A dependable image prompt has six parts:

1. **Subject:** who or what, described concretely
2. **Pose and expression:** what the character is doing
3. **Style:** flat vector cartoon, even outline, and so on
4. **Colors:** named, with hex codes
5. **Requirements:** what must be true, such as open space between arms and body
6. **Exclusions:** what must be absent, such as text or shadows

Compare two requests for the same picture.

| Weak | Strong |
|---|---|
| "A cute clapperboard mascot waving." | "A flat vector cartoon of a film clapperboard with a face. Square indigo (#3F51B5) frame, cream face panel, one striped clapper stick hinged at the viewer's upper left. Waving with the hand on the viewer's right, open smile. Arms clear of the body. No text, no shadows, transparent background." |

The weak prompt leaves dozens of decisions to chance, and chance has strong opinions about hats. Note that the strong one says where the hinge is *from the viewer's side*. Words such as "left" are ambiguous for a character facing you.

!!! mascot-tip "Change One Thing per Take"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When a result is nearly right, do not rewrite the whole prompt. Change one line, generate again, and compare. Otherwise you cannot tell which edit fixed the hinge and which one gave me a mustache.

Worked example, building the brief one part at a time. Each line below was added because of a fault the previous version allowed:

| Version | Added | Fault it prevents |
|---|---|---|
| 1 | "A clapperboard mascot" | None yet; almost anything qualifies |
| 2 | "with a face, two arms, and two legs" | A board with eyes and no way to gesture |
| 3 | "one striped stick hinged at the viewer's upper left" | A hinge that changes sides between poses |
| 4 | "flat vector cartoon, five named colors" | Soft 3D shading that cannot be traced |
| 5 | "arms clear of the body" | Limbs fused to the frame |
| 6 | "no text, transparent background" | A board with garbled lettering on a white box |

You do not need to foresee every fault. Start with the six parts, then add a line each time the model surprises you. Keep the finished prompt in a file beside the art, because next month you will not remember which sentence did the work.

### Reviewing AI Output

**Reviewing AI output** is checking what an assistant produced against what you asked for, before you rely on it. Review is not a glance followed by a warm feeling. Use a written list, so that the tenth picture gets the same attention as the first.

This is the list used for Slate's poses:

- The hinge bolt is on the viewer's left, and there is only one clapper stick.
- Each hand has one thumb and three fingers.
- The face is fully visible, and the board has no writing on it.
- The colors are flat, with no shading or shadow.
- The background is truly transparent, not a painted checkerboard.

Each line is a yes or no question. "Does it look good?" is not. For code, the same habit means running it and looking at the rendered result. For a clip, it means watching with sound, without sound, and frame by frame.

!!! mascot-warning "Confident Is Not Correct"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    An assistant may tell you it followed every instruction when it did not. It is describing its intention, not inspecting its picture. Count the fingers yourself, every single time.

Worked example: you asked a coding agent to trim seven pose images, and it reports "Done. All images trimmed successfully." Review the claim, not the sentence:

1. **Count the files.** Are there seven outputs, with the expected names?
2. **Check the originals.** Are they untouched?
3. **Compare sizes.** Did each output get smaller or stay the same? One that did not shrink at all may have a stray speck in a corner.
4. **Look.** Open all seven on a dark page. Is any hand or shoe cut off?

Four checks take about a minute. The second one protects work that you might not be able to recreate, since an image generator will not give you the same picture twice. Match the effort to the risk: a draft joke needs a glance, and a command that changes files needs all four.

## Drawing the Character

### Text-to-Image Generation

**Text-to-image generation** makes a new picture from a written description. The model has learned from many captioned pictures which visual features tend to go with which words. It does not assemble your character from parts, and it keeps no drawing file. Each run starts from random noise, so the same prompt gives a different picture each time.

That has practical consequences. Expect to generate several candidates and choose. Ask for a large image, at least 1024 by 1024 pixels, because later tracing and enlarging benefit. The result is a raster image with no layers, so nothing in it knows that it is an arm. Counting and spatial instructions, such as "three fingers" or "on the viewer's left," are followed less reliably than general style words.

Worked example: you want the neutral pose. Generate four candidates from one prompt. Reject any with a mirrored hinge or merged arms. Of those left, choose the one with the simplest shapes, not the most charming shading, because you will have to trace every shape.

| You write | The model tends to handle it |
|---|---|
| "flat vector cartoon" | Well, since it names a familiar look |
| "indigo frame, cream face" | Fairly well, though the exact hex value may drift |
| "a thumb and three fingers" | Unreliably, so count them |
| "hinge on the viewer's left" | Unreliably, so check the side |
| "exactly the same as before" | Not at all, because it has no memory of "before" |

The last row is why the next technique exists. A description can only narrow the field. A picture can point at the one character you mean.

### Image-to-Image Generation

**Image-to-image generation** starts from a picture you supply, plus a prompt that says what to change. It is how you ask for "the same character, now waving." The supplied picture is a **reference image**. It carries details that words describe badly, such as the exact curve of a shoe.

The prompt should say both what to keep and what to change: "Match the attached reference exactly in design, colors, proportions, and line thickness. Change only the pose and expression." Without that first sentence, the model treats your picture as a mood.

Always attach the **original** approved picture, not the previous result. If pose 2 is made from pose 1, and pose 3 from pose 2, small errors pile up like a whispering game, and by pose 7 you have a cousin.

Worked example: you have an approved neutral Slate and want the warning pose. Attach `neutral.png` and write: "Match the attached reference image of Slate exactly in design, colors, proportions, and line thickness. Change only the pose and expression. Slate holds up both hands, palms forward, with a serious, careful face. The clapper stick is closed." The first two sentences protect identity, and the last two request the change.

| Request | Likely result |
|---|---|
| Reference plus "change only the pose" | The same character, moved |
| Reference with no instruction about keeping | A new take on the idea, with its own choices |
| Text only, no reference | A relative who shares a surname |

#### Diagram: Mascot Prompt Builder

<iframe src="../../sims/mascot-prompt-builder/main.html" width="100%" height="803px" scrolling="no" title="Interactive MicroSim: Mascot Prompt Builder"></iframe>

[Run Mascot Prompt Builder Fullscreen](../../sims/mascot-prompt-builder/main.html){ .md-button }

<details markdown="1">
<summary>Mascot Prompt Builder</summary>
Type: microsim
**sim-id:** mascot-prompt-builder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/infographics/tree/main/docs/sims/ai-image-prompt-builder<br/>
**Bloom Level:** Create<br/>
**Bloom Verb:** construct<br/>

**Learning Objective:** The learner will construct a pose prompt that contains all six parts and avoids four known ambiguities.

**Prerequisites:** prompt, the six parts of an image prompt, text-to-image and image-to-image generation, reference image (defined in the sections above).

**Evidence of Mastery:** The learner assembles a prompt by choosing one phrase for each of the six parts and whether to attach the reference. It passes when all seven choices are the correct ones. Mastery is a passing prompt.

**Misconceptions:** (1) Shorter prompts give the model helpful freedom. (2) "Left" is clear for a facing character. (3) Attaching the previous result keeps a character consistent.

**Instructional Rationale:** Building from alternatives that each fail in a known way makes the reason for each part visible.

**Content:**

| Part | Correct phrase | Weak phrase | Why the weak one fails (shown as feedback) |
|---|---|---|---|
| Subject | "A film clapperboard with a face, arms, and legs; square indigo frame; one stick hinged at the viewer's upper left" | "A cute movie mascot" | The model chooses the body, and the hinge side. |
| Pose | "Waving with the raised hand on the viewer's right, open smile" | "Waving with its left hand" | Left for whom? |
| Style | "Flat vector cartoon, solid fills, even navy outline" | "Make it look professional" | It names no visible property. |
| Colors | "Indigo #3F51B5, orange #FF9800, cream #FFF3DC, navy #1A237E, white" | "Blue and orange" | There are many blues. |
| Requirements | "Arms and legs clear of the body, with open space between them" | "Show the whole character nicely" | Merged limbs cannot be separated. |
| Exclusions | "No text, shadows, gradients, or background" | "Keep it clean" | "Clean" does not exclude a shadow. |
| Reference | "Attach the approved neutral drawing" | "Attach the last pose generated" | Errors accumulate from copy to copy. |

**Provenance:** The correct phrases are condensed from docs/img/mascot/image-prompts.md in this repository. The weak phrases were written for this sim.

**Rules:** The sim assembles the text and does not call an image generator. It says so. Phrases are offered in shuffled order.

**Learner Activity:**

1. The learner chooses a phrase for each part and sees the prompt grow.
2. The learner checks the prompt.
3. The sim marks weak parts and explains each.
4. The learner revises and checks again.

**Feedback:** Unlimited checks. All correct: "That brief would survive a stranger." Otherwise the Why text for each weak part and a count "n of 7 parts are solid".

**Starting State:** An empty prompt with seven unfilled slots. The question on screen is "Can you brief an artist who has never met Slate?"

**Chapter Anchors:** A prompt has six parts, and the reference image is the approved original.
</details>

## Keeping Slate the Same

### Character Reference Sheets

A **character reference sheet** is the single document that records how a character looks, for people and AI tools alike. It has two forms. A *written* sheet states features and rules, like Slate's table in [Chapter 1](../01-meet-the-talking-mascot/index.md). A *picture* sheet shows the character from the front and in a few poses with notes. You want the written one from the first day, since it can be pasted into a prompt.

Worked example, the start of a sheet for a new mascot:

```markdown
A good sheet separates three kinds of statement, because they are checked differently:

| Kind | Example from Slate's sheet | Checked by |
|---|---|---|
| Fixed look | The hinge is on the viewer's left | Looking at any picture |
| Meaningful variation | A closed stick means careful | Comparing pose with purpose |
| Personality and voice | Precise, upbeat, patient | Reading the script aloud |

Keep the description you paste into prompts as one unbroken paragraph inside the sheet. When the design changes, edit it there first, and copy it everywhere else, so that two prompts never describe two different characters.

## Pip the Pencil
- Body: yellow (#FFCA28) hexagonal pencil, twice as tall as wide
- Top: pink eraser, always upright
- Face: two round eyes and one mouth, below the eraser band
- Hands: thumb and three fingers
- Never: a nose, glasses, or writing on the body
- May change: eyebrows, mouth, arm positions, lean
```

Every line is checkable in a picture. "Friendly vibe" is welcome in the personality section and useless in this one.

### Character Consistency

**Character consistency** means that the character is recognizably the same in every picture: same proportions, colors, features, and line weight. A generator does not remember your mascot, so consistency is your job. Four habits do most of it:

1. Paste the same full description into every prompt, word for word.
2. Attach the same approved reference picture every time.
3. Change only the pose in each request.
4. Compare each result side by side with the reference, at large and small sizes.

Worked example: you receive a tip pose in which the frame is thinner and the shoes are longer. Do not accept it because the gesture is good. Regenerate with the reference attached and a sentence naming the fault: "The frame must be as thick as in the reference." If two tries fail, keep the closest one and correct it during tracing, where you control every point.

!!! mascot-thinking "Who Remembers the Character?"
    ![Slate looking up with one hand under their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The model does not. The files do. Your written sheet and your approved drawing are where I actually live, and every new picture is an audition to play me.

| Check | How to test it | Slate's standard |
|---|---|---|
| Proportion | Compare the board's width and height | Square |
| Color | Pick a pixel from the frame | `#3F51B5`, or very close |
| Line weight | View both at the same board width | Even, medium navy outline |
| Features | Read the sheet line by line | Hinge left, no nose |
| Small size | Shrink both to 90 pixels | Recognizably the same character |

Compare at the same *board width* and not the same image size, because a raised arm makes a picture taller or wider without changing the character.

### Flat Color Art Style

A **flat color art style** fills each area with one solid color, with no shading, texture, or gradient. It is the easiest style to trace and to animate. Each color region becomes one clean shape. A shaded ball, by contrast, traces into stacked bands of slightly different colors, and when the arm moves, its painted shadow moves with it into a place where no shadow belongs.

Ask for it explicitly and limit the palette: "Use only indigo, cream, orange, navy, and white. No gradients, shading, texture, highlights, or drop shadow." Five colors also make a fast check, since any sixth color in the picture is a mistake.

Flat does not mean dull. Character comes from shapes and movement, which you control.

Worked example: two versions of Slate's shoe. The shaded one has a dark underside, a highlight, and a smooth blend between them. A tracing program splits that blend into many bands, each a separate shape with its own ragged edge. The flat one is a single orange ellipse with a navy outline.

| The shoe | Shapes to trace and name | When the foot tilts |
|---|---|---|
| Flat | One | It tilts cleanly |
| Shaded | Many | The highlight turns with it, as if the sun moved |

If you love shading, add a single hard-edged shadow shape later, as its own named part that you control. Do not let it arrive baked into the generated picture.

### Clear Outlines

**Clear outlines** are continuous lines of even thickness around each shape, in a color that contrasts with the fills. They tell you, a tracing program, and a segmentation model where one part stops and the next begins. A navy line between an indigo arm and an indigo frame is the only thing that keeps them from becoming one indigo blob.

Check outlines at both sizes. Zoom in to find gaps and soft, fuzzy edges. Shrink to 90 pixels to see whether the lines still separate the parts or merge into a smudge.

Worked example: Slate's arm crosses the frame, and both are indigo `#3F51B5`. With no outline, the pixels are identical, so no tool can say where the arm ends. With a navy `#1A237E` outline, there is a boundary to follow, although navy on indigo is still a low contrast. The better fix is to use both defenses: outline every part *and* keep the arm clear of the frame.

| Outline fault | What it causes | Request |
|---|---|---|
| Gaps | A mask or fill leaks into the next shape | "Continuous closed outlines" |
| Uneven thickness | Parts look mismatched when moved | "Even line weight" |
| Soft, sketchy lines | Traces full of tiny points | "Clean, crisp lines" |

### Limb Separation in Art

**Limb separation** means drawing arms, legs, and other movable parts with visible space between them and the body. A hand resting on a hip is charming in a still and a problem in a rig: the hand and hip share pixels, so there is nothing behind the hand when it moves away.

| In the drawing | What happens later | Ask for |
|---|---|---|
| Arms flat against the sides | The arm cannot be cut out cleanly | "Arms held a little away from the body" |
| Legs touching | Two legs trace as one shape | "A gap between the legs" |
| Hand over the mouth | The mouth is incomplete | "Nothing covers the face" |
| Stick behind the head, half hidden | Missing shapes to draw by hand | "Show the whole clapper stick" |

This is why the neutral pose looks a little stiff. It is standing like that for your benefit.

### AI Drawing Errors

**AI drawing errors** are the recurring mistakes of image generators. Knowing the usual suspects lets you find them quickly.

| Error | How to spot it | Typical fix |
|---|---|---|
| Wrong number of fingers | Count each hand | Regenerate, or redraw the hand when tracing |
| Mirrored or moved feature | Check the sheet's side rules | Regenerate with "viewer's left" wording |
| Extra or missing parts | Count sticks, legs, eyes | Regenerate |
| Invented details | Look for hats, noses, sparkles | Add them to the exclusions |
| Merged shapes | Zoom into arm and body joins | Ask for open space |
| Stray text or letters | Scan the whole picture | Exclude text |
| Fake transparency | Open on a dark background | Remove the background yourself |

Worked example: a celebration pose looks great at a glance. On inspection the right hand has four fingers and a thumb, the hinge has two bolts, and the "transparent" background is a painted gray checkerboard. Three faults in three seconds of joy. Fix the background with a tool, and regenerate for the other two.

Some errors are worth fixing by regenerating and others by hand. Regenerate when the fault changes identity or structure, such as a missing leg. Repair by hand when it is small and local, especially if the shape will be redrawn during tracing anyway, such as a wobbly outline. Keep a short log of what each prompt tends to get wrong. After ten pictures you will know your generator's habits, and you can write an exclusion for each one.

#### Diagram: Spot the Drawing Errors

<iframe src="../../sims/ai-drawing-error-hunt/main.html" width="100%" height="715px" scrolling="no" title="Interactive poster: Spot the Drawing Errors"></iframe>

[View Poster Fullscreen](../../sims/ai-drawing-error-hunt/main.html){ .md-button }

<details markdown="1">
<summary>Spot the Drawing Errors</summary>
Type: infographic
**sim-id:** ai-drawing-error-hunt<br/>
**Library:** html<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** critique<br/>

**Learning Objective:** The learner will critique six candidate drawings of Slate against the written review list and reject or accept each with the broken rule.

**Prerequisites:** reviewing AI output, the five-line review list, AI drawing errors (defined in the sections above).

**Evidence of Mastery:** For each of six candidates the learner chooses Accept or the one broken rule. Mastery is 5 of 6 correct on the first attempt.

**Misconceptions:** (1) A pleasing picture is a correct one. (2) A white-and-gray checkerboard means the background is transparent.

**Instructional Rationale:** Judging pictures against fixed criteria practices the inspection the learner will do on every generated image.

**Content:**

Candidates are built from docs/img/slate-example.svg, each with one deliberate change:

| # | Change to the drawing | Correct answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | Hinge and tilt moved to the viewer's right | Hinge side | The hinge belongs on the viewer's left. |
| 2 | A second clapper stick added | Stick count | There is only one stick. |
| 3 | The word "ACTION" written on the board | Writing on the board | The board carries no text. |
| 4 | A gradient shadow under the board | Flat color | No shading or shadows. |
| 5 | No change | Accept | Every rule is met. |
| 6 | A painted checkerboard behind Slate, shown on a solid dark page | Background | Real transparency would show the dark page. |

Choices for every candidate: Accept, Hinge side, Stick count, Writing on the board, Flat color, Background.

**Provenance:** Rules come from the review list in this chapter. Faults are deliberate edits of the simplified drawing, and the sim says these are staged examples, not real generator output.

**Rules:** Each candidate has one correct answer. Finger counting is not tested, because the simplified drawing has no fingers.

**Learner Activity:**

1. The learner inspects a candidate, with the review list in view.
2. The learner chooses an answer.
3. The sim highlights the fault and gives the reason.

**Feedback:** Six candidates, shuffled, one attempt each. Correct: "Good eye." plus the Why text. Incorrect: "Go down the list line by line." plus the correct answer. A count "Correct: n of 6" is shown.

**Starting State:** The first candidate is shown beside the five rules. The question on screen is "Would you hire this Slate?"

**Chapter Anchors:** The review list has five rules.
</details>

## Cutting the Character Out

### Transparent Backgrounds

A **transparent background** means that the pixels around the character have an alpha value of zero, so the page shows through. PNG and WebP can store this. JPEG cannot. Alpha runs from 0 (invisible) to 255 (solid), and values in between give smooth edges.

A generator may draw a picture *of* transparency, a gray and white checkerboard made of ordinary solid pixels. Test by placing the image on a strong color such as dark green. The checkerboard stays put, and the truth is out.

Worked check in Python, using the Pillow imaging library:

```python
from PIL import Image

picture = Image.open("neutral.png")
print(picture.mode)                        # RGBA has an alpha channel
print(picture.convert("RGBA").getpixel((0, 0)))  # corner: alpha should be 0
```

The last number printed for the corner pixel is its alpha.

### Background Removal

**Background removal** finds the character and makes everything else transparent. The free tool [rembg](https://github.com/danielgatis/rembg) does this on your own computer with a trained model:

```bash
rembg i input.png output.png
```

Here `i` means "process one image file," followed by the input and the output names. Models can remove too much, such as a cream hand against a white background, or leave scraps, such as a patch between an arm and the body. Ask the generator for a plain background that contrasts with every character color, and the job gets easy. Always keep the original, and inspect the result on both a light and a dark page.

Worked example: after removal, Slate's cream left hand has a bite out of it, because the background was white and the model could not tell cream from paper. You have three remedies, from best to last: regenerate on a contrasting background such as plain green, which no part of Slate uses; run the tool again and compare; or paint the missing pixels back from the original, which you kept.

### Edge Color Cleanup

**Edge color cleanup** removes the leftover color of the old background from the character's edge. Pixels along an outline are blends: part outline, part background. After removal they turn partly transparent but keep the blended color, so a white fringe glows on a dark page.

Worked example. A navy outline pixel has color (26, 35, 126). It is half covered, on a white background, so it was stored as about (141, 145, 191). If you make it half transparent and keep that color, you get a pale halo. To recover the true color, reverse the blend for each channel:

\[ \text{true} = \frac{\text{stored} - (1 - a) \times \text{background}}{a} \]

With \( a = 0.5 \) and a background of 255, red is \( (141 - 127.5) / 0.5 = 27 \), very close to 26. The method needs a known, plain background and becomes unreliable when \( a \) is near zero. Image editors offer the same repair under names such as *decontaminate colors* or *defringe*.

!!! mascot-warning "Check Me on a Dark Page"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A white halo is invisible on a white page, which is exactly where you are likely to check. Look at every cutout on a dark background too. Readers with dark mode will, and they will see my glow.

#### Diagram: Halo Hunter

<iframe src="../../sims/edge-halo-hunter/main.html" width="100%" height="653px" scrolling="no" title="Interactive MicroSim: Halo Hunter"></iframe>

[Run Halo Hunter Fullscreen](../../sims/edge-halo-hunter/main.html){ .md-button }

<details markdown="1">
<summary>Halo Hunter</summary>
Type: microsim
**sim-id:** edge-halo-hunter<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>

**Learning Objective:** The learner will calculate the true color channel of a blended edge pixel, to within 2 of the model value.

**Prerequisites:** alpha, transparent background, edge color cleanup and its formula (defined in the sections above).

**Evidence of Mastery:** For three pixels the learner types the recovered channel value. Mastery is 3 of 3 within two attempts each.

**Misconceptions:** (1) Making a pixel transparent removes its old color. (2) The halo is part of the outline.

**Instructional Rationale:** Computing a recovery after seeing the halo connects the formula to the visible fault.

**Content:**

The background is white, channel value 255.

| # | Channel | Stored value | Alpha a | True value | Feedback when wrong |
|---|---|---|---|---|---|
| 1 | Red of the navy outline | 141 | 0.5 | 27 | (141 − 0.5 × 255) ÷ 0.5 = 27. |
| 2 | Blue of the navy outline | 191 | 0.5 | 127 | (191 − 127.5) ÷ 0.5 = 127. |
| 3 | Green of the orange stripe | 204 | 0.5 | 153 | (204 − 127.5) ÷ 0.5 = 153. |

The sim shows an enlarged edge on a dark page, before and after cleanup.

**Provenance:** Colors are Slate's palette from the character sheet. Stored values are computed by blending with white and rounding.

**Rules:** True = (stored − (1 − a) × 255) ÷ a, limited to 0 through 255. Answers within 2 are accepted, to allow for rounding.

**Learner Activity:**

1. The learner sees the halo on the dark page.
2. The learner computes and types each channel value.
3. The cleaned edge is shown next to the original.
4. The learner switches the page between light and dark and notices where the halo hides.

**Feedback:** Three pixels, two attempts each. Correct: "Halo gone." First incorrect: "Subtract the background's share first." Second incorrect: the "Feedback when wrong" text. A count is shown.

**Starting State:** A haloed edge on a dark page, with pixel 1 highlighted. The question on screen is "What color was this pixel before the background got into it?"

**Chapter Anchors:** Stored 141 with a = 0.5 on white recovers to 27.
</details>

### Image Trimming

**Image trimming** crops away the empty border so that the file holds the character and a small margin. It saves some download and decoding memory, and it stops invisible padding from pushing your layout around. Trim to the **bounding box**, the smallest rectangle containing every visible pixel.

Slate's seven poses are trimmed to a margin of 4 pixels, and so they all have different sizes, from 829 by 943 for the tip pose to 1198 by 1222 for the warning pose. Stray specks with tiny alpha values can defeat trimming, since one faint pixel in a corner stretches the box to reach it. Set very low alpha to zero first.

Worked example: a 1024 by 1024 file holds a character that occupies 600 by 800 pixels. With a 4-pixel margin, the trimmed size is 608 by 808. In memory, at 4 bytes a pixel, that falls from about 4.2 MB to 2.0 MB, a little under half.

### Pose Registration

**Pose registration** places the poses in a shared frame so that the character does not jump or change size when one replaces another. Trimming alone causes exactly that problem: each file has its own size, and if each is centered in the same box, the feet bob up and down.

The usual anchor is the **ground point**, the spot between the feet. Put it at the same coordinates on a canvas of the same size for every pose. This script does it for one picture:

```python
from PIL import Image

picture = Image.open("pose.png").convert("RGBA")

# 1. Treat nearly invisible pixels as fully invisible.
alpha = picture.getchannel("A").point(lambda a: 0 if a < 8 else a)
picture.putalpha(alpha)

# 2. Cut away the empty border.
picture = picture.crop(alpha.getbbox())

# 3. Place it on a shared canvas, feet on a common baseline.
canvas = Image.new("RGBA", (1300, 1300), (0, 0, 0, 0))
x = (canvas.width - picture.width) // 2
y = 1260 - picture.height
canvas.alpha_composite(picture, (x, y))
canvas.save("pose-registered.png")
```

The number 8 is the cut-off for faint pixels, 1300 is the canvas size, and 1260 is the baseline where the lowest pixel lands. The script centers each pose by its width, which is only a first guess. A raised arm widens one side and shifts the body, so nudge `x` until the feet line up. It also assumes the lowest pixel is a foot, which is wrong for the jumping celebration pose. Poses must also share a **scale**: check that the board is the same width in each, and resize any that differ.

!!! mascot-encourage "Lining Things Up Is Fiddly"
    ![Slate giving a thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If your poses still hop after the script, nothing is wrong with you. Pose sets from generators rarely match on the first try. Overlay two at half transparency, fix one thing, and look again.

#### Diagram: Registration Table

<iframe src="../../sims/pose-registration-table/main.html" width="100%" height="678px" scrolling="no" title="Interactive MicroSim: Registration Table"></iframe>

[Run Registration Table Fullscreen](../../sims/pose-registration-table/main.html){ .md-button }

<details markdown="1">
<summary>Registration Table</summary>
Type: microsim
**sim-id:** pose-registration-table<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** execute<br/>

**Learning Objective:** The learner will execute the registration of three misaligned poses onto a shared ground point and scale.

**Prerequisites:** trimming, bounding box, pose registration, ground point (defined in the sections above).

**Evidence of Mastery:** For each pose the learner adjusts position and scale and submits. A pose passes when the ground point is within 4 units in each direction and the scale within 0.02 of the target. Mastery is 3 of 3.

**Misconceptions:** (1) Centering the image files lines up the character. (2) The lowest pixel is always a foot.

**Instructional Rationale:** Carrying out the alignment with an overlay shows why each anchor matters.

**Content:**

Three copies of Slate from docs/img/slate-example.svg, compared with a faint neutral copy:

| # | Pose | Starting offset (x, y) | Starting scale | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | Right arm raised | (24, −12) | 1.00 | Centering the wider picture shifted the body. |
| 2 | Drawn larger | (0, 8) | 1.15 | Scale must match before position can. |
| 3 | Jumping | (0, 0), feet 30 units above the ground line | 1.00 | A jump should keep its feet in the air; register its shadow point, not its feet. |

Target for every pose: offset (0, 0), scale 1.00. For pose 3 that keeps the feet 30 units above the ground.

**Provenance:** The offsets are illustrative values written for this sim.

**Rules:** Offsets from −60 to 60, step 1, units. Scale from 0.80 to 1.20, step 0.01. Tolerances are inclusive. A button flips between the neutral copy and the pose.

**Learner Activity:**

1. The learner overlays the pose on neutral and adjusts scale, then position.
2. The learner submits.
3. For pose 3, the learner should notice that lining up the feet removes the jump.

**Feedback:** Unlimited attempts. Pass: "Registered." plus the Why text. Fail: "Check the scale first, then the board's position." Mastery count "n of 3".

**Starting State:** Pose 1 overlaps a faint neutral Slate, visibly offset. The question on screen is "Can you stop Slate from hopping sideways?"

**Chapter Anchors:** none
</details>

## Separating the Parts

### Segmentation Masks

A **segmentation mask** is an image that marks which pixels belong to one thing. It is the same size as the picture. White (or 1) means "part of the arm," and black (or 0) means "not." Apply the mask as the alpha channel of a copy, and you have the arm on its own.

Background removal is a segmentation with one mask, for the whole character. Rigging needs more: one each for arms, clapper, eyes, and mouth. Worked example: on a picture of 10 by 10 pixels, a mask with a 3 by 4 white block selects 12 pixels. Multiply picture by mask and 12 pixels remain, while 88 become transparent. At real size the arithmetic is the same, with a few hundred thousand more pixels.

| Mask for the arm | Result when the arm rotates |
|---|---|
| Too tight | The outline is left behind on the body as a ghost |
| Too loose | A wedge of the frame flies along with the arm |
| Right, with the joint overlapping a little | The arm swings and no gap opens at the shoulder |

The third row is worth planning for. A part that will rotate needs a little extra at the joint, hidden under the body, so that turning it does not reveal a crack.

### Segment Anything Model

The **Segment Anything Model**, or **SAM**, is a model from Meta that proposes a mask for an object you point at. You click on the arm, or draw a box around it, and it returns the pixels it believes belong together. You refine with more clicks: a positive point says "include this," and a negative point says "not this." [SAM 2](https://github.com/facebookresearch/sam2) has an Apache-2.0 license. SAM 3 uses Meta's own license, so read it before relying on it.

SAM was trained mostly on photographs, and on flat cartoons it can grab the outline with the wrong part or treat a whole character as one object. Worked example: clicking the middle of Slate's hand selects only the cream fill. Add a positive point on the navy outline and the mask grows to include it. Add a negative point on the arm so that the hand stays separate.

For simple flat art, you may not need SAM at all, since [Chapter 6](../06-tracing-pictures-to-paths/index.md) redraws each part as its own shape.

| Your click | What it tells the model |
|---|---|
| Positive point on the hand | "This pixel is in." |
| Negative point on the arm | "This pixel is out." |
| Box around the clapper | "The object is in here." |

Save the approved mask as a PNG named for the part, such as `arm-right-mask.png`, using the same names you will give the SVG layers. Then check the mask laid over the picture at half transparency. Missing outline pixels are far easier to see that way than in the black and white mask alone.

### Inpainting

**Inpainting** asks a model to fill a chosen region of a picture to match its surroundings. You supply the picture, a mask of the region, and often a short description. In mascot work it repairs what was hidden behind a moving part. Cut out an arm that crossed the frame, and a hole remains. Inpaint it, and the frame is whole again when the arm swings away.

Worked example: mask the hole with a margin of a few pixels, prompt "continue the indigo frame and navy outline, flat color," and compare the result with the palette. A flat-color hole is often quicker to fix by drawing a rectangle in an editor, with no surprises.

#### Diagram: Mask and Fill

<iframe src="../../sims/mask-and-inpaint/main.html" width="100%" height="796px" scrolling="no" title="Interactive MicroSim: Mask and Fill"></iframe>

[Run Mask and Fill Fullscreen](../../sims/mask-and-inpaint/main.html){ .md-button }

<details markdown="1">
<summary>Mask and Fill</summary>
Type: microsim
**sim-id:** mask-and-inpaint<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>

**Learning Objective:** The learner will explain what a segmentation mask selects and why removing a part leaves a hole, by predicting the result of three mask operations.

**Prerequisites:** segmentation mask, positive and negative points, inpainting (defined in the sections above).

**Evidence of Mastery:** For three operations the learner chooses the expected result from three pictures and then picks the reason. Mastery is 3 of 3 on the first attempt for both.

**Misconceptions:** (1) A cut-out part reveals what was behind it. (2) A mask changes the original picture's colors.

**Instructional Rationale:** Predicting each result exposes the belief that hidden pixels exist in a flat image.

**Content:**

A flat picture of an arm crossing Slate's frame.

| # | Operation | Correct result | Why (shown as feedback) |
|---|---|---|---|
| 1 | Keep only the masked pixels | The arm alone on transparency | The mask selects the arm's pixels. |
| 2 | Delete the masked pixels | The character with an arm-shaped hole | A flat image stores nothing behind the arm. |
| 3 | Inpaint the masked region | A continuous frame, with new pixels | The model invents plausible pixels to fill the region. |

Wrong choices for each are the other two results. Reasons offered: the three Why texts.

**Provenance:** The picture is an illustrative drawing based on docs/img/slate-example.svg. The inpainted result is drawn by hand for the sim, and the sim says it is not the output of a model.

**Rules:** Operations are shown in the order given.

**Learner Activity:**

1. The learner sees the mask and predicts the result.
2. The sim applies the operation.
3. The learner picks the reason.

**Feedback:** One attempt per step. Correct: "Yes." Incorrect: "Ask which pixels exist in the flat file." plus the Why text. A count is shown.

**Starting State:** The picture with the arm highlighted by its mask. The question on screen is "What is behind the arm?"

**Chapter Anchors:** none
</details>

## Ready to Animate

### Master Drawing

The **master drawing** is the one approved picture from which the animated character is built. For Slate it is `neutral.png`. Every part, pivot, and gesture is measured from it, and the other six poses serve as guides for where the parts should go.

Choose it with care, using these questions: Are all parts visible and separate? Are the features exactly as the sheet says? Is the pose plain enough to move away from? A dramatic pose makes a poor master, because a raised arm has to be rotated back before anything else can happen. Once chosen, freeze it. Changing the master after tracing means tracing again.

Worked example: choosing between two candidates.

| Question | Candidate A: a lively wave | Candidate B: the neutral stand |
|---|---|---|
| All parts visible? | The raised arm hides part of the stick | Yes |
| Parts separate? | Yes | Yes |
| Plain enough to move from? | No, the arm must first be brought down | Yes |

Candidate B wins although A is more fun. Keep A as a guide for how far the arm should go when the rig waves.

### Animation-Ready Art

**Animation-ready art** is artwork that can be separated and moved without repair. It brings the chapter together as one checklist:

- [ ] Flat colors from a short, known palette
- [ ] Clear, continuous outlines
- [ ] Arms, legs, and stick separate from the body
- [ ] Face uncovered, with room for every mouth shape
- [ ] No AI drawing errors, checked against the sheet
- [ ] True transparency, with no fringe on a dark page
- [ ] Trimmed, registered, and at matching scale
- [ ] One master drawing chosen and saved unchanged

Worked example: a candidate passes everything except that its left hand overlaps the body by a few pixels. That is not ready. Regenerate it now; it takes a minute. Repairing it after tracing and rigging takes an afternoon.

!!! mascot-tip "Fix It at the Earliest Step"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    A problem costs more at each later stage. A crooked hand is one new prompt today, a redraw at tracing, and a re-rig after that. Be fussy while fussiness is cheap.

## The Reference Clip

### Image-to-Video Generation

**Image-to-video generation** makes a short video that starts from your picture and follows your prompt. Models such as Seedance and Veo can produce a character that moves and, in some cases, speaks. A video is a sequence of frames, typically 24 or more each second, so a 10-second clip holds a few hundred pictures of your mascot in motion.

The results drift. Details change between frames, objects appear that nobody requested, and each second costs money on a paid service. So treat the video as **study material**, not as the product. The finished character in your book contains no video.

Worked example of a budget: as of 2026-12-23, Slate's planned 10-second clip was priced at about $4.73 at 720p or $2.21 at 480p. Prices change, so check before you run.

### Mascot Reference Clip

The **mascot reference clip** is one short clip of your master drawing speaking, made once per mascot. Yaniv Ben-Ami made a 10-second clip each for Bounce and Bailey and used each one three ways:

| Use | Taken from the clip | Used later in |
|---|---|---|
| Voice | A short sample of the soundtrack | [Chapter 13](../13-a-voice-for-each-mascot/index.md), to clone the voice |
| Mouth shapes | One frame for each shape | [Chapter 15](../15-lip-syncing/index.md), traced |
| Gestures | Key frames of a wave, jump, or smile | [Chapter 9](../09-eyes-hands-body-language/index.md), traced |

It is made **before** tracing, because tracing draws from it. This step needs a paid service and is optional. Without it, choose a preset voice and draw the mouth shapes from a standard mouth chart.

The clip is an adaptation of the mascot's artwork, so it follows the artwork's license. Check that the service's terms allow cloning and reuse of the voice, and describe an original voice. Never imitate a real person.

!!! mascot-thinking "One Take, Three Jobs"
    ![Slate looking up with one hand under their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The clip is not a performance to publish. It is a reference shoot, the way animators film an actor or a mirror. One good take gives you a voice, a mouth chart, and a gesture book.

Watch the clip three ways before you accept it: with sound, to check the exact words and a clean voice; without sound, to see whether the mouth visibly changes; and frame by frame, to confirm that the closed lips, the teeth on the lip, and the round shape can all be found, and that the design held. The voice matters most, since later lines are cloned from it. A small wobble in one frame costs nothing, because you will choose a different frame.

### Reference Clip Prompt

A **reference clip prompt** is written to make the clip easy to *study*. Start from the master drawing, then describe the character, scene, mood, exact line, actions, voice, and limits. These instructions come from Slate's prompt, with the reason for each:

| Instruction | Why |
|---|---|
| "Slate speaks the whole time." | More speech for the voice sample and more mouth shapes |
| "No music, no sound effects, and no clapping sound." | A clean voice sample |
| "Exactly the drawing's style." | Frames stay close to the art you will trace |
| "The hands are empty." | Hand shapes are visible |
| "Both feet stay in the same place." | Frames line up and compare easily |
| "The camera does not move, zoom, or cut." | Same reason |
| "The lips close fully on m, b, and p." | The closed shape is easy to find |

The line matters as much as the instructions. It should contain closed-lip sounds (*M*, *B*, *P*), teeth-on-lip sounds (*F*, *V*), round sounds, and wide-open ones. Slate's line is: *"Hi, I'm Slate! When I clap, sound and picture move together. Follow my voice, watch my lips, and you'll see. Ready? Action!"* It has 28 syllables and is meant to fit in 10 seconds, with each mouth shape appearing in at least three words.

The voice description is part of the prompt too: bright, warm, medium-pitched, not clearly male or female, with crisp consonants and a steady pace. You can read [the whole prompt in the repository](https://github.com/dmccreary/animating-mascots/blob/main/media/mascots/slate/seedance-prompt.md).

Worked example: a first line such as "Hello, how are you today?" sounds natural and is poor study material. It has no *M*, *B*, or *P*, so no frame shows fully closed lips, and no *F* or *V* for teeth on the lip. Changing it to "Hi, I'm your mascot, very happy to meet you" adds all three at once: *mascot* and *meet* close the lips, *happy* closes them again on *p*, and *very* puts teeth on the lip.

### Video Frame Extraction

**Video frame extraction** saves chosen moments of a video as still images. The free tool **FFmpeg** does it from the command line. Make a folder, then save 12 frames for each second:

```bash
mkdir frames
```

```bash
ffmpeg -i slate-seedance.mp4 -vf fps=12 frames/frame_%04d.png
```

The `-i` option names the input, `-vf fps=12` keeps 12 frames a second, and `%04d` numbers the files 0001, 0002, and so on. A 10-second clip gives about 120 pictures, which is a comfortable number to look through. To grab one exact moment, and then the soundtrack alone:

```bash
ffmpeg -ss 2.50 -i slate-seedance.mp4 -frames:v 1 closed-lips.png
```

```bash
ffmpeg -i slate-seedance.mp4 -vn -ac 1 -ar 24000 voice.wav
```

In the first, `-ss 2.50` jumps to 2.5 seconds and `-frames:v 1` saves a single frame. In the second, `-vn` drops the video, `-ac 1` makes one audio channel, and `-ar 24000` sets 24,000 samples a second, ideas explained in [Chapter 11](../11-digital-audio-basics/index.md).

Worked example: the word *clap* is heard at about 2.5 seconds (an illustrative time). The lips should close just before the *p* releases. A 12 fps set gives a frame every 83 milliseconds, which may skip the closed moment, so go back to the original video and pull a few frames around it at 2.40, 2.45, 2.50, and 2.55. Choose the one that looks clearest. A person makes this choice, because the clearest frame is not always in the middle of the sound.

#### Diagram: Reference Clip Frame Picker

<iframe src="../../sims/reference-frame-picker/main.html" width="100%" height="557px" scrolling="no" title="Interactive MicroSim: Reference Clip Frame Picker"></iframe>

[Run Reference Clip Frame Picker Fullscreen](../../sims/reference-frame-picker/main.html){ .md-button }

<details markdown="1">
<summary>Reference Clip Frame Picker</summary>
Type: microsim
**sim-id:** reference-frame-picker<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** select<br/>

**Learning Objective:** The learner will select, from a strip of frames, the frame that best serves each of four tracing needs.

**Prerequisites:** reference clip, video frame extraction, closed-lip and teeth-on-lip mouth shapes, gesture frame (defined in the sections above).

**Evidence of Mastery:** For four needs the learner chooses one of twelve frames. A choice is correct when it matches the listed frame. Mastery is 4 of 4 within two attempts each.

**Misconceptions:** (1) The middle frame of a sound is always best. (2) Any frame taken during a word shows its mouth shape.

**Instructional Rationale:** Comparing neighbors for clarity is the judgment used on a real clip.

**Content:**

Twelve numbered frames of the simplified Slate. Frames 2, 3, 4: lips nearly closed, fully closed and sharp, opening. Frames 6, 7: teeth on lower lip with a hand covering the mouth, and teeth on lower lip in full view. Frames 9, 10: clapper blurred in motion, clapper still and wide open. Frames 11, 12: hand half raised, thumb clearly up. Frames 1, 5, 8 are ordinary open mouths.

| Need | Correct frame | Why (shown as feedback) |
|---|---|---|
| Closed lips for M, B, P | 3 | It is fully closed and sharp. |
| Teeth on the lip for F, V | 7 | Frame 6 has the mouth covered. |
| Clapper wide open | 10 | A blurred frame cannot be traced. |
| Thumbs up | 12 | The gesture is complete and readable. |

**Provenance:** The frames are drawn for this sim from docs/img/slate-example.svg. The sim states that they are staged and not from a generated video.

**Rules:** Each need has one correct frame. Frames can be viewed enlarged.

**Learner Activity:**

1. The learner reads a need and compares frames.
2. The learner chooses a frame.
3. The sim explains and shows the chosen frame beside the correct one if they differ.

**Feedback:** Four needs, two attempts each. Correct: "Keeper." plus the Why text. First incorrect: "Is it sharp, complete, and uncovered?" Second incorrect: the correct frame and Why text.

**Starting State:** The twelve-frame strip and the first need. The question on screen is "Which frame would you trace?"

**Chapter Anchors:** none
</details>

## Before You Go

- Brief an **AI assistant** as you would a capable stranger, and **review** what comes back against a written list.
- Good **prompts** name subject, pose, style, colors, requirements, and exclusions.
- A **reference sheet** and one approved picture keep a character **consistent**.
- **Flat color, clear outlines, and separated limbs** are what make art usable later.
- Check **transparency** on a dark page, clean the **edges**, **trim**, and **register**.
- **Masks**, **SAM**, and **inpainting** separate parts and repair what was behind them.
- The **master drawing** is frozen before tracing.
- One **reference clip** supplies voice, mouth shapes, and gestures, and you pull the **frames** you need from it.

### Take Two: Try It Yourself

Write a six-part prompt for the neutral pose of a mascot of your own, then a five-line review list for it. If you have access to an image generator, make four candidates and score each against your list.

??? question "Check your work"
    Each review line should be answerable with yes or no from the picture alone. At least one line should cover a side ("on the viewer's left") or a count. If all four candidates pass at once, your list may be too gentle.

You have the artwork. [Chapter 6](../06-tracing-pictures-to-paths/index.md) turns it into the named vector shapes that Chapter 4 taught you to read.

!!! mascot-celebration "That's a Matched Set"
    ![Slate jumping with both arms raised among pieces of confetti](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now write a brief, catch a sixth finger, clear a halo, line up poses, and plan a reference clip that gives a voice, a mouth chart, and gestures in one take. I have never looked so consistent.

[See Annotated References](./references.md)
