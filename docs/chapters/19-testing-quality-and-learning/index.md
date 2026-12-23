---
title: "Testing Quality and Measuring Learning"
description: "Tests whether a talking mascot works correctly and whether it helps students learn, using review tools, automated tests, and carefully designed classroom studies."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 13:02:22"
version: 1.11
---

# Testing Quality and Measuring Learning

## Summary

This chapter tests whether a talking mascot works correctly and whether it helps students learn, using review tools, automated tests, and carefully designed classroom studies. It begins with quality checks for lip sync, file size, and the player, and then moves to comparing groups of learners while protecting student privacy. After this chapter, students will be able to test a clip before release and design a small study of its effect on learning.

## Concepts Covered

This chapter covers the following 11 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Lip Sync Review | 2 |
| File Size Budgets | 2 |
| Automated Player Tests | 2 |
| Learning Experiments | 13 |
| Three-Group Comparison | 2 |
| Sample Size Planning | 2 |
| Mute and Replay Measures | 2 |
| Think-Aloud Testing | 2 |
| Student Data Privacy | 2 |
| Observing Classroom Distraction | 2 |
| Mascot Learning Study | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Meet the Talking Mascot](../01-meet-the-talking-mascot/index.md)
- [Chapter 2: Learning Research: When Animation Helps](../02-learning-research/index.md)
- [Chapter 5: Creating Character Art with AI](../05-character-art-with-ai/index.md)
- [Chapter 6: Tracing Pictures into Vector Paths](../06-tracing-pictures-to-paths/index.md)
- [Chapter 11: Digital Audio Basics](../11-digital-audio-basics/index.md)
- [Chapter 16: Building the Clip Player](../16-building-the-clip-player/index.md)
- [Chapter 17: Reader Choice and Accessibility](../17-reader-choice-accessibility/index.md)
- [Chapter 18: Rendering Promotional Videos](../18-rendering-promotional-videos/index.md)

---

