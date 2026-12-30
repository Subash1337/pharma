# Content and validation

## Record model

Keep one canonical prompt and link to it wherever it belongs. Store distinct exam occurrences separately so deduplication never changes past-paper frequency. Prefer stable, human-readable IDs independent of position, sorting and display titles.

| Record | Fields and rules |
| --- | --- |
| Source | ID, kind, local path or public URL, title, edition or publication date when known, access date for web material |
| Syllabus | System, chapter, objective, topic, drug and alias IDs. Each topic belongs to a chapter. Allow additional links for cross-cutting concepts. |
| Question | ID, kind (theory, OSPE, viva, case, recall), origin, prompt, primary chapter, topic IDs, related IDs, references and review state |
| Reference | Source ID, PDF page and printed page when known, section or case number, or Markdown record ID. Distinguish a cited original paper from the file actually consulted. |
| Occurrence | Source question ID, canonical prompt ID, board or internal type, BS year or batch and block, question label as text, numeric marks, split marks and one owning chapter |
| Station | One stem with ordered tasks, supplied task marks, exhibit reference and whether the exhibit is required. Never infer a score from the number of tasks. |
| Case | One original or paraphrased clinical stem, ordered questions, topic links, references and any verified source exercise ID |
| Collection | Ordered question IDs and metadata for practice sets, forecasts, mock papers and revision lists |

Use null for unknown marks. Keep decimal precision. Reserve optional answer, rubric and asset references as null or absent. No fake answer text, thumbnails, stock images or visible placeholder labels. Keep source metadata available for audit without printing the research log in the interface.

## One case collection

Read across all supplied references, senior notes, relevant past questions and reputable online clinical or educational sources. Include the full range of relevant textbook exercises. Search the web for gaps and contemporary clinical context. Prefer official guidelines, regulators, university teaching material and peer-reviewed publications. Record the exact page actually read, publisher, URL, date accessed and what it supports. Search snippets alone are insufficient.

Group by the clinical problem and learning objective. Merge equivalent scenarios, retain all citations and keep different decisions as distinct prompts. Link a single case to all relevant topics. Write concise vignettes in original wording. Use the neutral label **Cases** throughout the interface. Keep edition and exercise numbers in the source records. No author-specific case sections or separate web bank.

Distinguish historical, adapted and original practice material internally. Never present an invented composite as a real patient, published exercise or exam question. Use fictional, non-identifying patients. Avoid treatment recommendations, solutions or answer clues. Flag conflicting or outdated material for review. If access fails, retain verified local work and log the specific missing lookup. Do not invent citations.

## Practical and viva coverage

Use actual station records first. For example, PDF page 2 of `sources/ospe/Pharma .OSPE.pdf` contains the atenolol station with four half-mark tasks. Link it to the relevant adrenergic topic. A simple station text reference is enough for Phase 1. Leave the exhibit for the media update.

Prioritize common examiner prompts about drug class, mechanism, uses, adverse effects, contraindications, comparison and clinical reasoning. Where supported, link follow-ups to a parent question. Use observed recurrence only for documented occurrences. Keep supplemental questions distinguishable from previous exams.

## History checks

Use [board-marks.csv](board-marks.csv) as a test fixture, independent of the app importer. Derive the UI graph from occurrences. Board papers are 2074, 2075, 2076, 2078, 2079, 2080, 2081 and 2082 BS. The source lacks 2077. Each paper totals 20 and the eight total 160. Preserve paper labels in metadata. Do not interpret 2076/8 as two papers.

Sum marks once by owning chapter and paper. Never add internal, mock, forecast, web, practice or secondary topic links. Count distinct board papers for frequency. For priority, award two points per distinct board paper, one more per distinct 2080–2082 paper and one per distinct internal batch. First starts at 10, Next at 6 and Reserve covers 0–5. Keep source rankings. Antiseizure drugs has no board marks but has internal history and remains Reserve. Use Syllabus only for objectives without exam records.

Regression examples from the master reference

- Q014 belongs to 2082 Q9, Antibacterials and selection, 5 marks split 2 + 1.5 + 1.5.
- Q110 belongs to 2079 Q10, Cholinergic and adrenergic drugs, 5 marks split 4 + 1. Its atropine and poisoning links must not double the total.
- Q017 belongs to 2082 Q11b and carries 2.5 marks. Keep the letter suffix.
- A duplicated scan yields one station. The same prompt in two different board years yields two occurrences.
