import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import { createCatalog } from "./lib/catalog.mjs";
import syllabus from "./data/syllabus.json";
import questions from "./data/questions.json";
import papers from "./data/papers.json";
import "./style.css";

const catalog = createCatalog({ syllabus, questions, papers });
const { chapters, systems } = syllabus;
const route = (c: (typeof chapters)[number]) =>
  "#/study/" + c.system + "/" + c.id;
const sections = [
  "Theory",
  "Past questions",
  "OSPE",
  "Viva",
  "Cases",
  "Revision",
];
type Question = (typeof questions)[number];
function App() {
  const [hash, setHash] = useState(location.hash);
  const [query, search] = useState("");
  const [saved, save] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem("pharma.saved.v1") || "[]"),
  );
  useEffect(() => {
    function navigate() {
      setHash(location.hash);
      search("");
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  const [, mode, , chapter, topic, tab] = hash.split("/");
  const active = chapters.find((c) => c.id === chapter);
  const practice = mode === "practice",
    revision = mode === "revision";
  const current = practice ? "Practice" : revision ? "Revision" : "Study";
  function list(items: Question[]) {
    return items.length ? (
      items.map((q) => {
        const star = saved.includes(q.id);
        const row = papers.occurrences.find((r) => r.questionId === q.id);
        return (
          <article key={q.id}>
            <button
              className="save"
              aria-pressed={star}
              onClick={() => {
                const next = star
                  ? saved.filter((x) => x !== q.id)
                  : [...saved, q.id];
                localStorage.setItem("pharma.saved.v1", JSON.stringify(next));
                save(next);
              }}
            >
              {star ? "Saved" : "Save"}
            </button>
            <small>
              {row
                ? row.paper +
                  " · Q" +
                  row.label +
                  " · " +
                  (row.marks ?? "shared") +
                  " marks " +
                  (row.split.length ? "(" + row.split.join(" + ") + ")" : "")
                : q.kind + " · " + q.origin}
            </small>
            <p>{q.prompt}</p>
            {"exhibitRequired" in q && q.exhibitRequired && (
              <small>Requires the original exhibit</small>
            )}
            {q.tasks && (
              <ol>
                {q.tasks.map((t, i) => (
                  <li key={i}>
                    {t.prompt} {t.marks != null && "(" + t.marks + ")"}
                  </li>
                ))}
              </ol>
            )}
          </article>
        );
      })
    ) : (
      <p>No questions in this selection.</p>
    );
  }
  function reader(c: (typeof chapters)[number]) {
    const topics = syllabus.topics.filter((t) => t.chapter === c.id);
    const filter = topics.find((t) => t.id === topic)?.id;
    const page = catalog.study(c.id, filter);
    const ids = new Set(page.past.map((r) => r.questionId));
    const groups = [
      page.theory,
      page.theory.filter((q) => ids.has(q.id)),
      page.ospe,
      page.viva,
      page.cases,
      page.revision,
    ];
    const year = catalog.boardSeries(c.id).find((b) => String(b.year) === tab);
    const group = year ? 1 : sections.findIndex((_, i) => String(i) === tab);
    const selected = Math.max(group, 0);
    const shown = year
      ? year.occurrences.map((r) => r.question)
      : groups[selected];
    return (
      <>
        <a href="#/study">← All topics</a>
        <h1>{c.title}</h1>
        <select
          aria-label="Topic"
          value={filter || ""}
          onChange={(e) =>
            (location.hash =
              route(c) + "/" + (e.target.value || "all") + "/" + selected)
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
          {sections.map(
            (s, i) =>
              groups[i].length > 0 && (
                <a
                  key={s}
                  aria-current={selected === i ? "page" : undefined}
                  href={route(c) + "/" + (filter || "all") + "/" + i}
                >
                  {s}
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
  function grid() {
    return (
      <>
        <small>IBMS I / Pharmacology</small>
        <h1>All topics</h1>
        {systems.map((system) => (
          <section key={system.id} id={system.id}>
            <h2>{system.title}</h2>
            <div className="grid">
              {chapters
                .filter((c) => c.system === system.id)
                .map((c) => {
                  const bars = catalog.boardSeries(c.id);
                  return (
                    <div className="card" key={c.id}>
                      <div className="stats">
                        <b>{c.priority}</b>
                        {bars.filter((b) => b.marks).length}/8 papers ·{" "}
                        {bars.reduce((a, b) => a + b.marks, 0)} marks
                      </div>
                      <a className="title" href={route(c)}>
                        {c.title}
                      </a>
                      <div className="bars">
                        {bars.map((b) => {
                          const content = (
                            <>
                              <i style={{ height: b.marks ? b.marks * 8 : 3 }}>
                                {b.marks || ""}
                              </i>
                              {String(b.year).slice(-2)}
                            </>
                          );
                          const label = b.year + " BS, " + b.marks + " marks";
                          return b.marks ? (
                            <a
                              key={b.year}
                              aria-label={label}
                              href={route(c) + "/all/" + b.year}
                            >
                              {content}
                            </a>
                          ) : (
                            <span key={b.year} aria-label={label}>
                              {content}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
      </>
    );
  }
  return (
    <>
      <header>
        <strong>
          Pharma<span> / I</span>
        </strong>
        <nav>
          {["Study", "Practice", "Revision"].map((n) => (
            <a
              key={n}
              aria-current={current === n ? "page" : undefined}
              href={"#/" + n.toLowerCase()}
              onClick={() => search("")}
            >
              {n}
            </a>
          ))}
        </nav>
        <input
          type="search"
          aria-label="Search questions"
          placeholder="Search drugs, topics, years…"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </header>
      <main>
        {query.trim() ? (
          <>
            <h1>Search results</h1>
            {list(catalog.search(query).questions as Question[])}
          </>
        ) : practice ? (
          <>
            <small>Self-study · Untimed</small>
            <h1>OSPE practice</h1>
            {list(catalog.playableStations as Question[])}
          </>
        ) : revision ? (
          <>
            <h1>Revision</h1>
            <h2>Saved questions</h2>
            {saved.length ? (
              list(
                saved
                  .map((id) => questions.find((q) => q.id === id)!)
                  .filter(Boolean),
              )
            ) : (
              <p>Save questions in Study to revisit them here.</p>
            )}
            <h2>Last-day recall</h2>
            {list(questions.filter((q) => q.kind === "recall"))}
          </>
        ) : active ? (
          reader(active)
        ) : (
          grid()
        )}
        <footer>
          For exam preparation only. Clinical scenarios await external review.
        </footer>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