!!! mascot-welcome "Two Questions Before Opening Night"
    ![Slate waving with an open smile](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Does it work? And does it help? A computer can answer the first in ten seconds, but the second needs students, patience, and a willingness to be wrong. Sound and picture, together!

A clip can pass every technical test and teach nobody anything. It can also be a brilliant explanation that never plays on a school laptop. So this chapter has two halves: checking the clip, and then checking the learning.

## Does It Work?

### Lip Sync Review

A **lip sync review** is a short, repeatable check of whether mouth and voice agree. Do it the same way every time, because after an hour with one clip, everything looks fine to you.

1. Watch once at full speed without stopping, the way a reader would.
2. Watch once with the sound off. The mouth should look like speech and not like chewing.
3. Step through every *M*, *B*, and *P*. The lips must close.
4. Compare the first word with the last to catch drift.
5. Ask someone who has never seen the clip whether anything looked odd. Do not say what to look for.

Write down the time of each fault, such as "4.2 s: lips open on *b* in *bend*." A note that says "mouth weird" will help nobody on Monday, including you. The table in [Chapter 16](../16-building-the-clip-player/index.md) then points to the cause.

### File Size Budgets

A **file size budget** is a limit that you set *before* you build. A mascot project needs two: one for the character, which is downloaded once, and one for each clip. This course uses under 200 KB for the character, compressed, and under 50 KB for each clip of 10 seconds or less.

You can predict a clip's size from its length and bitrate. With *L* seconds of sound at *b* kilobits per second, the audio takes about \(L \times b / 8\) kilobytes. Ten seconds at 24 kbps is \(10 \times 24/8 = 30\) KB, plus about 2 KB for the times. That fits. The same clip at 48 kbps needs 60 KB for sound alone, and it does not.

Let the build measure the files and *fail* when one is too large. A budget that only prints a polite warning is a wish.

#### Diagram: Pack Light

<iframe src="../../sims/clip-budget-balancer/main.html" width="100%" height="574px" scrolling="no" title="Interactive MicroSim: Pack Light"></iframe>

[Run Pack Light Fullscreen](../../sims/clip-budget-balancer/main.html){ .md-button }

<details markdown="1">
<summary>Pack Light</summary>
Type: microsim
**sim-id:** clip-budget-balancer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>

**Learning Objective:** The learner will calculate the size of a clip from its length and bitrate and decide whether it meets a 50 KB budget.

**Prerequisites:** bitrate, kilobyte, file size budget (defined above and in Chapter 11).

**Evidence of Mastery:** For each of four clips the learner enters a size within 1 KB of the rule and picks Fits or Too big. Correct when both are right. Mastery is 3 of 4.

**Misconceptions:** (1) A shorter clip always fits. (2) The times file is a large part of a clip.

**Instructional Rationale:** Calculating before seeing the answer builds the habit of predicting size at the script stage.

**Content:** 

| Clip | Length | Bitrate | Size | Verdict | Why (feedback) |
|---|---|---|---|---|---|
| Tip | 10 s | 24 kbps | 31.7 KB | Fits | Speech in Opus is clear at this rate. |
| Warning | 12 s | 64 kbps | 98.0 KB | Too big | This rate suits music, not one voice. |
| Story | 20 s | 16 kbps | 43.3 KB | Fits | It fits, but listen for dull or rough sound. |
| Welcome | 8 s | 48 kbps | 49.3 KB | Fits | Only just: one more second would break the budget. |

**Provenance:** The time-data rate of 1/6 KB per second comes from about 5 KB for a 30-second clip, measured for the Bounce project in December 2026. The clips are illustrative.

**Rules:** Size in KB = L × b / 8 + L / 6, rounded to 0.1, with 1 KB = 1,000 bytes. Fits when size < 50 KB. Free exploration: L min 2, max 30, step 1, default 10, unit s; b min 16, max 96, step 8, default 24, unit kbps.

**Learner Activity:** 1. Read the clip card. 2. Calculate. 3. Enter the size and verdict. 4. Check. 5. Move the sliders and find the longest clip that fits at 24 kbps.

**Feedback:** Two attempts per clip. The calculation is then shown with the Why text. Score out of 4. The longest clip at 24 kbps is 15 s, at 47.5 KB.

**Starting State:** The Tip card and an empty size box. The question on screen is "Will it fit?"

**Chapter Anchors:** 50 KB per clip; 10 s at 24 kbps needs 30 KB of audio plus about 2 KB of times.
</details>

### Automated Player Tests

**Automated player tests** are small programs that use the player and check the result. They never get bored, so they can run after every change. Test the promises that would hurt most if they broke:

- A new reader opens the page: no sound, no motion
- Play starts the clip, and Stop returns to the still picture
- A damaged cookie means quiet
- Every clip has captions, a transcript, and a size within budget

This test uses Playwright, the browser driver from Chapter 18. It opens the page, waits, and checks that the audio is still paused:

```javascript
import { test, expect } from '@playwright/test';

test('opening the page is silent', async ({ page }) => {
  await page.goto('http://localhost:8000/clips/ch07-pivot-tip/main.html');
  await page.waitForTimeout(2000);
  const paused = await page.locator('audio').evaluate(a => a.paused);
  expect(paused).toBe(true);
  await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
});
```

A test can prove that Slate is silent. It cannot prove that Slate is *charming*. Keep the human review too.

!!! mascot-tip "Break It on Purpose"
    ![Slate pointing up at a star](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    After you write a test, damage the player and run it again. The test should fail. A test that passes no matter what you do is not guarding the door; it is a cardboard cutout of a guard.

## Does It Help?

### Learning Experiments

A **learning experiment** compares groups of learners who differ in one planned way, to find out what caused a difference in learning. The planned difference is the **independent variable**, such as still or animated. What you measure is the **dependent variable**, such as a test score.

[Chapter 2](../02-learning-research/index.md) covered what other researchers found. Their averages come from other characters, lessons, and students, and very few studies tested a cartoon mascot inside a full textbook. If you want to know about *yours*, you have to ask.

Three habits separate an experiment from a hopeful story:

- **Random assignment.** Chance decides who gets which version. If students choose, then the keen ones may all choose the animation, and you will have measured keenness.
- **Everything else equal.** Use the same words, the same time, and the same test. If the animated version also has a better example, you cannot tell which one helped.
- **A plan written first.** Decide what you will measure and how many students you need before you see any results. Otherwise it is tempting to keep looking until something seems to work.

Test what matters. A **retention** question asks learners to remember, and a **transfer** question asks them to use the idea somewhere new. Check what they knew beforehand, too, with a short pretest.

**Worked example.** Ms. Ortiz teaches pivots to 60 students. A computer assigns 30 to a still mascot and 30 to an animated one, with identical text. Three days later, everyone answers ten transfer questions. The animated group averages 7.1 and the still group 6.8, with a standard deviation of 2.0. The effect size is

\[ d = \frac{7.1 - 6.8}{2.0} = 0.15 \]

That is a small difference. With only 30 in each group, chance alone could easily produce one that size, or hide a larger one. The honest report says, "We did not find a clear difference." It does not say, "Animation works!", and it does not say, "Animation is useless." It may be disappointing, but nobody has been misled.

#### Diagram: Spot the Unfair Test

<iframe src="../../sims/experiment-design-critique/main.html" width="100%" height="669px" scrolling="no" title="Interactive MicroSim: Spot the Unfair Test"></iframe>

[Run Spot the Unfair Test Fullscreen](../../sims/experiment-design-critique/main.html){ .md-button }

<details markdown="1">
<summary>Spot the Unfair Test</summary>
Type: microsim
**sim-id:** experiment-design-critique<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/statistics-course/tree/main/docs/sims/experimental-designs-compare<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** critique<br/>

**Learning Objective:** The learner will critique six study plans by naming the flaw that would make each result hard to trust.

**Prerequisites:** random assignment, independent and dependent variables, pretest, plan written first (defined above).

**Evidence of Mastery:** The learner chooses one verdict per plan. Mastery is 5 of 6.

**Misconceptions:** (1) A large group fixes a biased comparison. (2) Enjoyment shows learning.

**Instructional Rationale:** Naming a specific flaw, and not merely saying "bad study," shows that the learner can apply the criteria.

**Content:** Verdicts: Sound plan, Not randomly assigned, More than one thing differs, Measures the wrong thing, Chosen after seeing the results.

| Plan | Verdict | Why (feedback) |
|---|---|---|
| Four hundred students pick the still or the animated page. Both have the same text and the same test, and the scores are compared. | Not randomly assigned | Keen students may pick the animation. A large group does not fix that. |
| Random groups. The animated page also has an extra worked example. | More than one thing differs | The example might explain any gain. |
| Random groups, same text, same test after three days, and a plan written first. | Sound plan | Only the mascot differs. |
| Random groups. Students rate how much they liked the page, and the report says they learned more. | Measures the wrong thing | Liking is not learning. |
| Class 1 sees the still page, and Class 2 sees the animated page. Both classes have the same teacher, the same text, and the same test. | Not randomly assigned | The classes may already differ. |
| Twelve measures are collected, and only the one that favored animation is reported. | Chosen after seeing the results | With enough measures, one will look good by chance. |

**Provenance:** Written for this sim; illustrative.

**Rules:** One verdict per plan. Order is shuffled.

**Learner Activity:** 1. Read the plan. 2. Pick the verdict. 3. See the flaw marked. 4. Choose a repair and read the improved plan.

**Feedback:** Two attempts per plan. The Why text follows. Score out of 6 on the first attempt.

**Starting State:** The first plan. The question on screen is "Would you believe this result?"

**Chapter Anchors:** Random assignment, everything else equal, and a plan written first.
</details>

### Three-Group Comparison

A **three-group comparison**, or **A/B/C test**, separates the voice from the movement. With only a still page and a full animation, a gain could come from either one.

| Group | Sees | Hears |
|---|---|---|
| A | Still mascot and text | Nothing |
| B | Still mascot and text | The voice |
| C | Animated mascot and text | The voice |

B compared with A shows what the voice adds. C compared with B shows what the *animation* adds, and that is the question this book cares about. If B does as well as C, you have good news of a different kind: the cheaper version is enough.

### Sample Size Planning

**Sample size planning** works out how many learners you need before you start. Small effects hide easily among the ordinary differences between people. A handy rule for comparing two equal groups is

\[ n \approx \frac{16}{d^2} \text{ learners in each group} \]

It gives you about an 80% chance of noticing an effect of size *d*, using the usual 5% standard for a false alarm. For a medium effect of 0.5, that is \(16/0.25 = 64\) in each group. For a small effect of 0.2, it is \(16/0.04 = 400\).

So one classroom cannot settle whether a mascot gives a small gain. It *can* find a large problem, such as nobody noticing the Play button. Match the question to the number of people you have, or combine results from several schools.

#### Diagram: How Many Students?

<iframe src="../../sims/sample-size-explorer/main.html" width="100%" height="703px" scrolling="no" title="Interactive MicroSim: How Many Students?"></iframe>

[Run How Many Students? Fullscreen](../../sims/sample-size-explorer/main.html){ .md-button }

<details markdown="1">
<summary>How Many Students?</summary>
Type: microsim
**sim-id:** sample-size-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/token-efficiency/tree/main/docs/sims/ab-test-sample-size-calculator<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>

**Learning Objective:** The learner will calculate the number of learners needed in each group for four expected effect sizes.

**Prerequisites:** effect size, sample size, the 16/d² rule (defined above and in Chapter 2).

**Evidence of Mastery:** The learner enters the number per group and the total for the stated number of groups. Correct when both match, within 1 per group. Mastery is 3 of 4.

**Misconceptions:** (1) One class is always enough. (2) Halving the effect doubles the number needed.

**Instructional Rationale:** Calculating with the rule and then watching simulated studies miss a real effect connects the formula to its meaning.

**Content:** 

| Study | d | Groups | Per group | Total | Why (feedback) |
|---|---|---|---|---|---|
| Medium effect | 0.5 | 2 | 64 | 128 | About four classes. |
| Large effect | 0.8 | 2 | 25 | 50 | Big differences show quickly. |
| Small effect | 0.2 | 2 | 400 | 800 | Halving d multiplies the number by four, so an effect of 0.4 needs only 100 in each group. |
| Medium effect with A, B, and C | 0.5 | 3 | 64 | 192 | Comparing several pairs needs somewhat more than this in practice. |

**Provenance:** The rule is a standard approximation for two equal groups, 80% power, and a two-sided 5% test. Simulated scores are synthetic, seed 19.

**Rules:** Per group = 16 / d², rounded up. Exploration: d min 0.1, max 1.0, step 0.1, default 0.5; per group min 10, max 500, step 10, default 30. The sim draws 100 studies with normal scores and marks a study as "noticed" when the difference in means is >= 1.96 × sqrt(2 / n) standard deviations.

**Learner Activity:** 1. Read the study. 2. Calculate. 3. Check. 4. Run 100 simulated studies. 5. Change n and watch how many notice the effect.

**Feedback:** Two attempts per study. The Why text follows. Score out of 4.

**Starting State:** d is 0.5 with 30 per group. The question on screen is "Would two classrooms notice?"

**Chapter Anchors:** 64 per group at d = 0.5; 400 per group at d = 0.2.
</details>

!!! mascot-thinking ""We Found Nothing" Has Two Meanings"
    ![Slate with a finger on their chin](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    It can mean that there is nothing there. It can also mean that you searched a football field with a birthday candle. Before you say that a mascot does not help, check how bright your light was.

### Mute and Replay Measures

**Mute and replay measures** count what readers do with the controls: plays, stops, mutes, replays, and clips finished. They are clues and not verdicts. A replay may mean "I loved it" or "I could not follow it." A mute may mean "I am in the library." Few plays may mean that nobody saw the button.

Use the counts to choose questions, and then ask people. If 40% of readers mute the same clip at the same second, go and listen to that second. And if you do not need a count, do not collect it.

### Think-Aloud Testing

**Think-aloud testing** asks one person to use the page while saying what they are thinking. Sit beside them, give them a task, and then keep quiet, which is the hard part. When they get stuck, ask only, "What are you thinking now?"

Five people will usually show you the biggest problems. You might hear, "Is it going to talk? I don't want it to talk," or, "Oh, *that's* a button?" Think-aloud sessions tell you *why* something fails. They cannot tell you how much people learned.

### Observing Classroom Distraction

**Observing classroom distraction** looks at the students who are *not* using the clip. They never agreed to be the audience. Choose a few nearby students in advance. Every 30 seconds, note whether each one is on task, and compare minutes when clips are playing with minutes when they are not. Two observers should watch the same students for a while, to see whether they agree.

Suppose nearby students are on task in 88% of the checks during quiet time and 70% while clips play aloud. Then the clip has a cost that no test score of its own user will ever show.

### Student Data Privacy

**Student data privacy** means collecting as little as possible about learners and protecting what you do collect. Children have special legal protection in many places. In the United States, two laws to know are FERPA, for education records, and COPPA, for online services used by children under 13. Schools have their own rules as well.

Before any study:

- Get approval from the school, and permission from parents and students as its rules require
- Use random codes in place of names, and keep any list that links them separate and locked
- Collect only what your plan needs, and set a date to delete it
- Let anyone stop at any time without a penalty
- Report groups and never individuals

!!! mascot-warning "A Recording of a Child Is Not Just Data"
    ![Slate holding up both hands](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Video or audio of students can identify them for years. Take written notes when notes will do. If you truly need a recording, get specific permission, store it safely, and delete it on the date you promised.

#### Diagram: What Can This Evidence Tell You?

<iframe src="../../sims/evidence-matcher/main.html" width="100%" height="645px" scrolling="no" title="Interactive MicroSim: What Can This Evidence Tell You?"></iframe>

[Run What Can This Evidence Tell You? Fullscreen](../../sims/evidence-matcher/main.html){ .md-button }

<details markdown="1">
<summary>What Can This Evidence Tell You?</summary>
Type: microsim
**sim-id:** evidence-matcher<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** recommend<br/>

**Learning Objective:** The learner will recommend the best method for each of seven questions about a talking mascot.

**Prerequisites:** lip sync review, automated test, three-group comparison, mute and replay measures, think-aloud testing, classroom observation (defined above).

**Evidence of Mastery:** The learner assigns one method to each question. Mastery is 6 of 7.

**Misconceptions:** (1) Click counts show learning. (2) An experiment is always the best method.

**Instructional Rationale:** Recommending a method for a purpose requires weighing what each kind of evidence can and cannot show.

**Content:** 

| Question | Best method | Why (feedback) |
|---|---|---|
| Does the page stay silent when it opens? | Automated test | A computer can check it after every change. |
| Do the lips close on every B? | Lip sync review | It takes eyes and slow stepping. |
| Does animation add anything to learning beyond the voice? | Three-group comparison | Only a group with voice alone separates the two. |
| Why do readers ignore the Play button? | Think-aloud testing | You need to hear their reasons. |
| Are students at nearby desks disturbed? | Classroom observation | They are not the ones using the page. |
| Which second of the clip do readers most often mute? | Mute and replay measures | Counts show where, though not why. |
| Is the welcome clip within 50 KB? | Automated test | Measuring a file needs no opinion. |

**Provenance:** From the method descriptions in this chapter.

**Rules:** Each question has one best answer. Automated test is used twice.

**Learner Activity:** 1. Read the question. 2. Choose a method. 3. Check. 4. Read what that method cannot tell you.

**Feedback:** Two attempts per question. The Why text follows. Score out of 7 on the first attempt.

**Starting State:** The first question and six methods. The question on screen is "How would you find out?"

**Chapter Anchors:** Counts are clues, not verdicts; experiments show what works, and think-alouds show why.
</details>

### Mascot Learning Study

A **mascot learning study** puts the pieces together. Write a one-page plan before you begin. This one is small enough for a school:

| Part | Plan |
|---|---|
| Question | Does an animated mascot improve transfer beyond voice alone? |
| Groups | A still, B voice only, C voice with animation, assigned at random |
| Same for all | Text, diagram, time allowed, headphones |
| Measures | Pretest; five retention and five transfer questions, three days later |
| Also watched | Mutes, comments, and nearby students in a separate session |
| Number | 64 per group, from several schools; otherwise called a pilot |
| Protection | School approval, permission, codes, deletion date |
| Decision | Keep animation only where C beats B, or where the clip shows movement that a picture cannot |

The last row matters most. Decide *in advance* what would change your mind. Then publish the answer even if it is "no difference." Another author may be about to spend a month finding out the same thing.

!!! mascot-encourage "A Disappointing Result Is Still a Result"
    ![Slate giving two thumbs up](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    You may find that a favorite clip does nothing. That stings, and I say this as the one doing the waving. But now you can spend your time on something that works, and very few authors can say that they checked.

## Before You Go

### Take Two: Try It Yourself

1. Write the budget and the silent-opening test for one clip. Then break each one on purpose.
2. Run one think-aloud session. Count how many times you wanted to explain something.
3. Write a one-page study plan, and calculate how many learners it needs.

## Summary

- Review lip sync the same way every time, and let machines guard size and silence.
- Assign groups at random, change one thing, and write the plan first.
- Compare still, voice only, and voice with animation to learn what movement adds.
- Small effects need hundreds of learners. A small class can still find large problems.
- Counts show where, think-alouds show why, and experiments show whether.
- Collect little, protect it, and delete it on time.

!!! mascot-celebration "You Asked, and You Can Handle the Answer"
    ![Slate jumping with the clapper wide open](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now prove that a clip works and find out honestly whether it helps. That makes you more than an animator. One chapter is left: we connect every step into a machine that you can run again next year, and then you build a mascot of your own.

[See Annotated References](./references.md)
