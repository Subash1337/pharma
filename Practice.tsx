import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Clock3,
  Shuffle,
  Timer,
} from "lucide-react";
import { catalog, syllabus } from "./study";
import "./practice.css";

type Station = (typeof catalog.playableStations)[number] & {
  durationSeconds?: number;
};
type Session = {
  ids: string[];
  index: number;
  deadline: number;
  drafts: Record<string, string>;
};
const key = "pharma.ospe.v1";
const stations = new Map<string, Station>(
  catalog.playableStations.map((q) => [q.id, q]),
);
const seconds = (id: string) => stations.get(id)!.durationSeconds ?? 120;
const time = (s: number) =>
  [Math.floor(s / 60), s % 60].map((v) => String(v).padStart(2, "0")).join(":");
const chapter = (id: string) => syllabus.chapters.find((c) => c.id === id)!;

function restore(): Session | null {
  try {
    const session: Session = JSON.parse(localStorage.getItem(key) || "null");
    if (
      session?.ids.length &&
      session.ids.every((id) => stations.has(id)) &&
      Number.isInteger(session.index) &&
      session.index >= 0 &&
      session.index <= session.ids.length &&
      Number.isFinite(session.deadline) &&
      session.ids.every((id) => typeof (session.drafts[id] ?? "") === "string")
    )
      return session;
  } catch {
    /* Invalid or unavailable local storage. */
  }
  return null;
}

