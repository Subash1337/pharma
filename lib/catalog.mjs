/**
 * @typedef {{id: string, title: string, aliases: string[]}} Drug
 * @typedef {{id: string, title: string, chapter: string, aliases: string[], drugs: string[]}} Topic
 * @typedef {{id: string, title: string, system: string, priority: string, points: number}} Chapter
 * @typedef {{id: string, chapter: string, topics: string[], kind: string, prompt: string, origin: string,
 *   relatedIds: string[], review: string,
 *   tasks?: {prompt: string, marks: number|null}[], exhibitRequired?: boolean}} Question
 * @typedef {{id: string, questionId: string, chapter: string, type: string,
 *   year: number|null, batch: number|null, block?: string|null, label: string, marks: number|null, split: number[], sharedGroup: string|null}} Occurrence
 * @typedef {{direct: string, linked: string, id: string, paper?: Set<string>}} SearchText
 * @typedef {{id: string, kind: string, questionIds: string[], chapter?: string}} Collection
 */

/** @param {string} text */
function normalize(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

/**
 * @template {{id: string}} T
 * @param {T[]} records
 */
function lookup(records) {
  const index = new Map(records.map(record => [record.id, record]))
  return (/** @type {string} */ id) => {
    const item = index.get(id)
    if (!item) throw new RangeError(`Unknown catalog ID: ${id}`)
    return item
  }
}

/**
 * Memoize by resolved chapter/topic object. The cache is bounded by the syllabus
 * and never accepts an invalid route as a key.
 * @template K, V
 * @param {(key: K) => V} build
 */
function memoize(build) {
  /** @type {Map<K, V>} */
  const cache = new Map()
  return (/** @type {K} */ key) => {
    const hit = cache.get(key)
    if (hit !== undefined) return hit
    const value = build(key)
    cache.set(key, value)
    return value
  }
}

/**
 * Build once from validated JSON. Treat all returned records as read-only.
 * @param {{syllabus: {systems?: {id: string, title: string}[], chapters: Chapter[], topics: Topic[], drugs: Drug[]},
 *          questions: Question[],
 *          papers: {occurrences: Occurrence[], collections: Collection[]}}} data
 */
export function createCatalog({syllabus, questions, papers}) {
  const chapter = lookup(syllabus.chapters)
  const topic = lookup(syllabus.topics)
  const drug = lookup(syllabus.drugs)
  const question = lookup(questions)
  const history = papers.occurrences.map(row => ({...row, question: question(row.questionId)}))
  const board = history.filter(row => row.type === 'board')
  const years = [...new Set(board.map(row => row.year).filter(year => year !== null))]
    .sort((a, b) => a - b)
  const collection = lookup(papers.collections)
  const playableStations = collection('stations').questionIds.map(question)
    .filter(q => q.kind === 'ospe' && q.exhibitRequired === false)

  /** Each bar includes its own drilldown, preserving original occurrence fields.
   * @param {string} chapterId
   */
  function boardSeries(chapterId) {
    return barsFor(chapter(chapterId))
  }
  const barsFor = memoize((/** @type {Chapter} */ {id: chapterId}) => {
    return years.map(year => {
      const occurrences = board.filter(row => row.year === year && row.chapter === chapterId)
      const marks = occurrences.reduce((sum, row) => {
        if (row.marks == null) throw new TypeError(`Missing board marks for ${row.id}`)
        return sum + row.marks
      }, 0)
      return {year, marks, occurrences}
    })
  })

  /**
   * Linked prompts follow a topic even when another chapter owns the exam marks.
   * @param {string} chapterId
   * @param {string} [topicId]
   */
  function study(chapterId, topicId) {
    const owner = chapter(chapterId)
    if (topicId === undefined) return pageFor(owner)
    const selected = topic(topicId)
    if (selected.chapter !== chapterId) {
      throw new RangeError(`Topic ${topicId} does not belong to ${chapterId}`)
    }
    return pageFor(selected)
  }

  const pageFor = memoize((/** @type {Chapter | Topic} */ item) => {
    const chapterId = 'chapter' in item ? item.chapter : item.id
    const topics = syllabus.topics.filter(t => t.chapter === chapterId)
    const selected = new Set('chapter' in item ? [item.id] : topics.map(t => t.id))
    const linked = questions.filter(q => q.topics.some(id => selected.has(id)))
    const ids = new Set(linked.map(q => q.id))
    const select = (/** @type {string} */ id) =>
      collection(id).questionIds.filter(key => ids.has(key)).map(question)
    return {
      topics,
      theory: linked.filter(q => q.kind === 'theory'),
      past: history.filter(row => ids.has(row.questionId)),
      ospe: linked.filter(q => q.kind === 'ospe'),
      viva: linked.filter(q => q.kind === 'viva'),
      cases: select('cases'),
      revision: select(`revision-${chapterId}`),
    }
  })

  const systems = new Map(syllabus.systems?.map(s => [s.id, s.title]))
  function chapterText(/** @type {string} */ id) {
    const c = chapter(id)
    return normalize([id, c.title, c.system, systems.get(c.system)].join(' '))
  }
  const drugNames = syllabus.drugs.map(d => [d.title, ...d.aliases].map(normalize))
    .filter(names => names.length > 1)
  const topicIndex = syllabus.topics.map(t => {
    const direct = ' ' + normalize([t.title, t.id, ...t.aliases].join(' ')) + ' '
    const linked = normalize([chapterText(t.chapter), ...t.drugs.flatMap(id => {
      const d = drug(id)
      return [d.title, ...d.aliases]
    })].join(' '))
    return {item: t, direct, linked, id: normalize(t.id)}
  })
  const topicTerms = new Map(topicIndex.map(t => [t.item.id, t.direct + ' ' + t.linked]))
  const questionIndex = questions.map(q => {
    const text = normalize([q.prompt, ...(q.tasks ?? []).map(t => t.prompt)].join(' '))
    // Only expand drug synonyms in direct hits when the prompt names the drug.
    // Matching whole words prevents adrenaline from promoting noradrenaline.
    const padded = ' ' + text + ' '
    const aliases = drugNames.filter(names => names.some(n => padded.includes(' ' + n + ' ')))
    const direct = ' ' + [text, ...aliases.flat(), q.kind].join(' ') + ' '
    const linked = [chapterText(q.chapter), ...q.topics.map(id => topicTerms.get(id))].join(' ')
    return {item: q, direct, linked, id: normalize(q.id)}
  })
  const texts = new Map(questionIndex.map(q => [q.item, q]))
  const batches = new Set(history.flatMap(row => row.batch == null ? [] : [String(row.batch)]))
  const historyIndex = history.map(row => {
    const paper = new Set(normalize([
      row.id, row.type, row.year, row.batch, row.block, row.label, 'Q' + row.label,
    ].join(' ')).split(' '))
    const text = texts.get(row.question)
    if (!text) throw new RangeError(`Unknown history question: ${row.questionId}`)
    return {...text, item: row, paper}
  })

  /**
   * All terms must match one result. A date or batch applies to an individual
   * occurrence so it cannot select a different year of the same question.
   * @param {string} query
   */
  function search(query) {
    const phrase = normalize(query)
    if (!phrase) return {topics: [], questions: [], occurrences: []}
    const terms = [...new Set(phrase.split(' '))]
    const filters = new Set(terms.filter(t => batches.has(t) || /^(?:20[0-9]{2}|q[0-9]+[a-z]?)$/.test(t)))
    function score(/** @type {SearchText} */ entry) {
      let points = entry.id === phrase ? 10 : 0
      for (const term of terms) {
        if (entry.paper?.has(term)) points += 5
        else if (filters.has(term)) return 0
        else if (entry.direct.includes(' ' + term + ' ')) points += 4
        else if (entry.direct.includes(term) || entry.id.includes(term)) points += 3
        else if (entry.linked.includes(term)) points += 1
        else return 0
      }
      return points
    }
    /**
     * @template T
     * @param {(SearchText & {item: T})[]} index
     */
    function rank(index) {
      return index.map(entry => ({item: entry.item, score: score(entry)}))
        .filter(hit => hit.score > 0).sort((a, b) => b.score - a.score)
    }
    const topics = rank(topicIndex).map(hit => hit.item)
    const hits = rank(historyIndex)
    const matched = rank(questionIndex)
    for (const hit of hits) matched.push({item: hit.item.question, score: hit.score})
    matched.sort((a, b) => b.score - a.score)
    return {
      topics,
      questions: [...new Set(matched.map(hit => hit.item))],
      occurrences: hits.map(hit => hit.item),
    }
  }

  return {boardSeries, study, search, playableStations, question}
}
