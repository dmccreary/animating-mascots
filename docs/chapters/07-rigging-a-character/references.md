# References: Rigging a Two-Dimensional Character

1. [Skeletal animation](https://en.wikipedia.org/wiki/Skeletal_animation) - Wikipedia - Explains animating a character through a hierarchy of bones bound to its surface or shapes. It introduces rigging and the bone-based deformation that the chapter contrasts with simpler rigid parts.

2. [Forward kinematics](https://en.wikipedia.org/wiki/Forward_kinematics) - Wikipedia - Describes computing where an end point lands from known joint values along a chain. This is how rotating a shoulder, elbow, and wrist positions your mascot's hand.

3. [Inverse kinematics](https://en.wikipedia.org/wiki/Inverse_kinematics) - Wikipedia - Covers solving for joint angles that place an end point at a target, including use in animation. It explains why a pointing gesture can have two solutions or none.

4. Introduction to Robotics: Mechanics and Control (4th Edition) - John J. Craig - Pearson - Known for Craig's convention, a modified Denavit-Hartenberg notation, and careful frame labeling. Its two-link arm examples clearly teach the forward and inverse kinematics behind a mascot's arm.

5. Computer Animation: Algorithms and Techniques (3rd Edition) - Rick Parent - Morgan Kaufmann - A widely praised, clear treatment of hierarchical models, forward and inverse kinematics, shape deformation, and interpolation. It connects the mathematics directly to animating characters rather than robots.

6. [transform](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/transform) - MDN Web Docs - Reference for translating, rotating, scaling, and skewing SVG elements and groups. Nesting these transforms is how a parent part carries its children in the chapter's part hierarchy.

7. [transform-origin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-origin) - MDN Web Docs - Explains how to set the point around which an element's transforms apply, with examples. Correct origins become your pivot points, keeping arms attached at the shoulder while they rotate.

8. [Document Structure - SVG 2](https://www.w3.org/TR/SVG2/struct.html) - W3C - The specification section defining groups, reusable definitions, identifiers, and element order. These features support naming rig parts, organizing the hierarchy, and controlling which parts draw in front.

9. [Paths](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/Paths) - MDN Web Docs - Tutorial on SVG path commands, including lines, Bézier curves, and arcs. Reading these commands lets you check that two shapes have matching points before morphing one into another.

10. [Introducing JSON](https://www.json.org/json-en.html) - JSON.org - A concise definition of JSON syntax with diagrams for objects, arrays, and values. It is the natural format for writing down pivots, pose deltas, and a reusable pose library.
