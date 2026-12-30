/**
 * @typedef {{id: string, title: string, aliases: string[]}} Drug
 * @typedef {{id: string, title: string, chapter: string, aliases: string[], drugs: string[]}} Topic
 * @typedef {{id: string, title: string, system: string, priority: string, points: number}} Chapter
 * @typedef {{id: string, chapter: string, topics: string[], kind: string, prompt: string, origin: string,
 *   relatedIds: string[], review: string,
 *   tasks?: {prompt: string, marks: number|null}[], exhibitRequired?: boolean}} Question
 * @typedef {{id: string, questionId: string, chapter: string, type: string,
 *   year: number|null, batch: number|null, label: string, marks: number|null, split: number[], sharedGroup: string|null}} Occurrence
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
 * Build once from validated JSON. Treat all returned records as read-only.
 * @param {{syllabus: {chapters: Chapter[], topics: Topic[], drugs: Drug[]},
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
    chapter(chapterId)
    return years.map(year => {
      const occurrences = board.filter(row => row.year === year && row.chapter === chapterId)
      const marks = occurrences.reduce((sum, row) => {
        if (row.marks == null) throw new TypeError(`Missing board marks for ${row.id}`)
        return sum + row.marks
      }, 0)
      return {year, marks, occurrences}
    })
  }

  /**
   * Linked prompts follow a topic even when another chapter owns the exam marks.
   * @param {string} chapterId
   * @param {string} [topicId]
   */
  function study(chapterId, topicId) {
    chapter(chapterId)
    if (topicId !== undefined && topic(topicId).chapter !== chapterId) {
      throw new RangeError(`Topic ${topicId} does not belong to ${chapterId}`)
    }
    const topics = syllabus.topics.filter(t => t.chapter === chapterId)
    const selected = new Set(topicId === undefined ? topics.map(t => t.id) : [topicId])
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
  }

  const topicText = syllabus.topics.map(t => normalize([
    t.title, ...t.aliases, ...t.drugs.flatMap(id => {
      const d = drug(id)
      return [d.title, ...d.aliases]
    }),
  ].join(' ')))
  const questionText = questions.map(q => normalize([
    q.prompt, ...(q.tasks ?? []).map(t => t.prompt),
  ].join(' ')))

  /**
   * Match aliases through their topics and dates through individual occurrences.
   * @param {string} query
   */
  function search(query) {
    const term = normalize(query)
    if (!term) return {topics: [], questions: [], occurrences: []}
    const topics = syllabus.topics.filter((_, i) => topicText[i].includes(term))
    const matchedTopics = new Set(topics.map(t => t.id))
    const matched = questions.filter((q, i) =>
      questionText[i].includes(term) || q.topics.some(id => matchedTopics.has(id)))
    const ids = new Set(matched.map(q => q.id))
    const occurrences = history.filter(row => ids.has(row.questionId) ||
      normalize(row.id) === term || String(row.year ?? '') === term ||
      String(row.batch ?? '') === term)
    for (const row of occurrences) ids.add(row.questionId)
    return {topics, questions: [...ids].map(question), occurrences}
  }

  return {boardSeries, study, search, playableStations, question}
}
