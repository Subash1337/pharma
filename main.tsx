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
import { catalog, syllabus, questions, type Question } from "./study";
import QuestionList, { useProgress } from "./QuestionList";
import "@fontsource-variable/manrope";
import "./style.css";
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
function App() {
  const [hash, setHash] = useState(location.hash);
  const [query, search] = useState("");
  const deferred = useDeferredValue(query.trim());
  const term = query.trim() ? deferred : "";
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
  const gridRef = useRef<HTMLDivElement>(null);
  const cardPositions = useRef(new Map<HTMLElement, number[]>());
  useLayoutEffect(() => {
    const old = previous.current;
    previous.current = { hash, searching };
    if (old.hash !== hash) {
      const backTo = history.state?.pharmaEntry;
      const withinView = (url: string) => {
        const [, area = "study", , id] = url.split("/");
        return area === "study"
          ? id || "grid"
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
            <select
              aria-label="Priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              {["All priorities", "First", "Next", "Reserve"].map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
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
                <span className="tag">{c.priority}</span>
                <ArrowUpRight className="go" />
              </div>
              <a className="title" href={path(c)}>
                {c.title}
              </a>
              <div className="stats">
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
    const filter = topics.find((t) => t.id === topic)?.id;
    const page = catalog.study(c.id, filter);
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
    return (
      <>
        <div className="tools">
          <a href="#/study">
            <ArrowLeft />
            All topics
          </a>
          <a href={path(next)}>
            Next chapter
            <ArrowRight />
          </a>
        </div>
        <h1>{c.title}</h1>
        <select
          aria-label="Topic"
          value={filter || ""}
          onChange={(e) =>
            (location.hash =
              path(c) + "/" + (e.target.value || "all") + "/" + selected)
          }
        >
          <option value="">All chapter topics</option>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
        <div className="tabs">
          {tabs.map(
            (s, i) =>
              groups[i].length > 0 && (
                <a
                  key={s}
                  aria-current={selected === i}
                  href={path(c) + "/" + (filter || "all") + "/" + i}
                >
                  {s} · {groups[i].length}
                </a>
              ),
          )}
        </div>
        {year && (
          <h2>
            {year.year} BS · {year.marks} marks
          </h2>
        )}
        {list(shown as Question[])}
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
          {list(catalog.playableStations as Question[])}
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
        className={drawer ? "opened" : ""}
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
          {mode === "practice"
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
