# Current app

Study includes a responsive syllabus drawer, priority and marks filters, keyboard search (Ctrl/Cmd K), topic drilldowns and local progress. Revision collects saved, difficult, reviewed and recall questions. Practice supports both browsing and timed sessions with local drafts and review. See README.md for builds and deployment.

The production build was checked in Chromium from 320 to 1440 pixels, including a board question, saving, combined search and session restoration. Selector tests cover multi-term ranking and filter behaviour.

Remaining work includes mock exam sessions, offline support and progress export. See PLAN.md. External clinical review remains open in COVERAGE.md. This is exam preparation material only.

Navigation keeps the main surface mounted. Search dismissal and browser history restore scroll, and expanded question counts persist per view during the session. Timed practice is bundled with the shell for immediate navigation. Its countdown renders independently of the draft.
