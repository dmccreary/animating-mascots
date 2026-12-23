---
title: "Did You Get My Message?"
description: "Step through five logs of messages between a page and a mascot, find the first step that went wrong, and name the cause."
image: sims/mascot-message-tracer/mascot-message-tracer.png
status: built
---

# Did You Get My Message?

<iframe src="main.html" width="100%" height="896px" scrolling="no" title="Interactive MicroSim: Did You Get My Message?"></iframe>

[Run Did You Get My Message Fullscreen](main.html){ .md-button .md-button--primary }

Step through five logs of messages between a page and a mascot, find the first step that went wrong, and name the cause. This MicroSim is used in [Chapter 16](../../chapters/16-building-the-clip-player/index.md).

## How to Use It

1. Press **Next message** to watch each message cross, or show the whole log at once.
2. Select the first step that went wrong. The fault may also be a message that is missing.
3. Name the cause and check your answer. Then apply the fix and watch the conversation again.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will examine a log of messages between a page and a mascot frame and locate the fault in each of five recordings.

**Before you start:** You should know these ideas from the chapter: iframe, sandbox, postMessage, mascot message protocol.

1. **Learn the healthy order (2 minutes).** Step through the first log slowly.
2. **Trace (10 minutes).** Find the fault in the other logs. Watch what Slate does after each message.
3. **Apply (5 minutes).** Write the one line of code that would log every message on your own page.

**Goal:** Mastery is 4 of 5 logs, with the step and the cause both right.

**Watch for these mistaken ideas:**

- A lost message causes an error.
- Any message that arrives can be trusted.

**Check for understanding:** A mascot stands still while its voice plays. The browser console shows no errors. Which message would you look for first?

## About the Content

The logs were written for this MicroSim from the chapter's protocol. Each is a short extract: the many `time` messages in the middle appear as one step.

## References

1. [Window: postMessage() method](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage), how pages exchange messages, with security advice
2. [MessageEvent: source property](https://developer.mozilla.org/en-US/docs/Web/API/MessageEvent/source), the window that sent a message
3. [The Inline Frame Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe), the frame that holds the mascot, and its sandbox
