# Phase 1 work order

**Deliver the complete question inventory first.** No frontend work in this phase. Start in the repository root and read [the content specification](CONTENT.md) before choosing IDs.

## 1. Register all inputs

| Input | Files | Work |
| --- | ---: | --- |
| [IBMS master](../sources/IBMS_Master_Import.md) | 1 | Import subject C only, including syllabus, practical objectives, board and internal records, forecasts, mocks and last-day prompts |
| [OSPE](../sources/ospe/) | 4 | Inspect originals, transcribe station tasks, marks, equipment, prescribing and counselling prompts |
| [Quick revision](../sources/quick-revision/) | 3 | Separate pharmacology pages from other subjects, extract practical and viva material |
| [Textbook volumes](../sources/tripathi-8e/) | 10 | Index relevant chapters and problem-directed studies in numerical order, retaining case numbers and page references |

Record path, checksum, page count where applicable, extraction method, reviewed ranges and duplicate relationships. The two first-year OSPE files matched byte-for-byte at handoff. Recheck hashes. Compare alternate scans visually before merging. Keep every source reference.

Use heading boundaries from subject C through the end of its last-day section. Do not import the other five subjects or their paper formats. Preserve individual syllabus bullets even when a heading spans multiple chapter groups. Account for practical objectives including P-drug selection, monitoring, prescription writing, counselling and follow-up.

## 2. Build and inspect the corpus

1. Extract embedded text first. For scans, render temporary pages locally and OCR when useful. Inspect handwritten prompts, mixed subjects, drug names, decimal marks and unclear OCR against the source page. Never silently guess. Discard scratch renders after review.
2. Build the complete chapter and subtopic index, then assign each syllabus objective and each historical question. Keep questions with zero recent recurrence in scope.
3. Extract actual OSPE tasks and common viva prompts. Keep grouped station tasks together. Associate every topic with relevant practical questions and examiner follow-ups wherever applicable. Add original practice prompts to address real gaps. Avoid repetitive template questions and irrelevant stations.
4. Research and combine cases using [the case rules](CONTENT.md). Build revision lists from existing question IDs and source-backed recall tasks. Skip answers, worked examples, solution sections, forecast answer outlines and explanations.
5. Compare duplicates by drug, learning objective, scenario and task. Preserve distinct historical occurrences. Record references for future exhibits without producing images. Keep image-dependent stations out of playable sessions until the exhibit is available.
6. Audit coverage per objective and chapter. Separate genuine omissions from topics with no sensible station or case. Document exclusions and uncertain material in the report, outside the app.

## 3. Required repository outputs

| Path | Required result |
| --- | --- |
| `scripts/` | Reproducible import and validation commands with documented dependencies, manual corrections preserved separately from generated files |
| `data/sources.json` | Original file manifest and external reference register |
| `data/syllabus.json` | Three systems, 14 chapter groups, syllabus objectives, subtopics, drugs and aliases |
| `data/questions.json` | Linked theory, OSPE, viva, case and recall prompts |
| `data/papers.json` | Historical occurrences, source IDs, question numbers, marks, forecast and mock membership |
| `docs/COVERAGE.md` | Per-chapter and objective audit, sources checked, gaps, exclusions and exact validation results |
| `tests/` | Automated checks for references, duplicates, coverage, paper totals and exclusions |

Keep curated additions and reviewed source transcriptions reproducible without web access on every build. Re-running the importer must preserve stable IDs and manual work. Document a single command to regenerate and a single command to validate from a fresh checkout.

## 4. Acceptance gate

- [x] All 18 files inventoried, alternate scans reconciled and every in-scope page accounted for.
- [x] Six General, three MSK and five Neuro chapter groups. All syllabus objectives mapped, including topics with no board history.
- [x] 37 board rows across eight papers and 22 internal rows across seven assessments. Eight forecasts and six 20-mark mock sets kept separate.
- [x] Board values match [the independent baseline](board-marks.csv) for every chapter and year. Zero marks in a supplied paper and a missing paper remain distinct.
- [x] Every chapter has theory, relevant practical prompts, common viva and revision links. Relevant cases are mapped. Each objective has coverage or an explicit reviewed exception.
- [ ] All references resolve, case sources are traceable and no fabricated history, answer content or media assets were added.
- [x] Run import twice and verify stable output. Run checks, record counts and any failures in the coverage report, then update [status](STATUS.md). A blocked item stays open.

The local records pass the reference checks. The external case research required in section 2 is still blocked. See the [coverage report](COVERAGE.md) for the pending lookups.
