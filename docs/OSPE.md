# OSPE page audit

All page references use one-based PDF pages. The four inputs contain 86 pages including repeated material. The two distinct station files and one copy of the first-year notes have no extractable question text. I rendered the pages locally with Poppler, read the handwriting and labels visually, compared both versions of each station, and checked the SHA-256 hashes of the first-year notes. The reviewed transcription in [curated/ospe.json](../curated/ospe.json) is an offline import input. No renders are needed to regenerate the data.

## Station sheets

`ospe1` (Pharma .OSPE.pdf) and `ospe2` (Pharma .OSPE_(2).pdf) each cover pages 1–23. The latter adds annotations and worked material to the same stations in the same order. Each row below has one canonical ID with both source references. Related first-year notes are secondary references. In the marks column, a dash means no task mark was supplied. Minutes in the margins describe timing only.

| Pages in both files | ID after `ospe-` | Task marks in order | Exhibit required |
| --- | --- | --- | --- |
| 1 | Cover | | |
| 2 | atenolol | 0.5 / 0.5 / 0.5 / 0.5* | Yes |
| 3 | co-amoxiclav | 2 | Yes |
| 4 | nasal-spray | 1.5 / 0.5 | Yes |
| 5 | rational-prescribing | — | No |
| 6 | adrenaline | 1 / 1 | Yes |
| 7 | shared-itch | 1 / 2 / 2 | No |
| 8 | Second set divider | | |
| 9 | aspirin | 0.5 / 0.5 / 0.5 / 0.5 | Yes |
| 10 | co-trimoxazole | 0.5 / — | Yes |
| 11–12 | cholinesterase | 0.5 / 1.5 | No |
| 13 | p-drug | 1 / 1 | No |
| 14 | cannula | 0.5 / 1 / 0.5 | Yes |
| 15 | valproate-monitoring | 1 / 2 / 1 / — | Yes |
| 16 | Third set divider and additional notes | | |
| 17 | epilepsy-choice | 0.5 / 1 / 0.5 | Yes |
| 18 | lignocaine-adrenaline | 1.5 / 0.5 | Yes |
| 19 | latanoprost | 1.5 / 0.5 | Yes |
| 20 | prescription-format | 2 | No |
| 21 | syringe | 0.5 / 1 / 0.5 | Yes |
| 22 | osteoarthritis | 1 / 1 / 2 / 1 | No |
| 23 | Blank or worked notes | | |

* The [content specification](CONTENT.md#practical-and-viva-coverage) explicitly gives four half-mark tasks for atenolol. The fourth score is absent at the lower edge in both PDFs. The specification supplies that single value. Task one is read as the therapeutic group, consistent with the annotation and task four.

These 18 stations contain 45 tasks. Three task scores remain null. Combined instructions on page 3 share a single mark allocation. The marked alternatives on page 17 belong to one station. Page 11 ends mid-sentence after a mention of auscultation. No missing clinical finding has been supplied. The 45-second annotation on page 11 is recorded for part A only. The duration of part B and of the combined station is unspecified. Labels on pages 7, 15 and 22 indicate five minutes. The other visible minute labels indicate two minutes. Page 10 lacks a time label.

All 12 pack and equipment exhibits remain text references only and are excluded from playable sessions. Hide the exhibit descriptions during identification tasks. The four stations with clinical scenarios have a `clinical` flag. Their Cases links should reuse the existing IDs, retaining the exhibit restriction on the valproate station.

## First-year material

`ospe3` and `ospe4` are byte-identical 20-page copies. I reviewed pages 1–20 once and retained both references. These notes mostly contain worked material. Only question themes, clearly supplied tasks and source locations were used. Supplemental prompts have original wording and no allocated marks.

| Pages | Reviewed material and decision |
| --- | --- |
| 1–2 | Scabies and osteoarthritis. Linked to the corresponding stations and used for follow-up practice. |
| 3–4 | Carbamazepine choice, recurrent seizures, adverse effects, dose assessment, monitoring and controlled release. The initial history is incomplete. Used for original questions about changing levels and monitoring. |
| 5 | Rational prescribing repeated twice, adherence and treatment inventory. Retained one prescribing sequence and a separate adherence exercise. |
| 6–7 | Scabies and osteoarthritis revisited, followed by gout and rheumatoid arthritis. Included counselling, referral and treatment goals. |
| 8–9 | Extended, delayed and other modified-release products. Included administration, trade-offs and overdose timing. |
| 10–11 | Ear, nasal and eye drops including use in children. Kept nasal drops distinct from the spray on station page 4. |
| 12 | Drug levels and enzyme activity. Preserved the above-range versus below-range question as an adaptation within drug-level practice. |
| 13–14 | Fixed combinations and routes. Linked the antibiotic and local anaesthetic combinations to existing stations. Used the other examples for Parkinson disease, malaria and antibacterial practice. |
| 15–17 | Paracetamol, emergency drugs and routes. Used for antidote cases, autonomic and analgesia practice, poisoning and emergency follow-ups. |
| 18–19 | Same CNS drug-class list twice with differing annotations. Grouped viva by comparison or clinical decision, retaining both pages. |
| 20 | Exam outline with alternative formats, including a depression scenario. Used for practice themes. A generic picture slot, an unspecified case alternative and section totals cannot establish individual station tasks, scores or exam occurrences. |

## Review cautions

- The adrenaline prompt does not establish a unique dilution or clinical context. The adapted task asks the learner to state the context. Review against current clinical guidance before developing any rubric.
- The annotations on the spray station include instructions for a different dosage form. They were excluded. No techniques were carried over between products.
- The handwritten drug-level table, emergency doses, treatment lists, combination claims and class labels have uncertain units or clinical currency. They are unsuitable as clinical guidance. The supplied measurements of 1,200 U/L and 200 micrograms/mL are scenario data only.
- The original practice items supplement missing tasks. In particular, the reversal exercise draws on master Q395 and the simulated prescription applies the scabies notes. They add no exam occurrences. The 21 original stations are playable without exhibits and cover all 14 chapters. There are also 26 original viva prompts and two original cases in this input.
