# Textbook case audit

K. D. Tripathi, *Essentials of Medical Pharmacology*, eighth edition, Jaypee Brothers Medical Publishers. The ten files form one continuous book. Volume numbers below refer to the local PDF segments. PDF and printed page numbers are one-based.

Run `python3 scripts/tripathi.py` from the repository root with Poppler installed. It extracts embedded page text in layout order, matches exercise numbers under **Problem Directed Study** headings and checks their locations against [the reviewed cases](../curated/tripathi.json). It does not write source text or use the solution appendix to generate content. For a manual spot check use e.g. `pdftotext -layout -f 61 -l 61 sources/tripathi-8e/Tripathi_8E_01.pdf -`.

All 1,081 PDF pages were screened by text extraction. Review focused on the contents list (01, PDF 8–11), chapter boundaries, stems and tasks. The exercise numbers were cross-checked against appendix heading numbers. Chapter ends and the header scan agree on 57 exercise blocks with 62 exercises. Five blocks contain two independent exercises (2, 3, 10, 16, 22). The numeric parameters in 3.2 were checked on the rendered original. The next page after 15.1 (02, PDF 124) is blank. Spacing artefacts in numbers and drug names were normalized during adaptation.

| PDF segment | PDF pages screened | Printed range | Scope |
|---|---|---|---|
| 01 | 1–129 | Front matter and 1–112 | General principles and first ANS chapters |
| 02 | 1–125 | 113–237 | ANS, autacoids and beginning of respiratory section |
| 03 | 1–113 | 238–350 | Respiratory and endocrine |
| 04 | 1–117 | 351–467 | Endocrine, peripheral and central nervous system drugs |
| 05 | 1–123 | 468–590 | CNS and cardiovascular |
| 06 | 1–110 | 591–700 | Cardiovascular, renal, blood and digestive |
| 07 | 1–102 | 701–802 | Digestive and antimicrobials |
| 08 | 1–115 | 803–917 | Antimicrobials, parasites and start of antineoplastic drugs |
| 09 | 1–117 | 918–1034 | PDF 1–77 end of main text, 78–99 solution appendix excluded, 100–115 drug reference appendices, 116–117 bibliography |
| 10 | 1–30 | 1035–1064 | PDF 1–2 end of references and divider, 3–30 index. No case prompts |

## Chapter and exercise register

Chapter starts use the printed contents. Each case location is **PDF segment / page (printed page)**. A dash indicates no numbered exercise. Each short key expands to a question ID by adding `tripathi-`. The same key on two exercises denotes one combined adaptation.

