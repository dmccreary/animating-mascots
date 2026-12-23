# References: Eyes, Hands, and Body Language

1. [Gesture](https://en.wikipedia.org/wiki/Gesture) - Wikipedia - Surveys gesture types, including deictic (pointing) and beat gestures, and their ties to speech. Helps you decide which of Slate's movements actually carry meaning.

2. [Blinking](https://en.wikipedia.org/wiki/Blinking) - Wikipedia - Explains how often and how long people blink and what changes the rate. Gives a factual baseline for the irregular blink timing this chapter builds with seeded numbers.

3. [Pseudorandom number generator](https://en.wikipedia.org/wiki/Pseudorandom_number_generator) - Wikipedia - Describes how a starting seed fully determines a random-looking sequence. This is why seeded blinks and glances replay identically when scrubbing or rendering video.

4. Gesture: Visible Action as Utterance - Adam Kendon - Cambridge University Press - Kendon is credited with the analysis of gestures into phases such as preparation, stroke, and recovery, the structure behind this chapter's stroke-on-the-word timing.

5. The Animator's Survival Kit (Expanded Edition) - Richard Williams - Faber and Faber - A widely praised practical treatment of timing, anticipation, overlapping action, and acting, with annotated drawing sequences that translate well into keyframe tables for arms and heads.

6. [transform-origin](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/transform-origin) - MDN Web Docs - Shows how to choose the point an SVG element rotates around. Essential for tilting Slate's board near its base and swinging arms from the shoulder.

7. [Math.random()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random) - MDN Web Docs - Documents JavaScript's built-in random function and states that its seed cannot be chosen or reset, which explains why this chapter supplies its own seeded generator.

8. [Using the Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API/Using_the_Web_Animations_API) - MDN Web Docs - Introduces keyframes, timing, and playback control in the browser. Offers a built-in alternative to hand-written loops for performing short gestures from a gesture library.

9. [KeyframeEffect: composite property](https://developer.mozilla.org/en-US/docs/Web/API/KeyframeEffect/composite) - MDN Web Docs - Explains whether an animation replaces, adds to, or accumulates with other animations on the same property, a browser-level view of the layering and priority problem.

10. [Understanding Success Criterion 2.2.2: Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) - W3C Web Accessibility Initiative - Explains when moving or blinking content needs a way to stop it. Supports the rule that idle motion runs only inside a clip the reader started.
