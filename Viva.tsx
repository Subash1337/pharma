import Flow from "./Flow";
import StationImage from "./StationImage";
import { lazy, Suspense, useState } from "react";
import { questions, syllabus } from "./study";
import notes from "./station-notes.txt?raw";
import "./viva.css";

const Notes = lazy(() => import("./Notes"));

const answers = new Map(
  notes
    .trim()
    .split("\n")
    .map((line) => {
      const [key, ...points] = line.split("|");
      return [key, points];
    }),
);
const bank = questions.filter((q) => q.kind === "ospe" || q.kind === "viva");

export function StationAnswer({ id }: { id: string }) {
  const [expanded, setExpanded] = useState(false);
  const [chapters, ...points] = answers.get(id)!;
  const q = bank.find((q) => q.id === id)!;
  const source = q.refs.find((r) => r.source === "revision3") ?? q.refs[0];
  return (
    <>
      <ul>
        {points.map((point) => (
          <li key={point}>
            {point.includes("→") ? <Flow line={point} /> : point}
          </li>
        ))}
      </ul>
      {id === "ospe-receptor-antagonism" && (
        <svg
          viewBox="0 0 350 175"
          className="station-plot"
          role="img"
          aria-label="Morphine alone and with naloxone. A right shift in the second sigmoid shows lower potency at the same maximum response."
        >
          <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M32 22 V143 H338" />
            <path
              strokeDasharray="3 4"
              opacity=".55"
              d="M32 39 H338 M32 89 H224 V143 M132 89 V143"
            />
            <path strokeWidth="3" d="M36 139 C176 139 88 39 228 39 H330" />
            <path
              strokeWidth="3"
              stroke="var(--mint)"
              strokeDasharray="7 3"
              d="M36 139 H128 C268 139 180 39 320 39"
            />
          </g>
          <g fontSize="12" fill="currentColor">
            <text x="49" y="18">
              Morphine
            </text>
            <text x="166" y="18" fill="var(--mint)">
              With naloxone (dashed)
            </text>
            <text x="93" y="165">
              Log morphine concentration
            </text>
            <text transform="translate(18 115) rotate(-90)">Response</text>
          </g>
        </svg>
      )}
      <small>
        Further reading · K. D. Tripathi, Essentials of Medical Pharmacology,
        8e, ch. {chapters}
        {"page" in source && (
          <>
            {" "}
            ·{" "}
            {source.source.startsWith("ospe") ? "OSPE notes" : "Quick Revision"}
            , PDF p. {source.page}
          </>
        )}
      </small>
      <div>
        <button
          type="button"
          className="answer-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Hide topic notes" : "Explore topic notes"}
        </button>
        {expanded && (
          <div className="answer-body">
            <Suspense fallback="Loading…">
              <Notes q={q} />
            </Suspense>
          </div>
        )}
      </div>
    </>
  );
}

export default function Viva() {
  const [kind, setKind] = useState("ospe");
  const [chapter, setChapter] = useState("");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(10);
  const group = bank.filter((q) => q.kind === kind);
  const matched = group.filter(
    (q) =>
      (!chapter || q.chapter === chapter) &&
      [q.prompt, ...q.topics, ...(q.tasks ?? []).map((t) => t.prompt)]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="oral-bank">
      <div className="oral-controls" onChange={() => setLimit(10)}>
        {["ospe", "viva"].map((k) => (
          <button
            className="control"
            key={k}
            aria-pressed={k === kind}
            onClick={() => {
              setKind(k);
              setLimit(10);
              setChapter("");
            }}
          >
            {k === "ospe" ? "OSPE" : "Viva"}
          </button>
        ))}
        <select
          className="control"
          aria-label="Chapter"
          value={chapter}
          onChange={(e) => setChapter(e.target.value)}
        >
          <option value="">All chapters</option>
          {syllabus.chapters
            .filter((c) => group.some((q) => q.chapter === c.id))
            .map((c) => (
              <option value={c.id} key={c.id}>
                {c.title}
              </option>
            ))}
        </select>
        <input
          className="control"
          type="search"
          aria-label="Search questions"
          placeholder="Search questions"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <p aria-live="polite">
        {matched.length} of {group.length} questions · Exam revision only. Check
        clinical decisions against current local guidance.
      </p>
      {matched.slice(0, limit).map((q) => (
        <section key={q.id}>
          <small>
            {syllabus.chapters.find((c) => c.id === q.chapter)?.title}
          </small>
          <p>{q.prompt}</p>
          {q.exhibitRequired && <StationImage id={q.id} />}
          {q.tasks && (
            <ol>
              {q.tasks.map((t) => (
                <li key={t.prompt}>
                  {t.prompt} {t.marks != null && <small>({t.marks})</small>}
                </li>
              ))}
            </ol>
          )}
          <details>
            <summary>Answer points</summary>
            <StationAnswer id={q.id} />
          </details>
        </section>
      ))}
      {matched.length > limit && (
        <button className="control" onClick={() => setLimit(limit + 10)}>
          More questions
        </button>
      )}
    </div>
  );
}
