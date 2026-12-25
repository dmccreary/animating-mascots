# Intelligent Textbook Feature Checklist

This checklist helps authors and product managers understand what features are available in the Zensical (or MkDocs Material) intelligent textbook ecosystem. For each feature, you'll see whether it's implemented in this book and how much effort it takes to add.

!!! note
    A level 2+ textbook is one that has rich interactivity but does not store any
    personal student data. A level 2+ textbook can be converted to a level 3
    textbook by sending event data to a learning record store (LRS) to create
    a hyper-personalized learning experience for each student. The five levels
    of intelligent textbooks are described in the [Intelligent Textbooks](https://dmccreary.github.io/intelligent-textbooks/) course.

An **intelligent textbook** goes beyond static text to include interactive simulations, personalized learning paths, auto-graded quizzes, and AI-generated content. This checklist tracks which of these capabilities are present in this textbook.

**Legend:**

- :white_check_mark: Feature is implemented
- :x: Feature is not yet implemented
- :construction: Feature is partially implemented

!!! info "How this was checked"
    Statuses come from scanning `mkdocs.yml` and `docs/` on December 23, 2026.
    They show that a feature is present, not that it has been tested in a browser.

## Effort Levels

| Level | Description | Human Time | With GenAI | With GenAI Skills |
|-------|-------------|------------|------------|-------------------|
| **Trivial** | Config change or copy template | Minutes | Seconds | Seconds |
| **Low** | Single file creation with standard content | Hours | Minutes | Seconds |
| **Medium** | Multiple files, some customization needed | Day | Hours | Minutes |
| **High** | Significant content generation or custom code | Days | Hours | Minutes |
| **Very High** | Complex integration, AI generation, or external tools | Week+ | Day | Hours |

---

## Basic Features

These features come by default with Zensical (or MkDocs Material) or require minimal configuration.

| Feature | Status | Effort | Notes |
|---------|--------|--------|-------|
| Navigation sidebar | :white_check_mark: | Trivial | Left-side menu showing all chapters and sections |
| Search functionality | :white_check_mark: | Trivial | Instant search across all pages as you type |
| Table of contents (per page) | :white_check_mark: | Trivial | Right-side outline of headings on current page |
| Site title and description | :white_check_mark: | Trivial | In `mkdocs.yml` |
| Site author metadata | :white_check_mark: | Trivial | In `mkdocs.yml` |
| GitHub repository link | :white_check_mark: | Trivial | `repo_url` configured |
| Custom logo | :white_check_mark: | Trivial | Custom logo in header |
| Custom favicon | :white_check_mark: | Trivial | Custom icon in browser tab |
| Color theme (primary/accent) | :white_check_mark: | Trivial | Custom color palette |
| Footer navigation (prev/next) | :white_check_mark: | Trivial | Previous/Next chapter links at bottom of each page |
| Navigation expand on hover | :white_check_mark: | Trivial | Sidebar sections expand when you hover over them |
| Back to top button | :white_check_mark: | Trivial | Floating button to scroll back to page top |
| Navigation path breadcrumbs | :white_check_mark: | Trivial | Shows path like "Home > Chapter 3 > Feedback" |
| Section index pages | :white_check_mark: | Trivial | Each folder can have its own landing page |
| License page | :white_check_mark: | Low | Standard CC license template |
| Contact page | :white_check_mark: | Low | Contact form or info |
| About page (detailed) | :white_check_mark: | Low | Motivation, how to use the book, author bio, citation and license |
| How We Built This Site | :x: | Medium | Describe tools and process |
| Copyright on every footer | :white_check_mark: | Trivial | Copyright notice in footer |

---

## Intermediate Features

These features require plugins, extensions, or moderate configuration.

### Content Enhancement

These features make your content more engaging and easier to read.

| Feature | Status | Effort | Notes |
|---------|--------|--------|-------|
| GLightBox (image zoom) | :white_check_mark: | Low | Click any image for lightbox popup; built into Zensical; MkDocs requires the `mkdocs-glightbox` library |
| KaTeX equation rendering | :white_check_mark: | Low | Inline `\(...\)` and display `$$...$$` |
| MathJax equation rendering | :x: | Low | Alternative math rendering with broader LaTeX support |
| Admonitions (callout boxes) | :white_check_mark: | Trivial | Colored boxes for notes, warnings, tips, and examples |
| Code blocks with copy button | :white_check_mark: | Trivial | One-click copy for all code examples |
| Syntax highlighting with line numbers | :white_check_mark: | Trivial | Code colored by language (Python, JavaScript, etc.) |
| Tabbed content blocks | :x: | Trivial | Switch between versions (e.g., Python vs. pseudocode) |
| Task list checkboxes | :x: | Trivial | Interactive checklists like [ ] and [x] |
| Mark/highlight text | :x: | Trivial | Use `==text==` syntax to highlight important phrases in yellow |
| Strikethrough text | :x: | Trivial | Use `~~text~~` syntax to cross out deprecated or incorrect info |
| Magic links (auto-linking) | :x: | Trivial | URLs and emails automatically become clickable |
| Snippets (file includes) | :construction: | Trivial | Enabled in `mkdocs.yml`; no page uses it yet |
| Emoji support | :white_check_mark: | Trivial | Use :emoji_name: shortcodes like :rocket: |
| Collapsible details blocks | :white_check_mark: | Trivial | Hide/show content with expandable sections |
| Mermaid diagrams | :white_check_mark: | Trivial | Enabled; used on one page |

### Site-Wide Resources

These are pages and files that support the entire textbook rather than individual chapters.

| Feature | Status | Effort | Notes |
|---------|--------|--------|-------|
| Glossary | :white_check_mark: | Medium | 396 terms with ISO 11179 compliant definitions |
| FAQ page | :white_check_mark: | Medium | 106 answers to common student questions |
| References page | :white_check_mark: | Medium | Curated bibliography with links — site-wide or per-chapter |
| Per-chapter references | :white_check_mark: | Medium | 20 chapter-level references.md files |
| Custom CSS styling | :white_check_mark: | Low | Override theme colors, fonts, and layouts |
| Custom JavaScript | :white_check_mark: | Low | Add interactivity beyond built-in features |
| Google Analytics | :x: | Trivial | Track page views and user behavior |
| Document status indicators | :white_check_mark: | Low | Colored dots in nav showing page lifecycle state (spec → prototype → ready) |

### Publishing Features

These features help your textbook look professional when shared on social media.

| Feature | Status | Effort | Notes |
|---------|--------|--------|-------|
| Social media preview cards | :white_check_mark: | Medium | Tags added by `overrides/main.html` from each page's `image:` frontmatter; not tested with a link-preview service |
| Edit page button | :white_check_mark: | Trivial | "Edit this page" link to GitHub for community contributions |

---

## Advanced Features

These features require significant effort, custom code, or AI assistance.

### Interactive Learning

MicroSims are small, browser-based simulations that let students experiment with concepts.

| Feature | Status | Effort | Notes |
|---------|--------|--------|-------|
| MicroSims (interactive simulations) | :white_check_mark: | High | 94 in `docs/sims/`, all marked `built`; none `approved` by the author yet |
| MicroSim index catalog | :white_check_mark: | Medium | Visual gallery with cards showing all available simulations |
| Per-chapter quizzes | :white_check_mark: | High | 20 quiz files with questions aligned to learning objectives |

### Learning Graph System

A learning graph maps every concept in the course and shows which concepts depend on others.

| Feature | Status | Effort | Notes |
|---------|--------|--------|-------|
| Course description | :white_check_mark: | Medium | Goals and outcomes using Bloom's Taxonomy levels |
| Concept list | :white_check_mark: | High | 396 concepts |
| Learning graph CSV | :white_check_mark: | High | Spreadsheet defining which concepts depend on others |
| Learning graph JSON | :white_check_mark: | Low | Machine-readable format for the graph viewer |
| Learning graph viewer (vis-network) | :white_check_mark: | Medium | Interactive diagram where you can click and explore concepts |
| Concept taxonomy classification | :white_check_mark: | Medium | Grouping concepts into categories |
| Quality metrics report | :white_check_mark: | Low | Statistics about graph completeness and structure |
| Book metrics | :x: | Medium | Word counts, reading time, and chapter statistics |
| Chapter metrics | :x: | Medium | Detailed stats for each chapter individually |
| Glossary quality report | :white_check_mark: | Low | Check definitions follow standards |
| FAQ quality report | :white_check_mark: | Low | Check FAQ completeness |
| FAQ coverage gaps | :white_check_mark: | Low | Find concepts not addressed in FAQ |
| Quiz generation report | :white_check_mark: | Low | Quality report for generated quizzes |
| Reading level analysis | :x: | Low | Flesch-Kincaid grade level consistency report for all chapters |

### Content Generation

These features involve creating the actual educational content.

| Feature | Status | Effort | Notes |
|---------|--------|--------|-------|
| Chapter content | :white_check_mark: | Very High | 20 chapters with full text, examples, and exercises |
| Pedagogical Agent (Mascot) | :white_check_mark: | High | Seven poses in admonitions created using text-to-image generator |
| Sample prompts collection | :construction: | Medium | Mascot and cover image prompts are saved; no book-wide collection |

---

### Features Specific to This Book

| Feature | Status | Effort | Notes |
|---------|--------|--------|-------|
| Instructor's guide | :white_check_mark: | Medium | `learning-graph/instructors-guide.md`, in the navigation |
| Custom 404 page | :white_check_mark: | Low | `overrides/404.html`, starring Slate |
| Chapter bibliography | :white_check_mark: | Medium | `bibliography.md`, in addition to per-chapter references |
| Quiz questions | :white_check_mark: | High | 200 questions across 20 chapter quizzes |
| Mascot gallery and render test | :white_check_mark: | Low | `img/mascot/index.md` and `learning-graph/mascot-test.md` |

---

## Feature Dependencies

Some features require others to be implemented first.

```
Course Description
    └── Concept List
        └── Learning Graph (CSV)
            ├── Learning Graph (JSON)
            │   └── Graph Viewer
            ├── Glossary
            │   └── Glossary Quality Report
            ├── FAQ
            │   ├── FAQ Quality Report
            │   └── FAQ Coverage Gaps
            └── Chapter Content
                ├── Per-Chapter Quizzes
                ├── Per-Chapter References
                ├── Book/Chapter Metrics
                └── Reading Level Analysis
```

---

## Cost Considerations

Most intelligent textbook features use free, open-source software.

| Feature Category | License Cost | Notes |
|------------------|--------------|-------|
| Zensical (or MkDocs Material) | Free (MIT) | Static site generator and theme |
| vis-network.js | Free (MIT) | JavaScript library for interactive graph diagrams |
| p5.js | Free (LGPL) | JavaScript library for creative coding and simulations |
| KaTeX | Free (MIT) | Fast math equation rendering in the browser |
| AI image generation | **$20+/month** | Required for creating infographics with DALL-E or ImageFX |
| Claude/ChatGPT for content | Varies | Used to draft chapters, quizzes, and glossary entries |

---

## What to Add Next

| Feature | Why | How |
|---------|-----|-----|
| Book and chapter metrics | Cheapest gap; reports word, diagram and MicroSim totals | `bk-generate-book-metrics` |
| Reading level analysis | Checks that the chapters read at a consistent grade level | book-installer feature 38 |
| Google Analytics | Shows which pages readers use | book-installer feature 25 |
| How We Built This Site | Helps others reuse the process | Write one page |
| MicroSim approval | All 94 sims still await author testing | Test each sim, then set `status: approved` |

---

*Generated by book-installer feature-checklist-generator*

*Last updated: December 2026*
