# Pharma

A chapter-first study app for TU MBBS first-year IBMS I pharmacology. Start with a theory topic and study the relevant practical questions, common viva prompts, cases and revision material in context. Timed OSPE belongs in Practice.

**Phase 1** has a reproducible local inventory and a tested [catalog for Phase 2](docs/CATALOG.md). [Coverage](docs/COVERAGE.md) records the outstanding external research. The frontend is pending.

## Rebuild and validate

Run these commands in the repository root with Python 3.10+, Poppler (`pdfinfo` and `pdftotext`) and Node.js 22+. On Debian the Poppler package is `poppler-utils`. No package install, OCR engine, database, web access or credentials are needed to regenerate the reviewed local data.

```sh
python3 scripts/build.py
python3 scripts/validate.py
```

The build verifies the pinned archive and rewrites [data](data/) and the generated inventory section of [COVERAGE.md](docs/COVERAGE.md). The validator reads the checked-in outputs without changing them. Edit the [reviewed inputs](curated/) or importer to correct records. Keep originals untouched.

## Project guide

| Start here | Purpose |
| --- | --- |
| [Agent instructions](AGENTS.md) | What to do when taking over this repository |
| [Development plan](PLAN.md) | Build order, release boundaries and completion criteria |
| [Phase 1 work order](docs/PHASE-1.md) | Sources, extraction workflow and required outputs |
| [Content specification](docs/CONTENT.md) | Records, linking, case research and validation |
| [Board marks baseline](docs/board-marks.csv) | Expected chapter totals for the eight supplied papers |
| [Interface specification](docs/INTERFACE.md) | Screens, navigation, interaction and visual standards |
| [Progress](docs/STATUS.md) | Current checkpoint and next action |

The [IBMS master reference](sources/IBMS_Master_Import.md#subject-c) supplies the syllabus and historical records. The [source archive](sources/) also contains revision material, practical stations and textbook volumes. Source files stay separate from the published app.
