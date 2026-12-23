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

## Chapter 11: Digital Audio Basics

- [Read the Skyline](waveform-reader/index.md): name the kind of sound behind five regions of a speech waveform, and then watch the mouth that made each one
- [The Staircase Lab](sampling-and-bit-depth-lab/index.md): decide whether the sample rate or the bit depth caused each of three defects, and then repair the wave
- [Peak or Loudness?](headroom-and-loudness-bench/index.md): judge whether five voice takes can reach −16 LUFS with gain alone, and then apply the gain and watch the ceiling
- [The Suitcase of Sound](speech-file-size-budget/index.md): calculate the size of four speech clips from their settings, and then pack clips into a page allowance
- [From Raw to Ready](audio-prep-pipeline/index.md): explain why each of six audio preparation steps comes where it does, from the raw file to the compressed clip

## Chapter 12: Generating Speech with AI

- [Where Did the Voice Go Wrong?](tts-pipeline-inspector/index.md): trace six speech faults back to the text-to-speech step that caused each one, and watch the fix work
- [Local or Hosted?](local-or-hosted-chooser/index.md): recommend a local or a hosted speech model for each of six projects, and give the reason that decides it
- [The Script Doctor](mascot-script-doctor/index.md): diagnose six mascot lines by naming the fault that would trip a listener, and compare each line with its repair
- [Will It Fit?](clip-length-planner/index.md): calculate how long four scripts will last when spoken, and decide how many words to cut from any that run over

## Chapter 13: Giving Each Mascot Its Own Voice

- [Cast the Voice](voice-description-builder/index.md): build a six-part voice description for Slate, a tortoise, or a hummingbird, and check that it fits the character and copies nobody
- [Would You Clone This?](reference-sample-inspector/index.md): judge six recordings as reference voice samples: accept each one, or reject it and name its fault
- [The Permission Desk](consent-checkpoint/index.md): decide go, ask first, or stop for eight planned uses of a voice, and defend each decision with a reason
- [From Description to Dialogue](voice-making-order/index.md): arrange the eight steps of making an original mascot voice so that every step has what it needs

## Chapter 14: Timing Speech and Gestures

- [You Are the Aligner](word-alignment-bench/index.md): place six word starts on the waveform of a real AI-voiced clip, and measure your mean error against the times that the model reports
- [Pick Your Stopwatch](timing-method-chooser/index.md): an interactive poster of four ways to find when each word is spoken. Recommend the best method for each of six clips
- [Spot the Broken Clip](clip-file-inspector/index.md): examine five clip timing files as tables and timelines, find the entry that would break playback, and name the fault
- [One Arm, Many Ideas](gesture-collision-lab/index.md): give gestures to the words of a short script, and let the collision rule decide which ones Slate has time to make

## Chapter 15: Lip Syncing

- [The Nine Faces of Slate](nine-shape-mouth-chart/index.md): an interactive poster of the nine-shape mouth chart. Explore the sounds that share each mouth, and then name all nine from the drawing alone
- [Say It in Shapes](word-to-mouth-stepper/index.md): use the phoneme-to-viseme table to choose a mouth shape for every sound in five words, and then watch Slate say each one
- [How Late Is Too Late?](lip-sync-listener-test/index.md): judge whether the mouth is early, in sync, or late in seven blind trials of a real voice clip, and then compare your own range with the advice in the chapter
- [The Mouth Mechanic](mouth-timeline-repair/index.md): play or step through six faulty mouth timelines, name the one lip-sync rule that each breaks, and watch the repaired version beside it

## Chapter 16: Building the Clip Player

- [Three Clocks, One Beaver](audio-clock-drift-lab/index.md): predict which of three clocks keeps a mouth with its sound, and then play four conditions and read the errors
- [Inside the Box](clip-player-anatomy/index.md): an interactive poster of the eight parts of a clip player. Open each part to read its job, and then match eight failures to the missing part
- [Did You Get My Message?](mascot-message-tracer/index.md): step through five logs of messages between a page and a mascot, find the first step that went wrong, and name the cause
- [The Lip-Sync Detective](lip-sync-fault-finder/index.md): choose tests for six broken clips, and use the pattern of the error to name the link in the lip-sync chain that broke

## Chapter 17: Reader Choice and Accessibility

- [May I Speak?](opt-in-decision-tester/index.md): apply the opt-in playback rule to eight situations, and decide whether motion and sound may start
- [Whose Cookie Is This?](cookie-scope-mapper/index.md): read the path and lifetime of five cookies, mark the pages that can read each one, and choose when it ends
- [Period One, Period Two](preferences-panel-stress-test/index.md): predict whether the next page is quiet after each of six classroom events, and watch what happens to the cookie
- [The Accessibility Inspector](mascot-accessibility-check/index.md): test eight features of a mascot player, pass or fail each one, and name the WCAG requirement that each failure breaks

## Chapter 18: Rendering Promotional Videos

- [Thirty Seconds, No Refunds](thirty-second-storyboard/index.md): compose a thirty-second promo from nine scene cards that must meet a word budget and five rules, and then play it
- [What the App Will Cover](promo-safe-area-poster/index.md): switch on a video app over a finished portrait frame, and move the face, title, caption, and address to where nothing can cover them
- [The Camera That Waits](render-clock-stepper/index.md): predict whether two renders of the same frame match for six lines of drawing code, and then render them to find out
- [Duck!](music-ducking-mixer/index.md): judge four mixes of voice and music from their level curves, and then set the ducking and the release for a mix that passes

## Chapter 19: Testing Quality and Measuring Learning

- [Pack Light](clip-budget-balancer/index.md): calculate the size of four clips from their length and bitrate, and decide whether each one fits a 50 KB budget
- [Spot the Unfair Test](experiment-design-critique/index.md): critique six study plans by naming the flaw that would make each result hard to trust, and then repair it
- [How Many Students?](sample-size-explorer/index.md): calculate how many learners a study needs for four effect sizes, and watch 100 simulated studies find or miss the effect
- [What Can This Evidence Tell You?](evidence-matcher/index.md): recommend the best way to answer each of seven questions about a talking mascot, and learn what each method cannot tell you

## Chapter 20: Automation, Rights, and the Capstone Project

- [May I Use It?](mascot-license-checker/index.md): judge whether a license allows each of eight planned uses, and name the condition that decides it
- [What Has to Be Made Again?](what-rebuilds-explorer/index.md): trace seven changes through a build, mark the outputs that must be made again, and then run the build and watch the keys change
- [The Whole Show, in Order](mascot-workflow-order/index.md): put twelve workflow steps into an order that gives each one what it needs, and sort them into once per mascot and once per clip
- [Ready for Opening Night?](capstone-readiness-review/index.md): assess a sample capstone against nine requirements, decide what must be fixed, and then open the curtain

## For the Whole Book

- [Learning Graph Viewer](graph-viewer/index.md): search and explore the concepts in this book and how
  they depend on each other

<!-- The MicroSim catalog is built up as new sims are added. -->
