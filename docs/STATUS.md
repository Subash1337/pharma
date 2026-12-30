# Phase 1 checkpoint

Work in progress on branch `phase-1`. Originals are unchanged. From the repository root run
`python3 scripts/inventory.py | diff - curated/archive.json` with Python 3 and Poppler.
18 inputs registered, 17 PDFs, 1,228 pages. The two first-year OSPE scans have matching SHA-256.

Next steps are independent visual reviews in docs/OSPE.md, REVISION.md and TRIPATHI.md with
corresponding curated JSON transcriptions, subject C import, web cases, topic linkage,
independent validation and coverage report. Use docs/PHASE-1.md as the acceptance checklist.
UI development waits for that gate. Answers and media remain out of scope.

Checkpoint 2. Draft topic vocabulary in curated/topics.txt. The 41 rows of
curated/objectives.tsv follow the three theory sections and practical list in source order.
Each has a stable key, topic links and original written and oral prompts. PDF transcriptions
are in progress. NICE, WHO and CDC access currently denied by the environment proxy.

Checkpoint 3. Use `python3 scripts/build.py` to regenerate data and `python3 scripts/tripathi.py`
to check the textbook citations. All three PDF audits are in docs. First integration has
330 canonical prompts. Still to do: tighten objective-specific history, supplement practical
gaps, validate against board-marks.csv, run the catalog checks and write COVERAGE.md.

Checkpoint 4. Explicit history assignments in curated/history.txt and supplemental questions
in curated/practice.json and viva.tsv. All 73 topics now have theory, practical and viva links.
The headless Phase 2 catalog is documented in CATALOG.md. Six checks passed with
`node --test tests/catalog.test.mjs`. Next: independent data checks and coverage report.

Checkpoint 5. The 12 independent inventory tests pass with `python3 -m unittest discover -s tests`.
All 112 chapter-year cells match. All 73 topics have an exhibit-free station. Next: run the
complete validation against two builds and record the report. External research still blocked.
