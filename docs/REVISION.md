# Quick Revision review

The [curated records](../curated/revision.json) are the manual import layer for the three scans of *Easy Guide to Practicals for Basic Science*. All 61 PDF pages were screened. Poppler's `pdftotext` produced only page separators. The review used rendered contact sheets, enlarged pharmacology pages and a comparison of the JPEGs extracted with `pdfimages -j`. No OCR or image files are needed to rebuild the data.

| Source | Included PDF pages, one-based | Printed content | Excluded PDF pages |
| --- | --- | --- | --- |
| revision1 | 5–11 | 116–118 and 126–132 | 1–4 pathology, 12–17 microbiology |
| revision2 | 5–11 | Same as revision1 | 1–4 pathology, 12–17 microbiology |
| revision3 | 1–13 | 116–119, cropped carbamazepine section, 126–132 and 134 | 14–27 microbiology |

The first two files differ in their PDF containers. All 17 pairs of embedded JPEGs match byte for byte in page order. The third file has separately framed scans. Visual comparison confirmed the overlap below. Each shared question has a single record with references to every corresponding scan.

| Content | revision1 and revision2 | revision3 |
| --- | --- | --- |
| Therapeutic drug monitoring and initial assessment, paracetamol, start of organophosphate section | 5, a two-page spread | 1–2 |
| End of organophosphate section and phenytoin | 6 | 3 |
| Tricyclic antidepressants, opioids, carbamazepine | Absent | 4–5 |
| Graphs 5(a) and (b) | 7–8 | 6–7 |
| Graphs 5(c) through (h), including questions continued on following pages | 9–10, two spreads | 8–11 |
| Graph 5(i) | 11 | 12, cropped at end of notes |
| Communication heading and first subheading | 11 | Absent |
| Sample spotting questions 1–8 | Absent | 13 |

The number on revision3 page 5 is cropped, so only its PDF page is recorded. Graph 5(i) matches printed page 132 in the two longer crops. No content was reconstructed for missing printed pages. The communication fragment supports only a simple exercise in explaining high blood pressure.

## Decisions and review flags

- **20 practical stations.** Nine graph stations need exhibits and stay outside playable sessions. Independent oral prompts are available without the graph. The eight sample spots name their medicines in the source. A text label suffices for the supplied tasks. Insulin addresses drug sources and omeprazole addresses drug classification. Three further adaptations cover communication, monitoring and initial assessment. No marks are printed for these activities.
- **Eight viva prompts.** These include independent questions on dose–response plots, potency, half-life and elimination. The naming and interpretation tasks that require a particular curve remain with that station.
- **Six fictional cases.** The six toxicity sections supply the clinical topics. The vignettes and ordered questions are adaptations for reasoning practice. The exposure scenario focuses on continued contamination and assessment, distinct from identifying atropine or naming an antidote. Neither the cases nor the spots establish examination history.
- **Interpretation cautions.** The graph 5(h) key appears to reverse the panels on linear axes. The rising phase in 5(g) makes the administration route uncertain. The drawing in 5(e) alone cannot establish a unique molecular mechanism. Graph 5(c) needs clearer maxima before use. Check these against a reviewed figure before making any exhibit playable.
- **Clinical review required before future solutions.** Printed pages 117–119 contain timing, decontamination and drug notation that require independent verification, especially in the tricyclic section. The griseofulvin spot and the examples accompanying graph 5(i) also warrant review against current practice. No dosing instructions, answer keys or suggested treatment regimens were imported.
