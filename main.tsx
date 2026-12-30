import { lazy, Suspense } from "react";
import bookLinks from "./bookLinks.json";
import "./book.css";
const Book = lazy(() => import("./Book"));
import { TopicLesson } from "./Answer";
import { createRoot } from "react-dom/client";
import {
  useLayoutEffect,
  useMemo,
  useState,
  useEffect,
  useRef,
  useDeferredValue,
} from "react";
import {
  PanelLeftClose,
  PanelLeftOpen,
  Pill,
  BookOpen,
  Timer,
  Bookmark,
  LayoutGrid,
  ChevronDown,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Shuffle,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Brain,
  Bone,
  FlaskConical,
  SlidersHorizontal,
  ArrowUp,
  ShieldAlert,
  Bug,
  Atom,
  Syringe,
  Activity,
  Dna,
  Hand,
  HeartPulse,
  ScanFace,
  Orbit,
  Stethoscope,
  CheckCheck,
  History,
} from "lucide-react";
import RevisionTools from "./RevisionTools";
import {
  catalog,
  papers,
  syllabus,
  questions,
  practiceStations,
  type Question,
} from "./study";
import QuestionList, { useProgress } from "./QuestionList";
import "@fontsource-variable/manrope";
import "./style.css";
import "./reader.css";
import Practice from "./Practice";
const { chapters, systems } = syllabus;
const icons = [
  Bug,
  FlaskConical,
  ShieldAlert,
  Syringe,
  Dna,
  Atom,
  Bone,
  Activity,
  Hand,
  HeartPulse,
  Brain,
  Stethoscope,
  ScanFace,
  Orbit,
];
const colors = ["mint", "blue", "rose", "amber", "purple", "cyan"];
const path = (c: (typeof chapters)[number]) =>
  "#/study/" + c.system + "/" + c.id;
const cards = chapters.map((c, i) => {
  const bars = catalog.boardSeries(c.id);
  return {
    ...c,
    bars,
    Icon: icons[i],
    color: colors[i % 6],
    marks: bars.reduce((s, b) => s + b.marks, 0),
    count: bars.filter((b) => b.marks).length,
  };
});
const tabs = ["Theory", "Past questions", "OSPE", "Viva", "Cases", "Revision"];
const nav = [
  ["Study", BookOpen],
  ["Practice", Timer],
  ["Revision", Bookmark],
] as const;
const examName = (
  row: Pick<(typeof papers.occurrences)[number], "type" | "year" | "batch">,
) => (row.type === "board" ? row.year + " BS" : "Batch " + row.batch);
const exams = ["All papers", ...new Set(papers.occurrences.map(examName))];

