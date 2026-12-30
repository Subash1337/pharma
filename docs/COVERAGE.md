# Content coverage

**Local inventory checked. External clinical research open.** Only Subject C of the master was imported. Its source register identifies the original papers. The historical rows cite those filenames and page numbers secondhand. The original exam PDFs were not supplied separately.

## Evidence and exclusions

- [Pinned inventory](../curated/archive.json) and [source register](../data/sources.json) cover all 18 inputs and 1,228 PDF pages. Page ranges are inclusive. The three logs below account for every PDF segment, reviewed range and exclusion.
- [OSPE](OSPE.md) reconciles the two station scans and the byte-identical first-year pair. Eighteen stations retain 45 tasks. Three scores are unknown. The fourth atenolol score comes from the content brief. The cut-off auscultation text was left out.
- [Quick revision](REVISION.md) covers 61 pages, including 27 pharmacology pages. The first two scans have the same page images. The third has partial overlap. Pathology, microbiology, printed answers and ambiguous figure interpretations were excluded.
- [Textbook](TRIPATHI.md) indexes 71 chapters across ten PDF segments. Of 62 exercises, 56 inform 55 adapted cases. Six outside the syllabus are listed with reasons. All page and exercise tuples are checked against the embedded text.
- The master supplied 38 theory and three practical bullets, eight forecasts, six mocks and four recall tasks. Worked notes, answer outlines, solutions, evidence prose and illustrations are excluded. The syllabus retains older drug names for study. Check clinical currency before developing any solutions.
- [Additional practice](../curated/practice.json) supplies original tasks and fictional scenarios tied to identified syllabus or exam records. They carry no historical marks. Analeptics has an oral comparison and a pharmacology demonstration. No independent patient vignette was justified by the reviewed material for that subtopic. All other topics have a linked case or clinical station.
- The nine mock variants in [REUSE](../scripts/master.py) point to existing exam or forecast prompts. Paper entries preserve original task wording, order and splits. Historical rows remain separate. The two paracetamol cases distinguish unknown ingestion time from delayed symptoms. The three pesticide scenarios ask about contamination, laboratory interpretation and evolving receptor effects respectively.

## External research still required

The environment proxy returned HTTP 403 at CONNECT for all seven lookups below. No page was read, no access date was assigned and no URL below counts as a source. Recheck these decisions with full current guidance, verify applicability to the Nepal context and merge supporting references by decision before closing the gate.

