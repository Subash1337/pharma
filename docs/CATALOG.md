# Local catalog for Phase 2

[The catalog](../lib/catalog.mjs) builds an in-memory index over the validated study data. It runs in a browser or Node without packages, network access, timers or storage. Instantiate it once. Keep the input and returned records read-only. Save stable IDs for navigation and progress.

A future Vite module in `src/` can use relative imports. Only the three study files are needed by this module. Keep the source manifest, scans and review logs outside the client bundle.

```js
import {createCatalog} from '../lib/catalog.mjs'
import syllabus from '../data/syllabus.json'
import papers from '../data/papers.json'
import questions from '../data/questions.json'

const catalog = createCatalog({syllabus, papers, questions})
const bars = catalog.boardSeries('antibiotics')
const paper = bars.find(bar => bar.year === 2082)
const firstPrompt = paper.occurrences[0].question.prompt
const atropine = catalog.study('autonomic', 'atropine')
const results = catalog.search('lignocaine')
```

## Selector contract

- `boardSeries(chapterId)` returns chronological `{year, marks, occurrences}` bars. The array length is the denominator for paper frequency. Count bars with occurrences for its numerator. A supplied paper without a question in the chapter has zero marks and an empty drilldown. Missing years have no bar. Only the owning chapter receives marks.
- Each occurrence retains the original fields, including `id`, `label`, `split` and `sharedGroup`, and adds a `question` reference. Consult `papers.sharedMarks` for a shared internal score. Do not apportion it between tasks.
- `study(chapterId, topicId?)` returns the chapter's complete `topics` navigation and the selected `theory`, `past`, `ospe`, `viva`, `cases` and `revision` lists. Only `past` contains occurrences. Other lists contain canonical questions. Secondary topic links can bring another chapter's question into Study. The Cases collection includes clinical stations and preserves their IDs. Revision follows curated order. Omit the topic argument to select the entire chapter.
- `question(id)` resolves canonical IDs, including links from `relatedIds`. Unknown IDs and mismatched chapter/topic routes raise `RangeError`. A router can recover to All topics.
- `search(query)` returns `{topics, questions, occurrences}`. Search ignores case and punctuation when matching substrings in topic names, drug names, aliases, prompts and tasks. Topic hits bring their linked questions. A full BS year, batch number or occurrence ID retrieves historical rows and their canonical questions. A repeated question has one result and separate occurrences. Empty input clears the results.
- `playableStations` contains the ordered Practice stations that explicitly allow use without exhibits. Study retains the entire station inventory.

Run `node --test tests/catalog.test.mjs` from the repository root with generated data present. The tests use Node's built-in runner. They exercise actual records and one isolated repeated-prompt fixture. No web server or frontend build is required.