| Chapter | Subject | Starts | Case location | Exercise and key |
|---|---|---:|---|---|
| 1 | Routes of administration | 1 | 01 / 31 (14) | 1.1 pneumonia-route |
| 2 | Membrane transport, absorption and distribution | 15 | 01 / 44 (27) | 2.1 iron-absorption, 2.2 aspirin-glibenclamide |
| 3 | Metabolism, excretion and elimination | 28 | 01 / 61 (44) | 3.1 contraception-failure, 3.2 oral-loading |
| 4 | Pharmacodynamics and receptors | 45 | 01 / 87 (70) | 4.1 folate-rescue |
| 5 | Pharmacotherapy and drug development | 71 | 01 / 108 (91) | 5.1 cirrhosis-monitoring |
| 6 | Adverse effects | 92 | 01 / 118 (101) | 6.1 jaundice-suspects |
| 7 | Cholinergic drugs | 110 | 02 / 11 (123) | 7.1 fatigable-weakness |
| 8 | Anticholinergic and ganglionic drugs | 124 | 02 / 23 (135) | 8.1 vertigo-retention |
| 9 | Adrenergic drugs | 136 | 02 / 40 (152) | 9.1 pupil-dilation |
| 10 | Adrenergic antagonists and glaucoma | 153 | 02 / 59 (171) | 10.1 terazosin-collapse, 10.2 glaucoma-wheeze |
| 11 | Histamine and antihistamines | 174 | 02 / 72 (184) | 11.1 driver-rhinitis |
| 12 | Serotonin and migraine | 185 | 02 / 84 (196) | 12.1 recurrent-headache |
| 13 | Eicosanoids and platelet activating factor | 197 | 02 / 96 (208) | 13.1 excluded |
| 14 | NSAIDs and antipyretic analgesics | 209 | 02 / 114 (226) | 14.1 knee-pain-aspirin |
| 15 | Rheumatoid arthritis and gout | 227 | 02 / 123 (235) | 15.1 hand-stiffness |
| 16 | Cough and asthma | 237 | 03 / 17 (254) | 16.1 frequent-inhaler, 16.2 theophylline-interaction |
| 17 | Anterior pituitary | 257 | — | — |
| 18 | Thyroid | 267 | 03 / 42 (279) | 18.1 delayed-response |
| 19 | Insulin, antidiabetics and glucagon | 280 | 03 / 68 (305) | 19.1 excluded |
| 20 | Corticosteroids | 306 | 03 / 82 (319) | 20.1 steroid-surgery |
| 21 | Androgens and related drugs | 320 | 03 / 92 (329) | 21.1 prostate-pain |
| 22 | Oestrogens, progestins and contraception | 330 | 04 / 3 (353) | 22.1 tamoxifen-monitoring, 22.2 contraceptive-screening |
| 23 | Uterine drugs | 354 | 04 / 9 (359) | 23.1 excluded |
| 24 | Calcium balance | 360 | — | — |
| 25 | Skeletal muscle relaxants | 373 | 04 / 35 (385) | 25.1 burn-intubation |
| 26 | Local anaesthesia | 386 | 04 / 47 (397) | 26.1 labour-analgesia |
| 27 | General anaesthesia | 399 | — | — |
| 28 | Alcohols | 415 | 04 / 73 (423) | 28.1 breakthrough-seizures |
| 29 | Sedatives and hypnotics | 424 | 04 / 87 (437) | 29.1 late-night-hypnotic |
| 30 | Antiseizure drugs | 438 | 04 / 101 (451) | 30.1 new-seizures |
| 31 | Parkinson disease | 452 | 04 / 111 (461) | 31.1 levodopa-fluctuations |
| 32 | Antipsychotics and antimanic agents | 462 | 05 / 13 (480) | 32.1 pacing-haloperidol |
| 33 | Antidepressants and anxiolytics | 481 | 05 / 29 (496) | 33.1 sertraline-first-week |
| 34 | Opioids and antagonists | 497 | 05 / 47 (514) | 34.1 crush-analgesia |
| 35 | CNS stimulants and cognition | 515 | 05 / 53 (520) | 35.1 donepezil-tolerance |
| 36 | Renin–angiotensin system | 524 | 05 / 72 (539) | 36.1 captopril-collapse |
| 37 | Nitric oxide and vasoactive peptides | 540 | — | — |
| 38 | Heart failure | 556 | 05 / 102 (569) | 38.1 beta-blocker-timing |
| 39 | Antiarrhythmics | 570 | 05 / 116 (583) | 39.1 excluded |
| 40 | Antianginals and anti-ischaemic drugs | 584 | 06 / 13 (603) | 40.1 angina-bronchodilator |
| 41 | Antihypertensives | 604 | 06 / 30 (620) | 41.1 excluded |
| 42 | Diuretics | 625 | 06 / 48 (638) | 42.1 cirrhosis-monitoring |
| 43 | Antidiuretics | 639 | — | — |
| 44 | Haematinics and erythropoietin | 645 | 06 / 68 (658) | 44.1 iron-route |
| 45 | Coagulation, bleeding and thrombosis | 659 | 06 / 91 (681) | 45.1 bleeding-antibiotic |
| 46 | Lipid-lowering drugs | 682 | 06 / 103 (693) | 46.1 excluded |
| 47 | Peptic ulcers and reflux | 695 | 07 / 8 (708) | 47.1 ulcer-antibiotic |
| 48 | Antiemetics, prokinetics and digestive drugs | 709 | 07 / 20 (720) | 48.1 antiemetic-reaction |
| 49 | Constipation and diarrhoea | 721 | 07 / 37 (737) | 49.1 febrile-diarrhoea |
| 50 | Antimicrobial selection | 739 | 07 / 54 (754) | 50.1 surgical-prophylaxis |
| 51 | Sulfonamides, cotrimoxazole and quinolones | 755 | 07 / 65 (765) | 51.1 sinusitis-antidepressant |
| 52 | Beta-lactams | 766 | 07 / 83 (783) | 52.1 suspected-enteric-fever |
| 53 | Tetracyclines and chloramphenicol | 784 | 07 / 92 (792) | 53.1 cervicitis-partner |
| 54 | Aminoglycosides | 793 | 07 / 100 (800) | 54.1 renal-antibiotic-dosing |
| 55 | Macrolides, other antibiotics and urinary antiseptics | 801 | 08 / 12 (814) | 55.1 recurrent-cystitis |
| 56 | Tuberculosis | 815 | 08 / 28 (830) | 56.1 interrupted-therapy |
| 57 | Leprosy | 831 | 08 / 35 (837) | 57.1 leprosy-recurrence |
| 58 | Antifungals | 838 | 08 / 46 (848) | 58.1 candida-diabetes |
| 59 | Non-retroviral antivirals | 849 | — | — |
| 60 | Antiretrovirals | 860 | 08 / 70 (872) | 60.1 occupational-exposure |
| 61 | Malaria | 873 | 08 / 90 (892) | 61.1 vivax-recurrence |
| 62 | Amoebiasis and other protozoa | 893 | 08 / 103 (905) | 62.1 liver-abscess-route |
| 63 | Anthelmintics | 906 | 08 / 112 (914) | 63.1 neurocysticercosis |
| 64 | Anticancer drugs | 915 | — | — |
| 65 | Immunosuppression | 937 | — | — |
| 66 | Skin and mucous membranes | 946 | — | — |
| 67 | Antiseptics, disinfectants and ectoparasites | 957 | — | — |
| 68 | Chelation | 964 | — | — |
| 69 | Vitamins | 968 | — | — |
| 70 | Vaccines, antisera and immunoglobulins | 978 | — | — |
| 71 | Interactions | 987 | — | — |

