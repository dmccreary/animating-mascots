# Learning Graph Generator Session Log

- **Date:** 2026-12-23
- **Skill version:** 1.07
- **Input:** docs/course-description.md (commit a2c5a6d, quality score 98)

## Program versions

| Program | Version |
|---|---|
| csv-to-json.py | 1.05 |
| analyze-graph.py | no version number in the file |
| taxonomy-distribution.py | no version number in the file |
| validate-learning-graph.py | no version number in the file |
| add-taxonomy.py | not used; categories were assigned as the concepts were written |

## Steps

1. Skipped the course description assessment because the score was above 85.
2. Wrote 387 concepts with dependencies by name, then checked for missing names, duplicates, labels
   over 32 characters, and cycles. One label was shortened.
3. Merged phonetics and audio into one category, for 15 categories in total.
4. Reviewed the endpoint concepts after the first run (81) and connected those that support later
   ideas. The final graph has 46 endpoints.
5. Generated the CSV, JSON, reports, and index page, and added the pages to the navigation.

## Results

- 387 concepts, 706 dependencies, 12 foundational concepts
- No cycles, no orphaned concepts, one connected graph
- Longest learning path: 24 concepts
- Largest category: 8.8% of concepts
- Schema validation passed; zensical build --strict passed

## Not done

- The author has not yet reviewed the concept list. The skill normally pauses for this review before
  dependencies are written; the author asked to go straight to the learning graph.

## Update later the same day

- Added the steps in Yaniv Ben-Ami's guide "How Bounce and Bailey were made" that the first graph missed:
  Mascot Reference Clip, Reference Clip Prompt, Video Frame Extraction, Image Upscaling, Trazor Tool,
  Camera Lucida Tracing, Agent-Drawn Vector Shapes, Gesture Frame Tracing, and Mouth Frame Selection.
- Moved Image-to-Video Generation from Speech Generation to Character Art and Tracing.
- The graph now has 396 concepts and 733 dependencies. The longest path is 25 concepts. ConceptIDs above
  121 changed, because the new concepts were added next to related ones.
