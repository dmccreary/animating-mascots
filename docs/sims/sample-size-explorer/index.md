---
title: "How Many Students?"
description: "Calculate how many learners a study needs for four effect sizes, and watch 100 simulated studies find or miss the effect."
image: sims/sample-size-explorer/sample-size-explorer.png
status: built
---

# How Many Students?

<iframe src="main.html" width="100%" height="703px" scrolling="no" title="Interactive MicroSim: How Many Students?"></iframe>

[Run How Many Students Fullscreen](main.html){ .md-button .md-button--primary }

Calculate how many learners a study needs for four effect sizes, and watch 100 simulated studies find or miss the effect. This MicroSim is used in [Chapter 19](../../chapters/19-testing-quality-and-learning/index.md).

## How to Use It

1. Press **Run 100 studies** to see how often 30 learners in each group would notice the effect.
2. Calculate the number in each group and in total. You have two attempts.
3. Run the studies again with the number you need. After four studies, choose **Try your own numbers**.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will calculate the number of learners needed in each group for four expected effect sizes.

**Before you start:** You should know these ideas from the chapter: effect size, sample size, the 16/d² rule.

1. **Predict (2 minutes).** Guess how many of 100 studies will notice a medium effect with 30 in each group. Then run them.
2. **Calculate (10 minutes).** Plan the four studies. Run each one at the size you need.
3. **Explore (5 minutes).** Find the group size that notices an effect of 0.2 about 80 times in 100.

**Goal:** Mastery is 3 of 4. The number in each group must be within 1, and the total must match.

**Watch for these mistaken ideas:**

- One class is always enough.
- Halving the effect doubles the number needed.

**Check for understanding:** A study with 30 in each group finds no clear difference. What does that tell you about an effect of 0.2?

## About the Content

The rule n = 16/d² is a standard approximation for two equal groups, 80% power, and a two-sided 5% test. The scores are synthetic: every study draws new scores from two normal distributions that are d standard deviations apart, starting from seed 19. A study notices the effect when the difference in averages is at least 1.96 × √(2/n) standard deviations in favor of animation. With 30 in each group and d = 0.5, about 49% of studies notice it in the long run. With 64, about 81% do. Any one run of 100 will differ by a few.

## References

1. [Power of a Test](https://en.wikipedia.org/wiki/Power_of_a_test), the chance of noticing a real effect
2. [Sample Size Determination](https://en.wikipedia.org/wiki/Sample_size_determination), more ways to plan a study
3. [Effect Size](https://en.wikipedia.org/wiki/Effect_size), what d measures
