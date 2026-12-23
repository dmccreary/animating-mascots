# Quiz: Automation, Rights, and the Capstone Project

Test your understanding of licenses, repeatable builds, and working with agents to bring a whole cast of mascots to life with these review questions.

---

#### 1. A mascot drawing is licensed CC BY-ND. You want to rig it and publish it waving in your free textbook. What is correct?

<div class="upper-alpha" markdown>
1. Ask the creator first, because a moving rig is an adaptation
2. Publish it, because giving credit permits any change you make
3. Publish it, because a free textbook is a noncommercial use
4. Publish it, if you release your rig under the same license
</div>

??? question "Show Answer"
    The correct answer is **A**. ND means you may not share changed versions, and turning a drawing into a rig is an adaptation. You may show the original picture, but the waving one needs permission. Credit (B) satisfies only the BY condition. A free book (C) addresses noncommercial use, which this license does not mention. Sharing alike (D) belongs to SA licenses.

    **Concept Tested:** Creative Commons Licenses

    **See:** [Creative Commons Licenses](index.md#creative-commons-licenses)

---

#### 2. You correct a typo directly in a finished clip file in `build/`. After the next build, the typo is back. Why?

<div class="upper-alpha" markdown>
1. The build script reuses every file that has been edited by hand
2. Git restores the old output each time that a build is started
3. The build remakes output from the source, which still has the typo
4. The hash of the clip blocks any change to text inside a clip file
</div>

??? question "Show Answer"
    The correct answer is **C**. The source is what people edit, and the output is what the machine makes from it. The next build erases hand repairs without a word, so fix the manifest instead. The script does not protect your edits (A). Git restores files only when asked (B). A hash is a fingerprint used to name saved work, not a lock on a file (D).

    **Concept Tested:** Build Scripts

    **See:** [Build Scripts](index.md#build-scripts)

---

#### 3. What is the main duty when you use code under a permissive license such as MIT?

<div class="upper-alpha" markdown>
1. Offer your whole program's source under that same license
2. Keep the copyright and license notice along with the code
3. Use the code only in projects that earn no money at all
4. Ask the author's permission before changing any of it
</div>

??? question "Show Answer"
    The correct answer is **B**. Permissive licenses let you use, change, and sell software with very few conditions, chiefly keeping the notice. Offering source under the same license (A) describes copyleft, such as the GPL. A noncommercial limit (C) comes from CC licenses with NC. No permission is needed to change the code (D). Check that minifying tools have not quietly removed the notice.

    **Concept Tested:** Permissive Licenses

    **See:** [Permissive Licenses](index.md#permissive-licenses)

---

#### 4. Why does vector art work especially well with Git?

<div class="upper-alpha" markdown>
1. Git compresses vector drawings until they take no space
2. Git redraws each version, so no commit message is needed
3. Git stores only the newest drawing, which keeps copies small
4. SVG is text, so Git can show the exact line that changed
</div>

??? question "Show Answer"
    The correct answer is **D**. Git works best on text, and an SVG file is text, so a difference between versions can show that somebody moved the elbow. Every file still takes some space (A). Commit messages remain important because they record why a change was made (B). Git keeps the history of every version, not only the newest (C).

    **Concept Tested:** Git Version Control

    **See:** [Git Version Control](index.md#git-version-control)

---

#### 5. Why does a mascot package usually carry two licenses?

<div class="upper-alpha" markdown>
1. One covers free use, and the other covers any paid use of the clips
2. One is needed for the textbook, and the other for the promo video
3. Code and artwork are different kinds of work with suited licenses
4. A Creative Commons license is valid only when paired with another
</div>

??? question "Show Answer"
    The correct answer is **C**. Software licenses talk about source code, and CC licenses talk about creative works; Creative Commons itself advises against using them for software. So the player might be Apache-2.0 and the art CC BY-NC-SA. The split is not by price (A) or by where the clip appears (B), and a CC license stands on its own (D).

    **Concept Tested:** Artwork and Code Licensing

    **See:** [Artwork and Code Licensing](index.md#artwork-and-code-licensing)

---

#### 6. You rigged another artist's frog drawing. Which credit line best follows the chapter's TASL pattern?

<div class="upper-alpha" markdown>
1. "Fern" by A. Rivera, example.org/fern, CC BY-SA 4.0. Rigged by me.
2. "Fern" by A. Rivera, found online, free to use. Rigged by me.
3. Frog art from example.org/fern, CC BY-SA 4.0. Rigged by me.
4. Thanks to A. Rivera for the lovely frog named "Fern." Rigged by me.
</div>

??? question "Show Answer"
    The correct answer is **A**. TASL means title, author, source, and license, plus a note that you changed the work. "Found online, free to use" (B) gives no source address and names no license. The third line (C) drops the title and the author. The thank-you (D) is kind, but gives neither source nor license, so nobody can check the terms.

    **Concept Tested:** Artist Attribution

    **See:** [Artist Attribution](index.md#artist-attribution)

---

#### 7. Which request to a coding agent is most likely to produce a result you can check?

<div class="upper-alpha" markdown>
1. "Make Slate's wave look much better and more charming, and use your judgment."
2. "Fix whatever is wrong in the rig, and change any names or colors you like."
3. "Improve the arm until it seems right to you, and then tell me it is done."
4. "Fix the elbow gap in `rig.svg`, keep the IDs, and render four test frames."
</div>

??? question "Show Answer"
    The correct answer is **D**. A strong request names the file, the fault, the limits, and the evidence you want back. Asking for charm (A) gives an agent a target it cannot judge. Freedom to change names (B) can break every clip that relies on them. Trusting "it is done" (C) skips the check, and an agent can be confidently mistaken. Read the changes before keeping them.

    **Concept Tested:** Coding Agents

    **See:** [Coding Agents](index.md#coding-agents)

---

#### 8. Your manifest has `"speed": 1.0` under `defaults`, and no clip sets its own speed. How do you slow every clip to 0.95?

<div class="upper-alpha" markdown>
1. Edit each finished audio file in the output folder by hand
2. Change the one speed value under `defaults`, then rebuild
3. Add a `spoken` field with the new speed to every single clip
4. Write the new speed inside each clip's `caption` text
</div>

??? question "Show Answer"
    The correct answer is **B**. Defaults apply to every clip, so one change reaches them all, and the manifest keeps what to build apart from how to build it. Hand-edited output (A) is erased by the next build. The `spoken` field (C) holds a respelling for the voice, not a speed. A speed written in a caption (D) would simply be read aloud.

    **Concept Tested:** Batch Manifests

    **See:** [Batch Manifests](index.md#batch-manifests)

---

#### 9. The voice key hashes the spoken text, voice, speed, and model. Which change leaves the key the same, so the saved voice is reused?

<div class="upper-alpha" markdown>
1. Changing the speed from 1.0 to 0.95
2. Changing a caption word, with no `spoken` field
3. Changing a gesture from a point to a wave
4. Changing the speech model to a newer version
</div>

??? question "Show Answer"
    The correct answer is **C**. Gestures are not among the hashed settings, because the voice does not care what the hands are doing. Speed (A) and model (D) are hashed, so either change gives a new key. With no `spoken` field, the function falls back to the caption, so a new caption word (B) changes the key too. The smallest input change gives a different hash.

    **Concept Tested:** Text Hashing

    **See:** [Text Hashing](index.md#text-hashing)

---

#### 10. Your project has scripts, rigs, a manifest, a voice cache, raw recordings, and large videos. Which plan keeps the repository quick to download?

<div class="upper-alpha" markdown>
1. Commit the recipe; ignore big files and back them up elsewhere
2. Commit everything now, and delete the big files at the end of term
3. Commit only the finished videos, and discard the scripts and rigs
4. Ignore big files and keep no copies, since any can be rebuilt
</div>

??? question "Show Answer"
    The correct answer is **A**. Scripts, rigs, and manifests are small text that belongs in Git, while caches, raw audio, and videos go in `.gitignore` and are backed up elsewhere. Deleting later (B) does not shrink the history. Discarding the source (C) makes repair impossible. Keeping no copies (D) is risky, because rebuilding works only while the same model still exists.

    **Concept Tested:** Large Files Outside Git

    **See:** [Large Files Outside Git](index.md#large-files-outside-git)

---