## Scope and reconciliation

The inventory includes all 56 exercises with a direct Subject C decision or an explicit connection to drug action, safety, transport, interactions or prescribing. The 55 fictional adaptations contain 124 ordered tasks. They carry no historical exam weight. They may narrow an exercise to the relevant decision, change details or combine related observations. No original solution, prescribing recommendation or illustration is included.

- The cirrhosis case combines 5.1 and 42.1. Both ask about neurological deterioration with hypokalaemia after furosemide for ascites. The combined stem preserves the later change in diuretic response. The two citations refer to separate exercises.
- Keep 2.1 and 44.1 separate. Timing an antacid against oral iron and reconsidering formulation, dose and route with chronic acid suppression require different decisions. Similarly, 6.1 asks about causality during tuberculosis treatment while 56.1 focuses on interrupted treatment and susceptibility.
- Secondary applications include the adrenergic decisions in 16.1, 18.1, 38.1 and 40.1, oncology in 21.1 and 22.1, prescriber screening in 22.2, cholinergic tolerability in 35.1, and antibiotic choices in 47.1 and 49.1. These do not create extra syllabus chapters.
- Six exercises focus on disease-specific management outside the supplied objectives. They are 13.1 (cervical ripening), 19.1 (initial type 2 diabetes therapy), 23.1 (delayed progress in labour), 39.1 (cardioversion and rhythm control), 41.1 (systolic hypertension) and 46.1 (lipid targets). General relevance to prescribing alone was insufficient to introduce those new subjects.
- Other useful non-exercise references include the ANS introduction (printed 103), general anaesthesia (399), antivirals (849), cancer chemotherapy (915), immunosuppression (937), skin (946), ectoparasites (957) and drug interactions (987). The pregnancy and breastfeeding appendices are reference tables only.

## Clinical review flags

The edition predates current guidance. Treat the situations and proposed treatments as questions for review. For any future answer work, check current local protocols on diagnostic testing in myasthenia, glaucoma and dilation, asthma control, perioperative steroid exposure, timing after burn injury, hypnotics in older adults, seizure treatment in people who could become pregnant, trauma resuscitation, warfarin reversal and all antimicrobial decisions. In particular, the empirical combination in 54.1 is a proposal to evaluate. Verify local resistance patterns and current TB, leprosy, HIV exposure and malaria protocols before using any edition-specific regimen. No case above supplies a verified clinical solution.
