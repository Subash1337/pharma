# Development plan

A student opens a theory chapter, picks a drug or concept, reviews past questions and works through the practical and oral questions that belong with it. They can move to a linked case or return to the same topic without losing their place. Only Practice simulates an exam.

## V1 · Working study application with question banks

| Order | Deliverable | Completion check |
| --- | --- | --- |
| 1. Source preparation | [Syllabus and linked question inventory](docs/PHASE-1.md) | All 18 files accounted for, all 14 chapters mapped, coverage audited and marks reconciled before UI development |
| 2. Foundation | Responsive shell, local data loader, accessible navigation and search | Direct links, browser history, keyboard navigation and phone layout work on a project subpath |
| 3. Theory | All topics, syllabus sidebar, board charts and topic reader | Every bar opens the correct records. Subject filters preserve chapter context. |
| 4. Integrated study | Practical, common viva, case and revision lists inside each topic | Every relevant prompt is reachable, cross-links work and all Study views remain untimed |
| 5. Practice | Separate OSPE simulation, viva, case and written paper sessions | Timed progression, drafts, attempt summaries and links back to Study work without grading |
| 6. Release checks | Revision collections, local progress, offline access to downloaded text and production build | Content checks, phone and desktop journeys, reduced motion, refresh, offline and clean build pass |

Phase 1 prepares the question data. Phases 2–6 present those records. Use the same IDs throughout. Do not postpone the question inventory until the interface is built.

### Implementation defaults for later phases

Use React, TypeScript, Vite, CSS variables, small outline icons and HTML/CSS or SVG charts. Static JSON, local search and IndexedDB suffice. No account, paid service or live generation dependency. Keep study progress, saved items and drafts on the device with versioned export/import. Cache only requested content. Keep private notes out of the repository.

Target GitHub Pages at `/pharma/` with hash routes, relative assets and a build containing only the app and curated data. Example routes are `#/study`, `#/study/neuro/autonomic/atropine`, `#/practice/ospe` and `#/revision`. Avoid hard-coded hostnames. Document install, test, development and build commands when introduced. Test a fresh production build under the project path. Deployment is separate.

### V1 walkthrough

1. Open All topics. Inspect Antibacterials in 2082 and reach Q014 with the split 2 + 1.5 + 1.5.
2. Open Cholinergic and adrenergic drugs, then Atropine. Find Q110, relevant practical and viva questions, related cases and recall prompts. Change subtopic and confirm every list follows.
3. Save a question, navigate away and return. Confirm the selected topic, scroll and saved state survive.
4. Start a timed OSPE only from Practice. Move through stations, review missed prompts and return to the right chapter. No invented scores.
5. Open Revision and retrieve saved or difficult prompts. No timer starts anywhere in Study or Revision.

## Next update · Answers and images

Only after V1, populate the entire application with reviewed, marks-aware written answers, short viva responses and follow-ups, station marking guides, case reasoning, revision explanations and source references. Add verified exhibit photographs and teaching diagrams with rights, alt text and accurate labels. Review clinical accuracy and source conflicts before release. Keep existing IDs, links, drafts and progress stable.