| Pending comparison | Requested page |
|---|---|
| Seizure type and reproductive safety | [NICE NG217](https://www.nice.org.uk/guidance/ng217/chapter/5-Treating-epileptic-seizures-in-children-young-people-and-adults) |
| Gout flare with comorbidities | [NICE NG219](https://www.nice.org.uk/guidance/ng219/chapter/Recommendations) |
| Medicines reconciliation and monitoring | [NICE NG5](https://www.nice.org.uk/guidance/ng5/chapter/Recommendations) |
| Outpatient antibiotic selection | [CDC](https://www.cdc.gov/antibiotic-use/hcp/clinical-care/adult-outpatient.html) |
| Malaria and travel risk | [WHO](https://www.who.int/news-room/fact-sheets/detail/malaria) |
| Parkinson treatment review | [NICE NG71](https://www.nice.org.uk/guidance/ng71/chapter/Recommendations) |
| Dependence and withdrawal | [NICE NG215](https://www.nice.org.uk/guidance/ng215/chapter/Recommendations) |

## Validation

Run `python3 scripts/build.py` and `python3 scripts/validate.py` from the root. The validator compares checked-in JSON against a fresh compilation, then runs the PDF, data and catalog checks. It cannot establish clinical validity. Two builds produced identical SHA-256 checksums for the four JSON files and this report. All 12 inventory and six catalog tests passed, with no failures or skips. See [status](STATUS.md) for the run record.

- 37 board occurrences across eight papers, 20 marks each, 160 total. All 112 chapter-year cells, frequencies and priorities agree with the independent fixture. Missing 2077 has no bar. Labels 2076/8 and 2082/08 each denote one paper. The apparent 2082 header discrepancy is resolved by the row total.
- 22 internal occurrences across seven assessments. Q374 and Q375 share five marks with no individual allocation. Antiseizure drugs retains its internal history and Reserve priority despite zero board marks.
- Eight forecasts remain separate from six mocks with five entries and 20 marks each. No secondary links or practice material enter the board graph.

## Generated inventory

394 canonical prompts span 73 topics, 152 indexed drugs and 133 aliases.
There are 129 theory, 105 viva, 77 OSPE, 79 case and 4 last-day prompts. 56 stations are playable and 21 await exhibits. Cases contains 83 IDs including four clinical stations.

## Chapter coverage

Study columns count distinct linked IDs, including secondary topic links. Marks and board frequency use only the owning chapter. Revision reuses existing IDs.

| Chapter | Theory | OSPE | Playable | Viva | Cases | Revision | Board papers | Marks | Priority |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Antibacterials and selection | 16 | 7 | 5 | 12 | 14 | 24 | 5 | 25 | First |
| Other chemotherapy and rational use | 16 | 13 | 12 | 11 | 14 | 25 | 2 | 5 | Next |
| Adverse drug reactions and prescribing | 13 | 30 | 29 | 9 | 36 | 22 | 3 | 15 | Next |
| Routes and pharmacokinetics | 10 | 28 | 22 | 14 | 18 | 22 | 2 | 10 | Next |
| Biotransformation and interactions | 10 | 3 | 3 | 3 | 17 | 11 | 2 | 10 | Reserve |
| Drug targets and responses | 3 | 10 | 3 | 8 | 3 | 11 | 1 | 5 | Reserve |
| Arthritis, gout and anti-inflammatory drugs | 11 | 5 | 4 | 3 | 5 | 12 | 4 | 12.5 | First |
| Neuromuscular blockers | 10 | 3 | 3 | 5 | 3 | 13 | 2 | 10 | Next |
| Skin, allergy and antifungal drugs | 12 | 7 | 7 | 11 | 7 | 21 | 1 | 5 | Reserve |
| Cholinergic and adrenergic drugs | 24 | 16 | 10 | 18 | 17 | 37 | 5 | 20 | First |
| Antidepressants and other psychiatric drugs | 10 | 5 | 5 | 9 | 8 | 20 | 4 | 20 | First |
| Anaesthesia, sedation and analgesia | 14 | 9 | 7 | 13 | 12 | 26 | 4 | 15 | Next |
| Parkinson disease | 7 | 1 | 1 | 3 | 1 | 9 | 2 | 7.5 | Next |
| Antiseizure drugs | 2 | 7 | 5 | 6 | 8 | 8 | 0 | 0 | Reserve |

## Objective coverage

Every row has a dedicated written and oral prompt with the objective key after `theory-` and `viva-`. Each listed topic has theory, viva, revision and playable practice. History identifies assessed aspects, not every clause of a bullet. **Syllabus** means no direct occurrence assigned. Topic overlap alone never supplies exam history.

| Objective | Topic links | Board and internal IDs |
|---|---|---|
| basics | sources, routes | Q013, Q075 |
| disposition | disposition, monitoring, metabolism | Q270, Q108, Q177, Q332 |
| action | receptors, response | Q045, Q333 |
| harm | reactions, toxicity, interactions, genetics | Q141, Q208, Q241, Q269 |
| dependence | dependence, opioids | Q312 |
| inherited | genetics, succinylcholine, malaria | Syllabus |
| rational | essential, selection, prescribing | Q079, Q331 |
| principles | antimicrobials, stewardship | Q142, Q331 |
| sulfa | sulfonamides | Syllabus |
| positive | gram-positive, penicillins, cephalosporins | Q046, Q076, Q209 |
| negative | gram-negative, cephalosporins | Q076 |
| spectrum | tetracyclines, anaerobes, stewardship | Q014, Q142 |
| viral | antivirals | Syllabus |
| malaria | malaria | Syllabus |
| other | parasites, cancer, immunosuppression | Q016, Q271, Q291, Q397 |
| relaxants | blockade, succinylcholine, pancuronium, reversal | Q047, Q178, Q289, Q395 |
| myasthenia | myasthenia, reversal, cholinergic | Syllabus |
| inflammation | nsaids, gout, dmards | Q078, Q112, Q145, Q242, Q352 |
| histamine | antihistamines | Q354 |
| fungi | antifungals | Q109, Q290 |
| leprosy | leprosy | Syllabus |
| dermatology | scabies, psoriasis, acne, vitiligo | Q353, Q396 |
| parasympathetic | cholinergic, poisoning | Q110, Q240, Q313 |
| sympathetic | adrenergic, antagonists, atenolol | Q017, Q143 |
| smoking | nicotine, dependence | Syllabus |
| pain | opioids, nonopioids, nsaids | Q312, Q352 |
| alcohol | alcohol, dependence, metabolism | Syllabus |
| sleep | hypnotics, dependence | Q111, Q211, Q311 |
| psychosis | antipsychotics | Q243 |
| anxiety | anxiety, hypnotics | Q211 |
| mood | antidepressants, bipolar | Q015, Q077, Q179 |
| epilepsy | antiepileptics, valproate, status, analeptics | Q374 |
| anaesthetics | general, local, premedication | Q143, Q180 |
| movement | dopamine, adjuncts | Q048, Q144, Q310, Q375 |
| weight | obesity | Syllabus |
| eye | ocular, atropine, adrenergic | Syllabus |
| ent | ent, antihistamines | Syllabus |
| muscarinic | antimuscarinics, atropine | Q110, Q146, Q210, Q240, Q373, Q395 |
| lab | monitoring, poisoning | Syllabus |
| personal | selection | Syllabus |
| communication | prescribing, counselling, monitoring | Q208 |
