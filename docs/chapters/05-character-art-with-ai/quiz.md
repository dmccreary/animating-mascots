# Quiz: Creating Character Art with AI

Test your understanding of AI helpers, image prompts, consistent characters, and clean cutouts with these review questions.

---

#### 1. Which description matches what this chapter calls a coding agent?

<div class="upper-alpha" markdown>
1. A model that turns a written description into a brand-new picture
2. A model that proposes a mask for whatever object you click on
3. An assistant that can read project files, run commands, and change code
4. A video tool that starts from your drawing and makes it speak
</div>

??? question "Show Answer"
    The correct answer is **C**. A coding agent is an AI assistant that works inside your project: it reads files, runs commands, and edits code. An image generator (A) makes pictures, the Segment Anything Model (B) proposes masks, and image-to-video generation (D) animates a drawing. Because an agent can change files, name them and say what must not be touched.

    **Concept Tested:** AI Assistants

    **See:** [AI Assistants](index.md#ai-assistants)

---

#### 2. Your prompt asks for a mascot "waving with its left hand," and the raised hand keeps changing sides. Which revision is best?

<div class="upper-alpha" markdown>
1. "Waving with the raised hand on the viewer's right"
2. "Waving with its left hand, and please be careful"
3. "Waving in a natural way, using whichever hand looks best"
4. "Waving with the correct left hand, as any person would"
</div>

??? question "Show Answer"
    The correct answer is **A**. For a character facing you, "left" is ambiguous, since it could mean the mascot's left or yours. Naming the viewer's side removes the doubt. Politeness (B) and insisting that the hand is correct (D) leave the same ambiguity, and C hands the decision back to chance. Generators follow side instructions unreliably, so still check the result.

    **Concept Tested:** Prompt Writing

    **See:** [Prompt Writing](index.md#prompt-writing)

---

#### 3. Why does running the same text-to-image prompt twice give two different pictures?

<div class="upper-alpha" markdown>
1. The model edits its saved drawing file a little more on each run
2. The model reads your words in a new random order on each run
3. The model remembers the first result and deliberately avoids it
4. Each run starts from random noise, with no drawing file to reuse
</div>

??? question "Show Answer"
    The correct answer is **D**. Text-to-image generation builds a new raster picture from random noise, guided by your words. It keeps no drawing file (A), shuffles no words as a way of varying results (B), and has no memory of earlier pictures (C). So generate several candidates, choose one, and save it, because that exact beaver may never visit again.

    **Concept Tested:** Text-to-Image Generation

    **See:** [Text-to-Image Generation](index.md#text-to-image-generation)

---

#### 4. Which entry belongs in the fixed-look part of a written character reference sheet?

<div class="upper-alpha" markdown>
1. "Always gives off a warm and friendly sort of vibe"
2. "The hinge is on the viewer's left in every picture"
3. "Speaks in short sentences with a crisp, patient rhythm"
4. "A closed clapper stick means the mascot is being careful"
</div>

??? question "Show Answer"
    The correct answer is **B**. A fixed look is a feature you can check in any picture, and the hinge side is exactly that. A friendly vibe (A) and a speaking rhythm (C) describe personality and voice, which you check by reading a script aloud. The closed stick (D) is a meaningful variation, checked by comparing the pose with its purpose.

    **Concept Tested:** Character Reference Sheets

    **See:** [Character Reference Sheets](index.md#character-reference-sheets)

---

#### 5. A generated picture shows a gray and white checkerboard behind your mascot. How can you tell whether the background is really transparent?

<div class="upper-alpha" markdown>
1. Place the image on a dark green page and see whether the squares remain
2. Save the image as a JPEG and see whether the squares disappear
3. Zoom in and see whether the squares have crisp, even edges
4. Check that the file is large enough to hold a second image layer
</div>

??? question "Show Answer"
    The correct answer is **A**. Truly transparent pixels have an alpha of zero, so a strong page color shows through them. A painted checkerboard is made of solid pixels and stays put. JPEG (B) cannot store transparency at all. Crisp squares (C) can be painted as neatly as real ones are displayed, and file size (D) says nothing about alpha.

    **Concept Tested:** Transparent Backgrounds

    **See:** [Transparent Backgrounds](index.md#transparent-backgrounds)

---

#### 6. After background removal, your mascot's cream hand has a bite missing. The original has a white background. What is the most likely cause and best first remedy?

<div class="upper-alpha" markdown>
1. The file was trimmed too tightly, so enlarge the margin and trim again
2. The PNG format dropped the pale pixels, so save the cutout as a JPEG
3. The model mistook cream for background, so regenerate on plain green
4. Old background color tints the edge, so run a defringe on the outline
</div>

??? question "Show Answer"
    The correct answer is **C**. Removal models can confuse a pale part with a white background. Regenerating on a plain color that no part of the character uses gives the model a clear boundary. Trimming (A) only crops the empty border. PNG keeps those pixels, and JPEG (B) has no transparency. Defringing (D) repairs halos, not missing chunks of hand.

    **Concept Tested:** Background Removal

    **See:** [Background Removal](index.md#background-removal)

---

#### 7. You have an approved neutral drawing and need five more poses. What should you attach to each image-to-image request?

<div class="upper-alpha" markdown>
1. The pose you generated most recently, to keep a smooth chain
2. The original approved drawing, plus a line saying what to keep
3. Nothing, since a detailed text prompt already pins down the look
4. All earlier results at once, so the model can average them out
</div>

??? question "Show Answer"
    The correct answer is **B**. Attach the original every time and say to match its design, colors, proportions, and line thickness, changing only pose and expression. Chaining from the latest result (A) piles up small errors until you have a cousin. Text alone (C) yields a relative, and averaging several drifting pictures (D) blends their mistakes into the request.

    **Concept Tested:** Image-to-Image Generation

    **See:** [Image-to-Image Generation](index.md#image-to-image-generation)

---

#### 8. Why is character consistency described as your job rather than the image generator's?

<div class="upper-alpha" markdown>
1. The generator is forbidden to copy any picture that you attach
2. The generator can only draw one character in each project
3. The generator changes the style on purpose to offer variety
4. The generator does not remember your mascot between requests
</div>

??? question "Show Answer"
    The correct answer is **D**. Nothing carries your mascot from one request to the next, so you supply it: paste the same description, attach the same approved picture, change only the pose, and compare side by side. Generators do accept reference pictures (A), they have no one-character limit (B), and their drift is not a deliberate creative gift (C).

    **Concept Tested:** Character Consistency

    **See:** [Character Consistency](index.md#character-consistency)

---

#### 9. What is the master drawing?

<div class="upper-alpha" markdown>
1. The one approved picture from which the animated character is built
2. The most dramatic pose in the set, chosen to show off the character
3. The written sheet that records the character's features and rules
4. The first candidate the generator produced, kept for comparison
</div>

??? question "Show Answer"
    The correct answer is **A**. Every part, pivot, and gesture is measured from the master drawing, so it should be plain, complete, and frozen once chosen. A dramatic pose (B) makes a poor master because a raised arm must be brought down first. The written record (C) is the reference sheet, and the first candidate (D) has earned nothing by arriving first.

    **Concept Tested:** Master Drawing

    **See:** [Master Drawing](index.md#master-drawing)

---

#### 10. Why does the chapter prefer a written list of yes-or-no questions for reviewing AI output?

<div class="upper-alpha" markdown>
1. It lets the assistant grade its own picture, which saves you the time
2. It guarantees that the next generation will contain no drawing errors
3. It gives the tenth picture the same careful attention as the first
4. It replaces looking at the picture with reading the assistant's report
</div>

??? question "Show Answer"
    The correct answer is **C**. A fixed list makes each check specific and repeatable, so tired eyes do not quietly lower the bar. You still do the checking: an assistant describes its intention, not what it drew (A, D). A list finds errors but cannot prevent them (B). "Does it look good?" gets a warm feeling; "one thumb and three fingers?" gets an answer.

    **Concept Tested:** Reviewing AI Output

    **See:** [Reviewing AI Output](index.md#reviewing-ai-output)

---
