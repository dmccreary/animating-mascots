---
title: Glossary Quality Report
description: Measured quality checks for the Animating Mascots glossary
---

# Glossary Quality Report

Checks run on the [glossary](../glossary.md) on 2026-12-23.

| Measure | Result | Target |
|---------|--------|--------|
| Concepts defined | 396 of 396 | All |
| Duplicate or extra terms | 0 | 0 |
| Alphabetical order (ignoring case) | 100% | 100% |
| Average definition length | 23.0 words | 20-50 words |
| Definitions outside 20-50 words | 0 | 0 |
| Entries with an example | 70.2% | 60-80% |
| Cross-references | 715, none broken | No broken links |
| Circular chains between definitions | 0 | 0 |
| Flesch-Kincaid grade level (estimated) | 12.1 | College and professional readers |

## Notes

- One definition, *RequestAnimationFrame*, names itself. It quotes the function
  `requestAnimationFrame`, so it is not circular.
- The circularity check matches exact term labels only. It does not catch
  plurals or other word forms.
- The reading level suits the target audience of developers, authors, and
  instructional designers.
- Precision, distinctiveness, and freedom from business rules need a human
  reader. They were not scored.