function PastQuestions({
  chapter,
  topic,
}: {
  chapter?: string;
  topic?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [visible, setVisible] = useState(false);
  const [exam, selectExam] = useState(exams[0]);
  const [local, setLocal] = useState(false);
  const limits = useMemo(
    () => new Map([["papers", papers.occurrences.length]]),
    [],
  );
  const source =
    local && chapter ? catalog.study(chapter, topic).past : papers.occurrences;
  const ids = new Set(
    source
      .filter((row) => exam === exams[0] || examName(row) === exam)
      .map((row) => row.questionId),
  );
  const items = Array.from(ids, (id) => catalog.question(id) as Question);
  return (
    <>
      <button
        className="utility papers-button"
        aria-label="Past questions"
        aria-haspopup="dialog"
        onClick={() => {
          selectExam(exams[0]);
          setLocal(false);
          setVisible(true);
          dialog.current?.showModal();
          dialog.current?.scrollTo(0, 0);
        }}
      >
        <History />
        <span>Past papers</span>
      </button>
      <dialog
        ref={dialog}
        className="papers"
        onClose={() => setVisible(false)}
        aria-labelledby="papers-title"
        onClick={(event) => {
          if (
            event.target === dialog.current ||
            (event.target as Element).closest('a[href^="#/"]')
          )
            dialog.current?.close();
        }}
      >
        <div className="papers-title">
          <h2 id="papers-title">Past questions</h2>
          <button
            className="circle"
            aria-label="Close past questions"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="paper-filters">
          {exams.map((name) => (
            <button
              key={name}
              className="control"
              aria-pressed={name === exam}
              onClick={() => {
                selectExam(name);
                dialog.current?.scrollTo(0, 0);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="tools">
          <span role="status">{items.length} questions</span>
          {chapter && (
            <button
              className="control"
              aria-pressed={local}
              onClick={() => setLocal(!local)}
            >
              {topic ? "This topic only" : "This chapter only"}
            </button>
          )}
        </div>
        {visible && (
          <QuestionList items={items} view="papers" limits={limits} />
        )}
      </dialog>
    </>
  );
}

function App() {
  const [hash, setHash] = useState(location.hash);
  const [query, search] = useState("");
  const deferred = useDeferredValue(query.trim());
  const term = query.trim() ? deferred : "";
  const [collapsed, collapse] = useState(localStorage.sidebar === "collapsed");
  const [drawer, open] = useState(false);
  const [light, setLight] = useState(localStorage.theme === "light");
  const [priority, setPriority] = useState("All priorities");
  const [sort, setSort] = useState(false);
  const [top, show] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const { saved, reviewed, difficult } = useProgress();
  const [, mode = "study", system, chapter, topic, tab] = hash.split("/");
  const active = chapters.find((c) => c.id === chapter);
  const group = systems.find((s) => s.id === system);
  const recent =
    active ?? chapters.find((c) => c.id === localStorage.lastChapter);
  const clear = () => {
    open(false);
    search("");
  };
  // Keep filter changes in place. History entries own their scroll position,
  // including two separate visits to the same chapter.
  const positions = useRef(new Map<number, number>());
  const entry = useRef(0);
  const previous = useRef({ hash, searching: false });
  const searching = !!term;
  const [byExam, setByExam] = useState(localStorage.topicOrder !== "syllabus");
  const topicMenu = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    topicMenu.current?.close();
  }, [hash]);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardPositions = useRef(new Map<HTMLElement, number[]>());
  useLayoutEffect(() => {
    const old = previous.current;
    previous.current = { hash, searching };
    if (old.hash !== hash) {
      const backTo = history.state?.pharmaEntry;
      const withinView = (url: string) => {
        const [, area = "study", , id, subject = "all"] = url.split("/");
        return area === "study"
          ? id
            ? id + "/" + subject
            : "grid"
          : area === "revision"
            ? area
            : url;
      };
      const same = withinView(old.hash) === withinView(hash);
      const y =
        backTo == null
          ? same && !old.searching
            ? scrollY
            : 0
          : (positions.current.get(backTo) ?? 0);
      if (backTo == null) {
        entry.current++;
        history.replaceState({ pharmaEntry: entry.current }, "");
      }
      if (scrollY !== y) window.scrollTo(0, y);
      positions.current.set(history.state.pharmaEntry, scrollY);
    } else if (old.searching !== searching) {
      window.scrollTo(
        0,
        searching ? 0 : (positions.current.get(history.state.pharmaEntry) ?? 0),
      );
    }
  }, [hash, searching]);

  // Animate only short moves of surviving grid items. Never fade the whole page.
  useLayoutEffect(() => {
    const grid = gridRef.current;
    const before = cardPositions.current;
    const after = new Map<HTMLElement, number[]>();
    cardPositions.current = after;
    if (
      !grid ||
      searching ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    for (const card of grid.querySelectorAll<HTMLElement>(".card")) {
      after.set(card, [card.offsetLeft, card.offsetTop]);
    }
    for (const [card, [x, y]] of after) {
      const last = before.get(card);
      if (!last) continue;
      const dx = last[0] - x,
        dy = last[1] - y;
      if ((dx || dy) && Math.hypot(dx, dy) < grid.clientWidth) {
        card.animate(
          [{ translate: dx + "px " + dy + "px" }, { translate: "0 0" }],
          { duration: 195, easing: "cubic-bezier(.2,.75,.25,1)" },
        );
      }
    }
  }, [hash, priority, sort, searching]);

  useEffect(() => {
    const original = history.scrollRestoration;
    history.scrollRestoration = "manual";
    history.replaceState({ pharmaEntry: 0 }, "");
    positions.current.set(0, scrollY);
    const navigate = () => {
      clear();
      setHash(location.hash);
    };
    function keys(e: KeyboardEvent) {
      if (document.querySelector("dialog[open]")) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open(false);
        input.current?.focus();
        input.current?.select();
      }
      if (e.key === "Escape") {
        clear();
        input.current?.blur();
      }
    }
    const scroll = () => {
      if (
        !previous.current.searching &&
        history.state?.pharmaEntry != null &&
        location.hash === previous.current.hash
      )
        positions.current.set(history.state.pharmaEntry, scrollY);
      show(scrollY > 500);
    };
    window.addEventListener("hashchange", navigate);
    window.addEventListener("keydown", keys);
    window.addEventListener("scroll", scroll);
    return () => {
      history.scrollRestoration = original;
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("keydown", keys);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    if (active) {
      localStorage.lastChapter = active.id;
      localStorage.resume = hash;
    }
  }, [hash]);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    localStorage.theme = light ? "light" : "dark";
  }, [light]);
  const limits = useMemo(() => new Map<string, number>(), []);
  function list(items: Question[], view = hash) {
    return items.length ? (
      <QuestionList items={items} limits={limits} view={view} />
    ) : (
      <div className="blank">No questions here yet. Try another selection.</div>
    );
  }
  function grid() {
    const visible = cards.filter(
      (c) =>
        (!group || c.system === group.id) &&
        (priority === "All priorities" || c.priority === priority),
    );
    if (sort) visible.sort((a, b) => b.marks - a.marks);
    return (
      <>
        <div className="heading">
          <div>
            <span className="eyebrow">IBMS I &nbsp; / &nbsp; PHARMACOLOGY</span>
            <h1>{group?.title || "All topics"}</h1>
          </div>
          <button
            className="primary"
            disabled={!visible.length}
            onClick={() =>
              (location.hash = path(
                visible[Math.floor(Math.random() * visible.length)],
              ))
            }
          >
            <Shuffle />
            Random chapter
          </button>
        </div>
        <a className="book-banner" href="#/book">
          <BookOpen /><span><strong>Tripathi · 8th edition</strong>
          <small>71 chapters across 10 PDF parts · Read in book order</small></span><ArrowRight />
        </a>
        <div className="tools">
          <div className="segments">
            {[undefined, ...systems].map((s, i) => (
              <a
                key={i}
                aria-current={group === s}
                href={"#/study" + (s ? "/" + s.id : "")}
              >
                {["All", "General", "MSK", "Neuro"][i]}
              </a>
            ))}
          </div>
          <div className="controls">
            <div
              role="group"
              aria-label="Priority"
              className="priority-options"
            >
              {["All priorities", "First", "Next", "Reserve"].map((p) => (
                <button
                  key={p}
                  className="control"
                  aria-pressed={p === priority}
                  onClick={() => setPriority(p)}
                >
                  {p}
                </button>
              ))}
            </div>
            <button
              className="control"
              aria-pressed={sort}
              onClick={() => setSort(!sort)}
            >
              <SlidersHorizontal />
              {sort ? "Highest marks" : "Syllabus order"}
            </button>
          </div>
        </div>
        <div className="caption">
          <span>{visible.length} chapters</span>
          <span>Board marks · 2074–2082 BS</span>
        </div>
        {!visible.length && (
          <button
            className="control"
            onClick={() => setPriority("All priorities")}
          >
            Clear priority filter
          </button>
        )}
        <div className="grid" ref={gridRef}>
          {visible.map(({ Icon, ...c }) => (
            <section key={c.id} className={"card " + c.color}>
              <div className="captop">
                <span className="tile">
                  <Icon />
                </span>
                <span className="chapter-number">
                  Ch.{" "}
                  {String(
                    chapters.findIndex((row) => row.id === c.id) + 1,
                  ).padStart(2, "0")}
                </span>
                <span className="tag">{c.priority}</span>
                <ArrowUpRight className="go" />
              </div>
              <a className="title" href={path(c)}>
                {c.title}
              </a>
              <div className="stats">
                {catalog.study(c.id).topics.length} topics <span>·</span>{" "}
                {c.count}/8 papers <span>·</span> {c.marks} marks
              </div>
              <div className="bars">
                {c.bars.map((b) => {
                  const contents = (
                    <>
                      <i style={{ height: b.marks ? b.marks * 7 : 3 }}>
                        {b.marks || ""}
                      </i>
                      {String(b.year).slice(2)}
                    </>
                  );
                  const label = b.year + " BS, " + b.marks + " marks";
                  return b.marks ? (
                    <a
                      key={b.year}
                      aria-label={label}
                      title={label}
                      href={path(c) + "/all/" + b.year}
                    >
                      {contents}
                    </a>
                  ) : (
                    <span key={b.year} aria-label={label}>
                      {contents}
                    </span>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </>
    );
  }
  function reader(c: (typeof chapters)[number]) {
    const topics = syllabus.topics.filter((t) => t.chapter === c.id);
    const current = topics.find((t) => t.id === topic);
    const filter = current?.id;
    const page = catalog.study(c.id, filter);
    const ranked = topics.map((t) => {
      const { past, theory } = catalog.study(c.id, t.id);
      const years = [
        ...new Set(
          past
            .filter((row) => row.type === "board")
            .map((row) => row.year)
            .filter((year) => year != null),
        ),
      ].sort((a, b) => b - a);
      return { t, years, count: past.length, theory };
    });
    if (byExam)
      ranked.sort(
        (a, b) => b.years.length - a.years.length || b.count - a.count,
      );
    const orderControl = (
      <div className="order-choice" aria-label="Topic order" role="group">
        {["Exam priority", "Syllabus order"].map((label, i) => (
          <button
            key={label}
            aria-pressed={byExam === (i === 0)}
            onClick={() => {
              setByExam(i === 0);
              localStorage.topicOrder = i === 0 ? "exam" : "syllabus";
            }}
          >
            {label}
          </button>
        ))}
      </div>
    );
    const serial = (i: number) => String(i + 1).padStart(2, "0");
    const frequency = (n: number) =>
      n === 0
        ? "No board record"
        : n === 1
          ? "1 board year"
          : n + " board years";
    const groups = [
      page.theory,
      page.past.map((r) => r.question),
      page.ospe,
      page.viva,
      page.cases,
      page.revision,
    ];
    const year = catalog.boardSeries(c.id).find((b) => String(b.year) === tab);
    const selected = year ? 1 : groups[Number(tab)]?.length ? Number(tab) : 0;
    const shown = year
      ? year.occurrences.map((r) => r.question)
      : groups[selected];
    const next = chapters[(chapters.indexOf(c) + 1) % chapters.length];
    const index = ranked.findIndex((row) => row.t === current);
    const following = ranked[index + 1]?.t;
    const number = chapters.indexOf(c);
    const { Icon, color } = cards[number];
    const topicPath = (id: string) => path(c) + "/" + id + "/0";
    return (
      <>
        <div className={"chapter-page " + color}>
          <div className="chapter-actions">
            <a href={current ? path(c) : "#/study"}>
              <ArrowLeft />
              {current ? c.title : "All topics"}
            </a>
            <button
              className="control"
              aria-haspopup="dialog"
              onClick={() => {
                const menu = topicMenu.current!;
                menu.showModal();
                const link = menu.querySelector<HTMLElement>(
                  '[aria-current="true"]',
                );
                link?.focus();
                link?.scrollIntoView({ block: "nearest" });
              }}
            >
              <BookOpen /> Topics ({topics.length}) <ChevronDown />
            </button>
            <a href={following ? topicPath(following.id) : path(next)}>
              {!current
                ? "Start chapter"
                : following
                  ? "Next topic"
                  : "Next chapter"}
              <ArrowRight />
            </a>
          </div>
          <div className="reader">
            <dialog
              className="topic-index"
              ref={topicMenu}
              aria-labelledby="topic-title"
              onClick={(e) => {
                if (
                  e.target === e.currentTarget ||
                  (e.target as Element).closest("a")
                )
                  e.currentTarget.close();
              }}
            >
              <div>
                <div className="index-heading">
                  <button
                    className="circle"
                    aria-label="Close topics"
                    onClick={() => topicMenu.current?.close()}
                  >
                    <X />
                  </button>
                  <strong id="topic-title">{c.title}</strong>
                  {orderControl}
                </div>
                <div className="topic-options" role="group" aria-label="Topic">
                  <a href={path(c)} aria-current={!filter && selected === 0}>
                    Chapter overview
                  </a>
                  {ranked.map(({ t, years, theory }, i) => (
                    <a
                      key={t.id}
                      aria-current={filter === t.id}
                      href={topicPath(t.id)}
                    >
                      <strong>
                        {serial(i)}　{t.title}
                      </strong>
                      <span>
                        {theory.length}{" "}
                        {theory.length === 1 ? "question" : "questions"}·{" "}
                        {frequency(years.length)}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </dialog>
            <div className="reading-pane">
              <div className="chapter-head">
                <span className="tile">
                  <Icon />
                </span>
                <div>
                  <span className="eyebrow">
                    Chapter {String(number + 1).padStart(2, "0")} · {c.priority}{" "}
                    priority ·{" "}
                    {current
                      ? "Topic " + serial(index) + " of " + topics.length
                      : topics.length + " topics"}
                  </span>
                  <h1>{current?.title ?? c.title}</h1>
                </div>
              </div>
              <div className="tabs">
                {tabs.map(
                  (s, i) =>
                    i !== 1 &&
                    groups[i].length > 0 && (
                      <a
                        key={s}
                        aria-current={selected === i}
                        href={path(c) + "/" + (filter || "all") + "/" + i}
                      >
                        {s} <span>{groups[i].length}</span>
                      </a>
                    ),
                )}
              </div>
              <div key={hash} className="reading-content">
                {selected === 0 && filter && (
                  <>
                    <div className="book-links">
                      <a href="#/book"><BookOpen /> Tripathi 8e</a>
                      {bookLinks[filter as keyof typeof bookLinks].map(n =>
                        <a key={n} href={"#/book/"+n}>Ch. {n} ↗</a>)}
                    </div>
                    <TopicLesson topic={filter} />
                    <h2>Theory questions</h2>
                  </>
                )}
                {year && (
                  <h2>
                    {year.year} BS · {year.marks} marks
                  </h2>
                )}
                {selected === 1 && !year && <h2>Past questions</h2>}
                {selected === 0 && !filter ? (
                  <>
                    <div className="chapter-order">
                      <h2>Chapter outline</h2>
                      {orderControl}
                    </div>
                    <p className="order-caption">
                      {byExam
                        ? "Ranked by distinct board exam years, then by past question count. Ties follow the syllabus."
                        : "Topics follow the syllabus. The years shown are from past board papers."}
                    </p>
                    {ranked.map(({ t, years, count }, i) => {
                      const items = page.theory.filter(
                        (q) =>
                          q.topics.find((id) =>
                            topics.some((item) => item.id === id),
                          ) === t.id,
                      );
                      return (
                        <section className="outline-row" key={t.id}>
                          <a href={topicPath(t.id)}>
                            <b>{serial(i)}</b>
                            <div>
                              <strong>{t.title}</strong>
                              <small>
                                {frequency(years.length)}
                                {years.length
                                  ? " (" + years.join(", ") + " BS)"
                                  : ""}{" "}
                                · {count} past{" "}
                                {count === 1 ? "question" : "questions"}
                              </small>
                            </div>
                            <ArrowRight />
                          </a>
                          {items.length > 0 && (
                            <details>
                              <summary>
                                <ChevronDown /> {items.length} theory{" "}
                                {items.length === 1 ? "question" : "questions"}
                              </summary>
                              {list(items as Question[], hash + ":" + t.id)}
                            </details>
                          )}
                        </section>
                      );
                    })}
                  </>
                ) : (
                  list(shown as Question[])
                )}
                {current && selected === 0 && (
                  <div className="lesson-nav">
                    <a
                      className="control"
                      href={
                        index > 0 ? topicPath(ranked[index - 1].t.id) : path(c)
                      }
                    >
                      <ArrowLeft />{" "}
                      {index > 0 ? "Previous topic" : "Chapter outline"}
                    </a>
                    <a
                      className="next-lesson control"
                      href={following ? topicPath(following.id) : path(next)}
                    >
                      {following ? "Next topic" : "Next chapter"} ·{" "}
                      {following?.title ?? next.title}
                      <ArrowRight />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
  function revision() {
    const sets = [
      saved,
      difficult,
      reviewed,
      questions.filter((q) => q.kind === "recall").map((q) => q.id),
    ];
    const index = Math.max(
      0,
      ["saved", "difficult", "reviewed", "recall"].indexOf(system),
    );
    return (
      <>
        <h1>Revision</h1>
        <div className="tabs">
          {["Saved", "Difficult", "Reviewed", "Recall"].map((s, i) => (
            <a
              key={s}
              href={"#/revision/" + s.toLowerCase()}
              aria-current={index === i}
            >
              {s} · {sets[i].length}
            </a>
          ))}
        </div>
        {sets[index].length ? (
          list(questions.filter((q) => sets[index].includes(q.id)))
        ) : (
          <p>Use the question controls in Study to build your revision list.</p>
        )}
      </>
    );
  }
  function practicePage() {
    if (system === "browse")
      return (
        <>
          <a className="control" href="#/practice">
            <Timer />
            Timed practice
          </a>
          <h1>Station library</h1>
          {list(practiceStations)}
        </>
      );
    return <Practice />;
  }
  const results = useMemo(() => (term ? catalog.search(term) : null), [term]);
  return (
    <>
      {drawer && (
        <button
          aria-label="Close menu"
          className="veil"
          onClick={() => open(false)}
        />
      )}
      <aside
        id="syllabus"
        className={[drawer ? "opened" : "", collapsed ? "collapsed" : ""].join(
          " ",
        )}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) clear();
        }}
      >
        <a className="brand" href="#/study">
          <span>
            <Pill />
          </span>
          Pharma
        </a>
        <nav>
          {nav.map(([name, I]) => (
            <a
              key={name}
              href={"#/" + name.toLowerCase()}
              aria-current={!term && mode === name.toLowerCase()}
            >
              <I />
              {name}
              {name === "Revision" && <em>{saved.length}</em>}
            </a>
          ))}
        </nav>
        <a href="#/book" aria-current={mode === "book"}><BookOpen />Tripathi chapters</a>
        <div className="sideLabel">Syllabus</div>
        <a href="#/study" aria-current={!group && mode === "study"}>
          <LayoutGrid />
          All topics
        </a>
        {systems.map((s, i) => {
          const I = [FlaskConical, Bone, Brain][i];
          return (
            <details key={s.id} open={group === s}>
              <summary>
                <I />
                {s.title}
                <ChevronDown />
              </summary>
              {chapters
                .filter((c) => c.system === s.id)
                .map((c) => (
                  <a key={c.id} href={path(c)} aria-current={active === c}>
                    {c.title}
                  </a>
                ))}
            </details>
          );
        })}
        {recent && (
          <>
            <div className="sideLabel">Continue studying</div>
            <a className="resume" href={active ? hash : localStorage.resume}>
              <History />
              {recent.title}
            </a>
          </>
        )}
        <a className="progress" href="#/revision/reviewed">
          <div>
            <CheckCheck />
            Study progress
          </div>
          <progress value={reviewed.length} max={questions.length} />
          {reviewed.length} of {questions.length} reviewed
        </a>
      </aside>
      <header>
        <button
          className="circle sidebar-toggle"
          aria-controls="syllabus"
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand sidebar" : "Minimize sidebar"}
          title={collapsed ? "Expand sidebar" : "Minimize sidebar"}
          onClick={() => {
            localStorage.sidebar = collapsed ? "expanded" : "collapsed";
            collapse(!collapsed);
          }}
        >
          {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
        </button>
        <button
          className="mobile"
          aria-label="Open menu"
          onClick={() => open(true)}
        >
          <Menu />
        </button>
        <div className="search">
          <Search />
          <input
            ref={input}
            placeholder="Search drugs, topics or years…"
            aria-label="Search"
            value={query}
            onChange={(e) => {
              search(e.target.value);
            }}
          />
          {query ? (
            <button aria-label="Clear search" onClick={() => search("")}>
              <X />
            </button>
          ) : (
            <kbd>Ctrl K</kbd>
          )}
        </div>
        {mode === "study" && (
          <div className="study-actions" role="group" aria-label="Study tools">
            <RevisionTools />
            <PastQuestions
              key={hash}
              chapter={active?.id}
              topic={
                syllabus.topics.find(
                  (t) => t.chapter === chapter && t.id === topic,
                )?.id
              }
            />
          </div>
        )}
        <button
          aria-label="Toggle theme"
          className="circle"
          onClick={() => setLight(!light)}
        >
          {light ? <Moon /> : <Sun />}
        </button>
        <a
          className="circle"
          href="#/revision/saved"
          onClick={clear}
          aria-label="Saved questions"
        >
          <Bookmark />
        </a>
      </header>
      <main>
        <div hidden={!!term}>
          {mode === "book"
            ? <Suspense fallback="Opening book…"><Book route={system} /></Suspense>
            : mode === "practice"
            ? practicePage()
            : mode === "revision"
              ? revision()
              : active
                ? reader(active)
                : grid()}
        </div>
        {results && (
          <>
            <h1>Search results</h1>
            <div className="tabs">
              {results.topics.slice(0, 8).map((t) => (
                <a
                  key={t.id}
                  onClick={clear}
                  href={
                    path(chapters.find((c) => c.id === t.chapter)!) + "/" + t.id
                  }
                >
                  {t.title}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
            {list(results.questions as Question[], "search")}
          </>
        )}
        <footer>
          Exam preparation only · Clinical scenarios await external review
        </footer>
      </main>
      {top && (
        <button
          className="circle up"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            })
          }
        >
          <ArrowUp />
        </button>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
