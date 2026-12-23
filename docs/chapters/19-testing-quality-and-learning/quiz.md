# Quiz: Testing Quality and Measuring Learning

Test your understanding of checking that a clip works and finding out whether it helps anyone learn with these review questions.

---

#### 1. A teacher lets 400 students choose the still page or the animated page, then compares test scores. The animated group scores higher. What is the main problem?

<div class="upper-alpha" markdown>
1. The group is too small to show any difference between the two pages
2. Test scores can never be used as a dependent variable in a study
3. Both pages should have used different text to keep interest high
4. Keener students may have picked animation, so the cause is unclear
</div>

??? question "Show Answer"
    The correct answer is **D**. Without random assignment, the groups may differ before the lesson starts, so you may have measured keenness. Four hundred students is a large group (A), and size does not repair a biased comparison. A test score is a normal dependent variable (B). Changing the text (C) would add a second difference and make matters worse.

    **Concept Tested:** Learning Experiments

    **See:** [Learning Experiments](index.md#learning-experiments)

---

#### 2. Which step of the lip sync review is meant to catch drift?

<div class="upper-alpha" markdown>
1. Watching once with the sound switched off
2. Comparing the first word with the last
3. Stepping through every *M*, *B*, and *P*
4. Asking a new viewer what looked odd
</div>

??? question "Show Answer"
    The correct answer is **B**. Drift is a gap between mouth and voice that grows as the clip goes on, so comparing the start with the end exposes it. Watching silently (A) checks that the mouth looks like speech and not like chewing. Stepping through *M*, *B*, and *P* (C) checks closed lips. A fresh viewer (D) catches faults you no longer notice.

    **Concept Tested:** Lip Sync Review

    **See:** [Lip Sync Review](index.md#lip-sync-review)

---

#### 3. A clip has 12 seconds of speech encoded at 32 kbps. About how large is the audio, before the times are added?

<div class="upper-alpha" markdown>
1. 384 KB
2. 96 KB
3. 48 KB
4. 4 KB
</div>

??? question "Show Answer"
    The correct answer is **C**. The audio takes about \(L \times b / 8\) kilobytes, so \(12 \times 32 / 8 = 48\) KB. The figure of 384 (A) is in kilobits, with the division by eight forgotten. The value 96 (B) divides by four, and 4 (D) divides the bitrate by eight but leaves out the 12 seconds. Predicting size early saves a surprise when the build fails.

    **Concept Tested:** File Size Budgets

    **See:** [File Size Budgets](index.md#file-size-budgets)

---

#### 4. Your new test, "opening the page is silent," passes on the first run. What should you do to check that the test is worth trusting?

<div class="upper-alpha" markdown>
1. Damage the player so it plays on load, and see the test fail
2. Run the same test many times, and see that it always passes
3. Shorten the wait to zero, and see that the test still passes
4. Delete the audio element, and see that the page still loads
</div>

??? question "Show Answer"
    The correct answer is **A**. A test earns trust by failing when the promise is broken. A test that passes no matter what is a cardboard cutout of a guard. Repeated passes (B) say nothing about whether it can fail. Removing the wait (C) makes a late sound easier to miss. Deleting the audio element (D) tests page loading, not whether opening the page is silent.

    **Concept Tested:** Automated Player Tests

    **See:** [Automated Player Tests](index.md#automated-player-tests)

---

#### 5. In a three-group study, A sees a still mascot, B adds the voice, and C adds the animation. B and C score about equally, and both clearly beat A. What is the best reading?

<div class="upper-alpha" markdown>
1. Animation caused the gain, and the voice added nothing to it
2. The study failed, because two of the three groups scored alike
3. Voice and animation each added an equal share of the total gain
4. The voice helped, and animation showed no clear added benefit
</div>

??? question "Show Answer"
    The correct answer is **D**. B compared with A shows what the voice adds, and C compared with B shows what the animation adds. The first gap is clear and the second is not. A has this backwards. Similar scores in two groups are a result, not a failure (B). Equal shares (C) would require C to beat B. The cheaper version may be enough.

    **Concept Tested:** Three-Group Comparison

    **See:** [Three-Group Comparison](index.md#three-group-comparison)

---

#### 6. You expect an effect size of 0.4 and will compare two equal groups. Using the chapter's rule, how many learners do you need in each group?

<div class="upper-alpha" markdown>
1. 40
2. 64
3. 100
4. 400
</div>

??? question "Show Answer"
    The correct answer is **C**. The rule is \(n \approx 16 / d^2\), so \(16 / 0.16 = 100\) learners per group. Dividing 16 by *d* without squaring gives 40 (A). The value 64 (B) belongs to a medium effect of 0.5, and 400 (D) belongs to a small effect of 0.2. Halving the effect size multiplies the needed number by four, which surprises many budgets.

    **Concept Tested:** Sample Size Planning

    **See:** [Sample Size Planning](index.md#sample-size-planning)

---

#### 7. Counts show that 40% of readers mute one clip at the same second. What should you do next?

<div class="upper-alpha" markdown>
1. Listen to that second, and then ask readers why they muted
2. Delete the clip, because muting proves that it harms learning
3. Start logging each reader's name to follow up on every mute
4. Raise the volume, so readers can hear that part more clearly
</div>

??? question "Show Answer"
    The correct answer is **A**. Control counts are clues and not verdicts: they show where something happens, and people can tell you why. A mute may mean "I am in the library," so it proves no harm to learning (B). Names (C) collect far more data than the question needs. Turning the volume up (D) guesses at a cause nobody has checked.

    **Concept Tested:** Mute and Replay Measures

    **See:** [Mute and Replay Measures](index.md#mute-and-replay-measures)

---

#### 8. During a think-aloud session, your tester stops and stares at the screen, unsure how to start the clip. What should you do?

<div class="upper-alpha" markdown>
1. Point to the Play button so that the session can keep moving
2. Ask only, "What are you thinking now?" and then stay quiet
3. Explain how the player works, and then ask if that was clear
4. Ask, "You saw the Play button, right?" to confirm the problem
</div>

??? question "Show Answer"
    The correct answer is **B**. The stuck moment is the valuable one, and a neutral question draws out the reason for it. Pointing (A) or explaining (C) repairs the problem for one person and hides it from you. Asking about the Play button (D) leads the tester to the answer. Keeping quiet is the hard part, especially when you built the button.

    **Concept Tested:** Think-Aloud Testing

    **See:** [Think-Aloud Testing](index.md#think-aloud-testing)

---

#### 9. You are planning a mascot study with 12-year-olds. Which data plan is best?

<div class="upper-alpha" markdown>
1. Video each child using the page, and keep the files for later studies
2. Store names with scores in one shared sheet, so none are mixed up
3. Collect every click and comment now, and decide later what to use
4. Use random codes, collect only planned data, and set a deletion date
</div>

??? question "Show Answer"
    The correct answer is **D**. Random codes protect identities, a narrow plan limits what can leak, and a deletion date ends the risk. Keeping video (A) can identify children for years. Names beside scores (B) should be separate and locked. Collecting everything (C) ignores the rule to gather only what the plan needs. School approval and permission are required too.

    **Concept Tested:** Student Data Privacy

    **See:** [Student Data Privacy](index.md#student-data-privacy)

---

#### 10. Clip users score a little higher on a quiz. Nearby students are on task in 88% of checks in quiet time and 70% while clips play aloud. Which conclusion is best supported?

<div class="upper-alpha" markdown>
1. The clip is a success, since the score of its users is what counts
2. The clip may help users while costing neighbors, so weigh both
3. The observation is irrelevant, since neighbors never pressed Play
4. The clip taught the neighbors less, as their test scores will prove
</div>

??? question "Show Answer"
    The correct answer is **B**. The drop in on-task checks is a cost that the users' own scores can never show, so a fair judgment includes it. Counting only users (A) leaves out part of the room. Not pressing Play (C) is exactly why the neighbors matter: they never agreed to be the audience. No neighbor test scores were measured, so D claims too much.

    **Concept Tested:** Observing Classroom Distraction

    **See:** [Observing Classroom Distraction](index.md#observing-classroom-distraction)

---
