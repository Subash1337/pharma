# Phase 1 handoff

**Local extraction and checks complete. External case research remains open.** Continue on the `phase-1` branch. The [coverage report](COVERAGE.md) records the seven denied lookups, scope decisions and objective tables. No frontend or deployment has been started.

## Resume here

1. Enable HTTPS access to `www.nice.org.uk`, `www.cdc.gov` and `www.who.int` in the running cloud environment. The proxy denied CONNECT to all three. The requested domains were saved in a draft. Verify access before research.
2. Read the full relevant pages, review contemporary applicability and reconcile the cited decisions with local cases. Extend the source register, importer and reference tests for the web records. Keep URL, title, publisher, publication date when known, actual access date and supporting section. Preserve local IDs and offline regeneration. Do not treat the blocked links as citations.
3. Rebuild twice and rerun the checks below. Update [coverage](COVERAGE.md) and the [gate](PHASE-1.md). Close Phase 1 only after the research is verified. Then begin the responsive React/TypeScript shell using [the catalog](CATALOG.md) and [interface contract](INTERFACE.md). Keep assets relative to the project subpath and store progress by ID.

## Outputs

- [sources](../data/sources.json), [syllabus](../data/syllabus.json), [questions](../data/questions.json) and [papers](../data/papers.json) contain the local register and 394 canonical prompts across 14 chapters, 41 objectives and 73 topics.
- [Reviewed inputs](../curated/README.md) and [scripts](../scripts/) preserve manual work separately from generated data. The [OSPE](OSPE.md), [revision](REVISION.md) and [textbook](TRIPATHI.md) logs describe limitations. All original files and the board fixture are unchanged.
- [Catalog](../lib/catalog.mjs) provides topic filtering, board drilldown, search and playable station selection. Of 77 stations, 56 are playable and 21 await exhibits. Keep the latter in Study only. Answer and media population remain deferred.

## Last verification

From the repository root, `python3 scripts/build.py` ran twice. SHA-256 matched for the four JSON files and coverage report. `python3 scripts/validate.py` passed 12 inventory tests and six Node catalog tests, with no failures or skips. The textbook audit verified 56 exercise references, with six documented exclusions. All 112 board cells matched and the eight papers totalled 160 marks. No clinical guidance or online sources were validated by these checks.
