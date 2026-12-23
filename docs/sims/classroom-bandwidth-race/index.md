---
title: "Classroom Bandwidth Race"
description: "Calculate how long a class sharing one connection waits for a file, and then race the downloads to check."
image: sims/classroom-bandwidth-race/classroom-bandwidth-race.png
status: built
---

# Classroom Bandwidth Race

<iframe src="main.html" width="100%" height="637px" scrolling="no" title="Interactive MicroSim: Classroom Bandwidth Race"></iframe>

[Run Classroom Bandwidth Race Fullscreen](main.html){ .md-button .md-button--primary }

Calculate how long a class sharing one connection waits for a file, and then race the downloads to check. This MicroSim is used in [Chapter 1](../../chapters/01-meet-the-talking-mascot/index.md).

## How to Use It

1. Read the file size, the connection speed, and the number of readers.
2. Type the wait in seconds, and press **Start the race** to check it.
3. After the four challenges, try your own sizes and speeds.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will calculate how long a class sharing one connection waits for a file, to within 5 percent of the model value.

**Before you start:** You should know these ideas from the chapter: network bandwidth, Mbps, the difference between bits and bytes, shared connection.

1. **Work one together (5 minutes).** Convert megabytes to megabits, and divide by the speed that each reader gets.
2. **Race (10 minutes).** Complete the four challenges.
3. **Audit (10 minutes).** Find the size of one video on your own site and calculate the wait for a class of 30.

**Goal:** Mastery is 3 of 4 correct within two attempts each.

**Watch for these mistaken ideas:**

- 10 Mbps means 10 megabytes per second.
- Each student gets the full bandwidth.
- A talking character must be heavier than still pictures.

**Check for understanding:** Why does a file that loads quickly at your desk load slowly for a whole class?

## About the Content

The video is an illustrative 10 MB file within the 9 to 20 MB range measured for this book's promo videos. The Bailey and Bounce sizes were measured in December 2026 and are listed in the course description under "Why Lightweight Matters"; the speech and timing sizes there are estimates. Slate's size is the total of the seven PNG files in docs/img/mascot/ on 2026-12-23.

## References

1. [Bandwidth (Computing)](https://en.wikipedia.org/wiki/Bandwidth_(computing)), how connection speed is measured
2. [p5.js Reference](https://p5js.org/reference/), the documentation for the library that runs this MicroSim
