# Reviewed inputs

The build reads these files offline. Keep the IDs stable when changing wording or correcting references. A changed archive fails the build until the new sources, page mappings and subject boundaries have been reviewed.

| Input | How it is used |
|---|---|
| archive.json | Pinned file identities, checksums and page counts from `python3 scripts/inventory.py`. Compare its output before accepting any changes. |
| topics.txt | Chapter headers follow the pinned Subject C headings. A topic row has pipe-separated key, title, optional comma-separated aliases and optional drugs. An equals sign separates each drug name from its search aliases. |
| objectives.tsv | One row per original bullet in source order, including the three practical rows. Tab-separated objective key, space-separated topics, original theory prompt, original viva prompt and narrower viva topics. |
| history.txt | Each key followed by the source exam IDs that assess that objective. Omit a row for syllabus-only objectives. |
| links.txt | Explicit topic IDs by record for master, station sheets and textbook. For other records keep topic lists inline. |
| ospe.json, revision.json, tripathi.json | Manual transcription or adaptation. Consult the three matching page audits under docs. Scan numbers use sorted filenames within each source folder. |
| practice.json | Additional original text stations and cases. A master reference identifies the educational basis, never a claim that the scenario occurred in a paper. |
| viva.tsv | Additional oral questions. Each tab-separated row gives topic key, parent ID and prompt. The parent supplies references. |

The importer keeps the historical ownership and source labels in occurrences. Paper-specific wording and marks live on entries even when a mock reuses a canonical prompt. Consult `scripts/master.py` for the reviewed equivalences. A master reference uses an exam ID, objective key, forecast label, mock record or last-day key. A PDF reference uses a source ID and one-based page. A cited original exam page belongs to the file named by `citedFile`, not the Markdown document.

The `source-checked` state denotes review of the source basis only. `clinical-review` flags scenarios for clinical review. Neither confers approval for patient care. The interface should keep review metadata internal.
