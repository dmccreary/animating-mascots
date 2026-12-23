# MicroSims

MicroSims are small, interactive educational simulations — each one focused on
a single concept. They live under `docs/sims/<sim-name>/` and are embedded
into chapters via iframes.

New MicroSims can be created with the `microsim-generator` skill, which routes
to the appropriate library (p5.js, Chart.js, vis-network, Mermaid, Leaflet,
Plotly, Venn.js).

## Chapter 1: Meet the Talking Mascot

- [Five Levels of Intelligent Textbooks](book-levels/index.md): compare what a textbook can do for its reader
  at each level, from static text to autonomous AI
- [Slate's Seven Poses Poster](seven-poses-poster/index.md): an interactive poster of Slate's seven standard poses. Explore the job of each pose, and then cast the right one for eight teaching moments
- [Is It Still Slate?](is-it-still-slate/index.md): judge ten proposed changes to Slate and decide which ones break the character's identity
- [Wave Frame Sorter](wave-frame-sorter/index.md): put six shuffled frames of Slate in order so that the arm rises smoothly, and then see what the frame rate changes
- [Classroom Bandwidth Race](classroom-bandwidth-race/index.md): calculate how long a class sharing one connection waits for a file, and then race the downloads to check
- [Anatomy of a Mascot Page Poster](mascot-page-anatomy/index.md): an interactive poster that shows which file controls each part of a small mascot page: HTML, CSS, JavaScript, or JSON
- [Click to Wave Tracer](click-to-wave-tracer/index.md): trace the seven things that happen between a reader's click and Slate's wave, with the code in view
- [Rehearsal or Performance?](build-or-run-sorter/index.md): sort ten jobs in a talking-mascot project into rehearsal (build time) or performance (run time)

## Chapter 2: Learning Research

- [Effect Size Visualizer](effect-size-visualizer/index.md): slide Cohen's d and watch two groups of scores
  pull apart
- [Goal Repair Shop](goal-repair-shop/index.md): judge eight learning goals: is each one ready to use, or is it missing an action, content, or a standard?
- [Desk Space Sorter](desk-space-sorter/index.md): sort nine moments from a lesson into intrinsic, extraneous, or germane load
- [Seven Mistakes on One Page Poster](multimedia-principles-poster/index.md): an interactive poster of a lesson page with seven design mistakes. Name the multimedia principle that each one breaks, and watch the page get repaired
- [What the Meta-Analyses Found](mascot-evidence-chart/index.md): read a chart of effect sizes from published research, and judge five claims about talking mascots against it
- [The Director's Decision Desk](animate-or-not-desk/index.md): choose a still mascot, a voice, or a talking clip for six page situations, and give the deciding reason

## Chapter 3: Principles of Animation

- [Frame Rate and Jump Size Lab](frame-rate-jump-lab/index.md): predict how far a moving hand jumps in each frame, and whether the jump leaves a visible gap
- [Keyframe Blocking Table](keyframe-blocking-table/index.md): calculate the arm angle of an in-between frame from two keyframes
- [Easing Curve Race](easing-curve-race/index.md): watch four arms move with four easing curves, and match each movement to its graph
- [Name That Principle Poster](animation-principles-poster/index.md): an interactive poster of eight short movements. Play each one, and name the animation principle that it shows
- [Idle Motion Tuning Bench](idle-motion-bench/index.md): judge whether six idle motion settings make Slate look lifelike, lifeless, or distracting
- [Pose Swap Storyboard](pose-swap-storyboard/index.md): plan a pose swap sequence for a six-second spoken line, preview it, and meet four checks

## Chapter 4: SVG Graphics for Characters

- [Pixels or Shapes Zoom Lens](raster-vector-zoom/index.md): zoom in on a pixel copy and a shape copy of the same eye, and predict which one stays sharp
- [Coordinate and ViewBox Explorer](svg-viewbox-explorer/index.md): calculate where a point in an SVG drawing lands on the screen for four viewBox settings
- [Mouth Curve Workshop](mouth-curve-workshop/index.md): drag the control points of two curves to build three mouth shapes for Slate
- [Layer Stack Puzzle](svg-layer-stack/index.md): put seven layers in painting order so that every part of Slate can be seen
- [Find the Pivot](svg-pivot-finder/index.md): watch a part turn about the wrong point, name the joint it should turn about, and move the pivot there
- [Pick the Animation Level](animation-level-picker/index.md): choose pose swap, hybrid, or full vector animation for six characters, and give the deciding reason

## Chapter 5: Creating Character Art with AI

- [Mascot Prompt Builder](mascot-prompt-builder/index.md): build an image prompt for Slate from seven choices, and then check it for parts that can be misread
- [Spot the Drawing Errors](ai-drawing-error-hunt/index.md): an interactive poster that shows six staged drawings of Slate. Accept each one, or name the rule on the review list that it breaks
- [Halo Hunter](edge-halo-hunter/index.md): calculate the true color of edge pixels that were blended with a white background, and watch the halo disappear
- [Registration Table](pose-registration-table/index.md): line up three misaligned poses with a neutral drawing by matching their scale and ground point
- [Mask and Fill](mask-and-inpaint/index.md): predict what happens to a flat picture when you keep, delete, or fill the pixels under a mask
- [Reference Clip Frame Picker](reference-frame-picker/index.md): compare twelve frames of Slate and choose the best one to trace for each of four needs

## Chapter 6: Tracing Pictures into Vector Paths

- [Slate's Tracing Pipeline Poster](tracing-pipeline-poster/index.md): an interactive poster that opens the four stages of a tracer and asks which stage caused each of five faults
- [Hole or No Hole](winding-direction-lab/index.md): predict whether the inner loop of a path is a hole, given the direction of both loops and the fill rule
- [Points Versus Potato](path-simplification-lab/index.md): choose the largest simplification tolerance that keeps a smile, an eye, and a clapper stick within 2 units of the original
- [Which Tracing Method](tracing-method-picker/index.md): recommend VTracer, Potrace, upscaling, guided hand tracing, or agent-drawn shapes for each of six mascot situations

## Chapter 7: Rigging a Two-Dimensional Character

- [Slate Taken Apart](slate-rig-parts-poster/index.md): an interactive poster of Slate pulled apart into eight parts. Learn the job of each part, and then choose what it is attached to
- [Pivot and Hierarchy Workbench](rig-hierarchy-workbench/index.md): tilt Slate's body, turn the shoulder, and turn the wrist to bring the hand to three marks, and see which parts ride along
- [Morph or Muddle](path-point-matcher/index.md): read two mouth paths, predict whether one will morph cleanly into the other, and scrub the blend to see why
- [Rig File Inspector](rig-file-inspector/index.md): watch four broken rigs perform the welcome pose, and find the one line of data that causes each fault

## Chapter 8: Browser Animation with JavaScript

- [The Great Beaver Race](frame-independence-race/index.md): predict when two beavers finish at three frame rates, and see why one of them always arrives on time
- [Progress Bender](lerp-easing-calculator/index.md): clamp, ease, and lerp by hand to find the angle of an arm, and then watch the arm confirm your answer
- [Blend Mixer](motion-blend-mixer/index.md): set the weights of three motions so that their blend tilts Slate to a target angle
- [Build or Borrow Poster](animation-library-chooser/index.md): an interactive poster of six ways to animate a web page and their licenses. Recommend one for each of five projects

## Chapter 9: Eyes, Hands, and Body Language

- [Layer Referee](layer-priority-mixer/index.md): read four overlapping animation layers and name the one in charge of a part at five moments of a clip
- [Blink Timing Lab](blink-timing-lab/index.md): watch three blink schedules on identical faces, and judge which one looks alive and why
- [Gesture Cue Timeline](gesture-cue-timeline/index.md): plan two gestures for one sentence so that each stroke lands on its word and the gestures do not overlap
- [What Keeps Slate Alive](life-signs-poster/index.md): an interactive poster of six small movements. Reveal the typical amount of each one, and then match it to its job

## Chapter 10: The Sounds of Speech

- [Letters Versus Sounds](grapheme-phoneme-splitter/index.md): count the sounds in eight words, and then see which letters make each sound and which stay silent
- [Clap the Beat](syllable-stress-marker/index.md): count the syllables in six words, pick the stressed one, and watch the beat with the stressed syllable larger
- [Sort the Sounds](phoneme-visibility-sorter/index.md): sort twelve phonemes into five bins by the mouth movement that a viewer would see
- [Which Word Will Trip the Voice](pronunciation-trouble-spotter/index.md): an interactive poster of three script lines. Choose the words that a speech model is at risk of mispronouncing, and compare the caption with the spoken text

## For the Whole Book

- [Learning Graph Viewer](graph-viewer/index.md): search and explore the concepts in this book and how
  they depend on each other

<!-- The MicroSim catalog is built up as new sims are added. -->