function Tasks({ station }: { station: Station }) {
  return (
    <ol>
      {station.tasks?.map((task, i) => (
        <li key={i}>
          {task.prompt}
          {task.marks != null && (
            <span className="pr-marks">
              {" "}
              {task.marks} {task.marks === 1 ? "mark" : "marks"}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function Practice() {
  const [session, setSession] = useState(restore);
  const [filter, setFilter] = useState("");
  const [limit, setLimit] = useState(5);
  const [shuffle, setShuffle] = useState(true);
  const [now, setNow] = useState(Date.now);
  const [volatile, setVolatile] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const id = session?.ids[session.index];
  const station = id ? stations.get(id) : undefined;
  const deadline = session?.deadline;

  useEffect(() => {
    if (!session) return;
    try {
      localStorage.setItem(key, JSON.stringify(session));
      setVolatile(false);
    } catch {
      setVolatile(true);
    }
  }, [session]);

  function advance(current: string, end = false) {
    const timestamp = Date.now();
    setNow(timestamp);
    setSession((prev) => {
      // Expiry, visibility changes and the advance button may race.
      if (!prev || prev.ids[prev.index] !== current) return prev;
      const index = end ? prev.ids.length : prev.index + 1;
      const next = prev.ids[index];
      return {
        ...prev,
        index,
        deadline: next ? timestamp + seconds(next) * 1000 : 0,
      };
    });
  }

  useEffect(() => {
    if (!id || deadline === undefined) return;
    function tick() {
      if (document.hidden) return;
      const timestamp = Date.now();
      if (timestamp >= deadline!) advance(id!);
      else setNow(timestamp);
    }
    tick();
    const interval = window.setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("pageshow", tick);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("pageshow", tick);
    };
  }, [id, deadline]);

  useEffect(() => {
    if (session) {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [id, !!session]);

  const available = Array.from(stations.values()).filter(
    (q) =>
      !filter || q.chapter === filter || chapter(q.chapter).system === filter,
  );
  const count = Math.min(limit, available.length);
  function start() {
    const ids = available.map((q) => q.id);
    if (shuffle) {
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
    }
    const startTime = Date.now();
    setNow(startTime);
    setSession({
      ids: ids.slice(0, count),
      index: 0,
      deadline: startTime + seconds(ids[0]) * 1000,
      drafts: {},
    });
  }

  const warning = volatile && (
    <p role="alert">
      Storage unavailable. Keep this page open to retain your draft.
    </p>
  );
  if (!session)
    return (
      <div className="practice">
        <a href="#/practice/browse" className="library">
          Browse untimed stations <ArrowUpRight />
        </a>
        <h1>Practice</h1>
        <section className="pr-panel">
          <h2>
            <Timer aria-hidden="true" /> Timed OSPE
          </h2>
          <p>
            Work through one station at a time. Each station advances
            automatically after two minutes unless it specifies a different
            time.
          </p>
          <label className="pr-label" htmlFor="pr-scope">
            Syllabus
          </label>
          <select
            id="pr-scope"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">All chapters</option>
            {syllabus.systems.map((system) => (
              <optgroup key={system.id} label={system.title}>
                <option value={system.id}>All {system.title}</option>
                {syllabus.chapters
                  .filter((c) => c.system === system.id)
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <fieldset>
            <legend>Stations</legend>
            <div className="pr-options">
              {[...new Set([1, 3, 5, 10, available.length])]
                .filter((n) => n <= available.length)
                .map((n) => (
                  <button
                    key={n}
                    aria-pressed={n === count}
                    onClick={() => setLimit(n)}
                  >
                    {n === available.length ? "All (" + n + ")" : n}
                  </button>
                ))}
            </div>
          </fieldset>
          <label className="pr-shuffle">
            <Shuffle size={17} aria-hidden="true" /> Shuffle order
            <input
              type="checkbox"
              checked={shuffle}
              onChange={(e) => setShuffle(e.target.checked)}
            />
          </label>
          <div className="pr-actions">
            <small>Review your drafts after the session.</small>
            <button className="pr-primary" onClick={start}>
              Start session <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </div>
    );

  const { ids, drafts, index } = session;
  if (station && id) {
    const remaining = Math.max(0, Math.ceil((session.deadline - now) / 1000));
    const draft = drafts[id] ?? "";
    return (
      <div className="practice">
        <div className="pr-head">
          <h1 ref={heading} tabIndex={-1}>
            Station {index + 1} of {ids.length}
          </h1>
          <span
            role="timer"
            aria-label="Time remaining"
            className={"pr-time" + (remaining <= 15 ? " pr-urgent" : "")}
          >
            <Clock3 size={19} aria-hidden="true" />
            {time(remaining)}
          </span>
        </div>
        <progress
          aria-label="Time remaining"
          value={remaining}
          max={seconds(id)}
        />
        <section className="pr-panel" key={id}>
          <h2>{station.prompt}</h2>
          <Tasks station={station} />
          <label className="pr-label" htmlFor="pr-draft">
            Your draft <small>Optional</small>
          </label>
          <textarea
            id="pr-draft"
            rows={5}
            value={draft}
            onChange={(e) => {
              const text = e.currentTarget.value;
              setSession((prev) =>
                prev?.ids[prev.index] === id
                  ? { ...prev, drafts: { ...prev.drafts, [id]: text } }
                  : prev,
              );
            }}
          />
          {warning || (
            <small>Drafts save on this device. Leave blank to skip.</small>
          )}
          <div className="pr-actions">
            {index < ids.length - 1 && (
              <button
                className="pr-end"
                onClick={() => {
                  if (
                    window.confirm(
                      "End this session and review your drafts? Remaining stations will be marked skipped.",
                    )
                  )
                    advance(id, true);
                }}
              >
                End session
              </button>
            )}
            <button className="pr-primary" onClick={() => advance(id)}>
              {index === ids.length - 1
                ? "Review session"
                : draft.trim()
                  ? "Next station"
                  : "Skip station"}{" "}
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </div>
    );
  }
  const attempted = ids.filter((qid) => drafts[qid]?.trim()).length;
  return (
    <div className="practice">
      <h1 ref={heading} tabIndex={-1}>
        Session review
      </h1>
      <p>
        {attempted} attempted · {ids.length - attempted} skipped
      </p>
      {warning}
      {ids.map((qid, i) => {
        const q = stations.get(qid)!;
        const owner = chapter(q.chapter);
        const topic = q.topics.find((t) =>
          syllabus.topics.some((x) => x.id === t && x.chapter === owner.id),
        );
        const attempted = drafts[qid]?.trim();
        return (
          <details key={qid}>
            <summary>
              <span>
                {i + 1}. {owner.title}
              </span>
              <small>{attempted ? "Attempted" : "Skipped"}</small>
              <ChevronDown size={18} />
            </summary>
            <div className="pr-review">
              {q.prompt}
              <Tasks station={q} />
              {attempted && (
                <>
                  <small>Your draft</small>
                  <div className="pr-notes">{drafts[qid]}</div>
                </>
              )}
              <a
                href={`#/study/${owner.system}/${owner.id}/${topic ?? "all"}/2`}
              >
                Open in Study <ArrowUpRight size={16} />
              </a>
            </div>
          </details>
        );
      })}
      <div className="pr-actions">
        <small>A new session replaces this review.</small>
        <button
          className="pr-primary"
          onClick={() => {
            try {
              localStorage.removeItem(key);
            } catch {
              setVolatile(true);
            }
            setSession(null);
            window.scrollTo(0, 0);
          }}
        >
          New session <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
