# References: Browser Animation with JavaScript

1. [Linear interpolation](https://en.wikipedia.org/wiki/Linear_interpolation) - Wikipedia - Defines the simple formula for finding values between two endpoints and notes its use in computer graphics. Nearly every motion in this chapter, including path morphing, builds on it.

2. [Finite-state machine](https://en.wikipedia.org/wiki/Finite-state_machine) - Wikipedia - Explains systems with a fixed set of states and defined transitions between them. It provides the model for switching a mascot cleanly among idle, talking, and gesturing behaviors.

3. [Open-source license](https://en.wikipedia.org/wiki/Open-source_license) - Wikipedia - Describes what makes a license open source and compares permissive and copyleft families. It helps you choose animation libraries and understand your obligations when you distribute them.

4. Robert Penner's Programming Macromedia Flash MX - Robert Penner - McGraw-Hill/Osborne - Penner is credited with the widely used easing equations for ease-in, ease-out, and related curves. His explanation of motion and tweening remains relevant in JavaScript, despite the dated platform.

5. The Nature of Code - Daniel Shiffman - No Starch Press - A widely praised, beginner-friendly treatment of motion using vectors, velocity, forces, and springs in p5.js. It helps web developers understand spring motion and frame-by-frame simulation.

6. [Window: requestAnimationFrame() method](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) - MDN Web Docs - Reference for scheduling drawing before the browser repaints, using timestamps. It underpins the animation loop, elapsed time, and frame independence across screens with different refresh rates.

7. [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) - MDN Web Docs - Overview of running and controlling keyframe animations from JavaScript. It covers the timing and playback features you need to pause, seek, and sequence a mascot's gestures.

8. [Using CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using) - MDN Web Docs - Practical guide to keyframes and animation properties, with examples. It shows how to create repeating or one-time motion without writing your own JavaScript animation loop.

9. [Easing Functions Cheat Sheet](https://easings.net/) - easings.net - Visual catalog of common easing curves with their formulas and previews. Comparing them side by side helps you pick motion that feels natural for each mascot gesture.

10. [How to create high-performance CSS animations](https://web.dev/articles/animations-guide) - web.dev - Explains why animating transform and opacity is cheaper than properties that trigger layout or paint. It guides performance choices so a mascot never makes the page stutter.
