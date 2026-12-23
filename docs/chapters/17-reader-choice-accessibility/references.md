# References: Reader Choice and Accessibility

1. [Web Content Accessibility Guidelines](https://en.wikipedia.org/wiki/Web_Content_Accessibility_Guidelines) - Wikipedia - History, structure, and conformance levels of the W3C guidelines, giving context for the audio control and pause, stop, hide criteria that this chapter turns into working player behavior.

2. [HTTP cookie](https://en.wikipedia.org/wiki/HTTP_cookie) - Wikipedia - Explains session and persistent cookies, scope attributes, and privacy concerns, the background needed to understand how a book remembers a reader's motion and sound choices.

3. [Web accessibility](https://en.wikipedia.org/wiki/Web_accessibility) - Wikipedia - Surveys the disabilities, assistive technologies, and laws that shape accessible websites, helping newcomers see why captions, transcripts, keyboard access, and screen reader support matter.

4. A Web for Everyone - Sarah Horton and Whitney Quesenbery - Rosenfeld Media - Builds accessible user experience around personas of people with different disabilities, a method you can borrow to check whether a talking mascot works for readers unlike yourself.

5. Inclusive Design Patterns - Heydon Pickering - Smashing Magazine - Treats accessibility as part of ordinary interface design, working through common components pattern by pattern, which is useful when building the preferences panel and keyboard-friendly playback buttons.

6. [Autoplay guide for media and Web Audio APIs](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) - MDN Web Docs - Describes browser autoplay blocking and how to detect a refused play request, the basis for this chapter's opt-in playback rule and its autoplay fallback.

7. [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) - MDN Web Docs - Practical guide to creating cookies and setting lifetime, path, and security attributes, directly supporting preferences that must work for books deployed at any web address.

8. [Understanding Success Criterion 1.4.2: Audio Control](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html) - W3C Web Accessibility Initiative - Explains why sound that plays automatically for more than three seconds needs a pause, stop, or volume control, especially for screen reader users.

9. [Understanding Success Criterion 2.2.2: Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) - W3C Web Accessibility Initiative - Explains when moving or blinking content needs a way to pause, stop, or hide it, which applies directly to a mascot's idle motion.

10. [prefers-reduced-motion CSS media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) - MDN Web Docs - Shows how to detect a reader's operating system request for less motion, so the mascot can respect it before anyone opens the preferences panel.
