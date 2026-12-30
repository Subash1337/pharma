import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {createCatalog} from '../lib/catalog.mjs'

function load(name) {
  return JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), 'utf8'))
}

const syllabus = load('syllabus')
const questions = load('questions')
const papers = load('papers')
const catalog = createCatalog({syllabus, questions, papers})

test('board bars use owning chapters and preserve zero years and question metadata', () => {
  const years = [2074, 2075, 2076, 2078, 2079, 2080, 2081, 2082]
  const bars = catalog.boardSeries('antibiotics')
  assert.deepEqual(bars.map(bar => bar.year), years)
  assert.deepEqual(bars.map(bar => bar.marks), [0, 5, 0, 5, 0, 5, 5, 5])
  const [row] = bars.at(-1).occurrences
  const source = papers.occurrences.find(r => r.id === 'Q014')
  assert.deepEqual(row.split, [2, 1.5, 1.5])
  assert.deepEqual(row, {...source, question: catalog.question(source.questionId)})
  assert.match(row.question.prompt, /tetracycline/i)
  assert.ok(catalog.boardSeries('seizures').every(bar => bar.marks === 0 && !bar.occurrences.length))
  const allBars = syllabus.chapters.flatMap(c => catalog.boardSeries(c.id))
  assert.equal(allBars.reduce((sum, bar) => sum + bar.marks, 0), 160)
  assert.equal(allBars.flatMap(bar => bar.occurrences).length, 37)
  assert.throws(() => catalog.boardSeries('missing'), RangeError)
})

test('Atropine filters each study list while keeping chapter navigation intact', () => {
  const page = catalog.study('autonomic', 'atropine')
  assert.deepEqual(page.topics, catalog.study('autonomic').topics)
  const clinical = catalog.question('ospe-cholinesterase')
  assert.ok(page.cases.includes(clinical) && page.ospe.includes(clinical))
  assert.ok(page.past.some(row => row.id === 'Q110'))
  assert.ok(page.past.every(row => row.question.topics.includes('atropine')))
  for (const section of ['theory', 'ospe', 'viva', 'cases', 'revision']) {
    assert.ok(page[section].length, section)
    assert.ok(page[section].every(q => q.topics.includes('atropine')), section)
  }
  assert.throws(() => catalog.study('seizures', 'atropine'), RangeError)
  assert.throws(() => catalog.study('seizures', 'absent'), RangeError)
})

test('revision follows collection order and no topic filter leaks sibling questions', () => {
  for (const c of papers.collections.filter(c => c.kind === 'revision')) {
    const page = catalog.study(c.chapter)
    assert.deepEqual(page.revision.map(q => q.id), c.questionIds)
    for (const t of page.topics) {
      const filtered = catalog.study(c.chapter, t.id)
      for (const section of ['theory', 'ospe', 'viva', 'cases', 'revision']) {
        assert.deepEqual(filtered[section], page[section].filter(q => q.topics.includes(t.id)))
      }
    }
  }
})

test('search resolves topic and drug aliases, task text, IDs and BS years', () => {
  assert.ok(catalog.search('  LiGnOcAiNe ').topics.some(t => t.id === 'local'))
  assert.ok(catalog.search('TDM').topics.some(t => t.id === 'monitoring'))
  assert.ok(catalog.search('human insulin with bovine').questions.some(q => q.id === 'revision-spot-insulin'))
  assert.equal(catalog.search('q017').occurrences[0].label, '11b')
  const results = catalog.search('2082')
  assert.deepEqual(results.occurrences.map(r => r.id),
    papers.occurrences.filter(r => r.year === 2082).map(r => r.id))
  assert.ok(results.questions.some(q => q.prompt.includes('tetracycline')))
  assert.deepEqual(catalog.search('2077').occurrences, [])
  assert.deepEqual(catalog.search('  '), {topics: [], questions: [], occurrences: []})
})

test('Practice excludes graph exhibits and retains playable stations', () => {
  const stations = catalog.playableStations
  assert.ok(stations.some(q => q.id === 'revision-spot-atropine'))
  assert.ok(catalog.study('targets').ospe.some(q => q.id === 'revision-curve-scales'))
  assert.deepEqual(stations, questions.filter(q => q.kind === 'ospe' && !q.exhibitRequired))
})

test('the same prompt in different papers counts twice and resolves to one canonical question', () => {
  const row = papers.occurrences.find(r => r.id === 'Q014')
  const copies = [row, {...row, id: 'other-year', year: 2074}]
  const sample = createCatalog({syllabus, questions: [catalog.question(row.questionId)],
    papers: {occurrences: copies, collections: [{id: 'stations', kind: 'ospe', questionIds: []}]}})
  assert.equal(sample.search('tetracycline').questions.length, 1)
  assert.equal(sample.search('tetracycline').occurrences.length, 2)
  assert.equal(sample.search('2074').occurrences.length, 1)
  assert.deepEqual(sample.boardSeries(row.chapter).map(bar => bar.marks), [5, 5])
})
