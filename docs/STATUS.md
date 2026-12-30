# Current app

Study includes a responsive syllabus drawer, priority and marks filters, keyboard search (Ctrl/Cmd K), topic drilldowns and local progress. Revision collects saved, difficult, reviewed and recall questions. Practice supports both browsing and timed sessions with local drafts and review. See README.md for builds and deployment.

The production build was checked in Chromium from 320 to 1440 pixels, including a board question, saving, combined search and session restoration. Selector tests cover multi-term ranking and filter behaviour.

Remaining work includes mock exam sessions, offline support and progress export. See PLAN.md. External clinical review remains open in COVERAGE.md. This is exam preparation material only.

Navigation keeps the main surface mounted. Search dismissal and browser history restore scroll, and expanded question counts persist per view during the session. Timed practice is bundled with the shell for immediate navigation. Its countdown renders independently of the draft.

## Answer and revision update

Study groups theory by syllabus topic and past-question frequency, with a collapsible sidebar and a filterable archive of all 59 historical prompts. Drug of choice has 43 recall cards. The OSPE and Viva bank has 182 answers. All 77 OSPE stations can now be practised because the app includes 21 cropped exhibits. The generated inventory in COVERAGE.md counts the original 56 text-only stations separately from these image stations.

The 129 theory and four recall prompts draw on shared sections for 73 topics. All 79 cases have individual reasoning. Topic and case notes are in answers/, with station answers in station-notes.txt. References point to reading sections and exercises. These are original study notes and have not undergone independent clinical review. Check updated national guidance before clinical use. Run node --test tests/*.mjs alongside the source validator to check the added materials.

## Topic reader checkpoint

The chapter reader has topic lessons, vertical mechanism diagrams, compact study controls, an indexed photo collection and automatic zoomable OSPE exhibits. Each topic includes a self-test in answers/recall.txt keyed by topic ID with a printed Tripathi page pointer. The 12 medicine and device photos are from the provided station sheets. Nepal market provenance remains unverified. Keep the PDFs private. The 182 OSPE and viva entries in station-notes.txt now each include at least three points and a textbook page for further reading. The final production build passed 14 Node tests and 12 inventory tests. Chromium rendered all 394 answers at 375px and passed the gallery, archive, drug search and practice checks at mobile and desktop sizes. Clinical review remains open.

## Illustrated theory reader

The horizontal study toolbar opens sized resource dialogs. The chapter Topics button opens a ranked topic picker. Each of the 73 lessons combines three must-know points, an outcome reveal exercise, expanded reasoning and a recall question. The three answers/*-guide.txt files store one block per topic with its ID, three essentials and labelled explanations separated by a pipe. Keep each block aligned with the original topic IDs. The reader loads illustrations with the notes, including an interactive antibacterial target map and one teaching figure in each remaining chapter. References are further reading. New explanations and diagrams have not undergone independent clinical review.

Chromium checked all lessons at 360 and 1440 pixels. The topic picker and four resource dialogs were exercised at seven widths from 320 to 1440 pixels. The updated test suite includes 15 Node tests and 12 Python inventory tests.

## Chapter order and drug profiles

Chapter outlines and topic menus share a numbered sequence. Exam priority sorts by distinct linked board years and then past occurrences, preserving syllabus order for ties. The alternative syllabus order is remembered locally. Counts measure past coverage and do not forecast exam questions.

The three answers/*-drugs.txt files use one profile per line with seven pipe-separated fields (space-separated topic IDs, name, class, mechanism, uses, adverse effects, contraindications and precautions). The library contains 261 contextual entries for 242 names including one unresolved historical spelling, furazolidine. Treat the latter as a terminology warning only. Several drugs have separate entries for different teaching contexts. Every one of the 173 syllabus mappings is represented. Additional entries illustrate comparisons, interactions and related concepts. Safety information is selective and awaits independent clinical review.

The type-checked production build, source validation, 17 Node tests and 12 inventory tests passed. Chromium opened all 73 lessons in exam order and checked the comparison layout at 360 and 1440 pixels. Search by alias, resource switching, topic order and navigation were also checked at 320, 375, 768 and 1440 pixels.

## Tripathi chapter reader

Open #/book for the searchable chapter register. book.json follows the printed chapter starts in docs/TRIPATHI.md. The ten parts are file boundaries, including the index, so chapters can appear under two parts. The summaries and recall exercises are original study aids, not full text or independently clinically reviewed. bookLinks.json maps existing lesson IDs to their further reading chapters. The existing question and progress records are unchanged. Chapter review uses the separate local key pharma.tripathi.reviewed.

## OSPE planner
Planner.tsx replaces the chapter reader as the entry point. The 394 bank questions, 73 topic recall prompts and 73 original case stations in scenarios.json share the existing local review, difficult and saved (plan) keys. Only historical board occurrences contribute to marks. Chapter views include questions linked through secondary topic tags. Cases and OSPE overlap. Generated stations are practice material pending clinical review. Keep all 21 exhibits available to Vite when building.

## Past papers dashboard
The home route and #/bank show the 14 chapter cards. Board bars use assigned marks, with drill-downs for each available year. Horizontal bars open linked past papers, OSPE and viva. Historical items show the archive wording. The paper bank separates 37 board and 22 internal questions.
