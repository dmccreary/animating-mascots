---
title: "Whose Cookie Is This?"
description: "Read the path and lifetime of five cookies, mark the pages that can read each one, and choose when it ends."
image: sims/cookie-scope-mapper/cookie-scope-mapper.png
status: built
---

# Whose Cookie Is This?

<iframe src="main.html" width="100%" height="643px" scrolling="no" title="Interactive MicroSim: Whose Cookie Is This?"></iframe>

[Run Whose Cookie Is This Fullscreen](main.html){ .md-button .md-button--primary }

Read the path and lifetime of five cookies, mark the pages that can read each one, and choose when it ends. This MicroSim is used in [Chapter 17](../../chapters/17-reader-choice-accessibility/index.md).

## How to Use It

1. Read the cookie, one part at a time.
2. Mark every page that can read it, choose when it ends, and press **Check**. You have two attempts.
3. Look at the map. The thick line shows the scope of the cookie.

Every control works with a mouse, a finger, or the keyboard. Nothing moves until you ask it to.

## Lesson Plan

**Learning objective:** The learner will examine a cookie's path and lifetime to determine which pages can read it and when it disappears.

**Before you start:** You should know these ideas from the chapter: cookie, path, session cookie, persistent cookie, max-age.

1. **Look (2 minutes).** Find the two folders and the second site on the map. Which page sets the cookie?
2. **Examine (8 minutes).** Work through the five cookies.
3. **Apply (5 minutes).** Write the cookie that a history book in `/history/` should set, to be remembered for 7 days.

**Goal:** Mastery is 4 of 5. The pages and the ending must both be right.

**Watch for these mistaken ideas:**

- A cookie belongs to a page.
- Closing a tab always deletes a session cookie.
- No path means the whole site.

**Check for understanding:** Your book sets a cookie with `path=/` on a server that holds six books. Who else can read it?

## About the Content

The answers follow the standard browser rules for a cookie set without a `Domain` attribute. The page must be on the same host, and its address must begin with the path of the cookie. Some browsers restore session cookies when they reopen with the tabs from last time. This MicroSim only draws cookies and never sets one.

## References

1. [Using HTTP Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies), a guide to paths, lifetimes, and scope
2. [Document: cookie Property](https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie), how JavaScript reads and writes cookies
3. [RFC 6265](https://www.rfc-editor.org/rfc/rfc6265), the standard that defines path matching and the default path
