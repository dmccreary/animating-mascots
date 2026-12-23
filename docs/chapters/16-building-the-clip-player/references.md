# References: Building the Clip Player

1. [HTML audio](https://en.wikipedia.org/wiki/HTML_audio) - Wikipedia - Introduces the audio element, its attributes, supported formats, and related browser audio interfaces. It orients readers before they write the playback code at the heart of the clip player.

2. [Closed captioning](https://en.wikipedia.org/wiki/Closed_captioning) - Wikipedia - Explains what captions are, how they developed, and who relies on them. It supports the chapter's requirement that every spoken mascot line also be readable on screen.

3. [Same-origin policy](https://en.wikipedia.org/wiki/Same-origin_policy) - Wikipedia - Describes the browser rule that keeps pages from different origins apart. It explains why an embedded, sandboxed mascot needs window messaging and why senders must be checked.

4. Web Audio API - Boris Smus - O'Reilly Media - A concise, widely praised introduction to the audio context, its precise timing model, and node graphs, helpful for deciding when the simple audio element is no longer enough.

5. JavaScript: The Definitive Guide (7th Edition) - David Flanagan - O'Reilly Media - A widely praised, clear reference covering events, media elements, the Web Audio API, and cross-window messaging, the browser features this chapter combines into one player.

6. [The audio element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/audio) - MDN Web Docs - Reference for attributes, events, methods, formats, and accessibility advice. It is essential for reading currentTime, building playback controls, and controlling how much audio loads.

7. [A tale of two clocks](https://web.dev/articles/audio-scheduling) - web.dev - Chris Wilson's article contrasts JavaScript timers with the Web Audio clock and shows how to coordinate them. It reinforces the rule that audio should supply the time.

8. [Window: postMessage() method](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) - MDN Web Docs - Documents safe messaging between windows, including target origins and verifying the sender. These details matter directly when designing the page-to-mascot message protocol.

9. [Play safely in sandboxed IFrames](https://web.dev/articles/sandboxed-iframes) - web.dev - Explains the sandbox attribute, granting only needed permissions, and communicating with postMessage. It supports the chapter's approach to embedding a mascot player inside a textbook page.

10. [Understanding Success Criterion 1.2.2: Captions (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html) - W3C Web Accessibility Initiative - Explains the accessibility requirement for captions on prerecorded synchronized media, its intent, and ways to meet it in your player.
