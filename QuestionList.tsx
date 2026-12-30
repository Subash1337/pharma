import Answer, { Exhibit } from "./Answer";
import {
  memo,
  useEffect,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Bookmark,
  Check,
  ChevronDown,
  CircleCheck,
  Copy,
  Flag,
} from "lucide-react";
import { questions, syllabus, papers, type Question } from "./study";
import "./questions.css";

const keys = {
  saved: "pharma.saved.v1",
  difficult: "pharma.difficult.v1",
  reviewed: "pharma.reviewed.v1",
};
type Group = keyof typeof keys;
const valid = new Set<string>(questions.map((q) => q.id));
const changed = "pharma:progress";

function subscribe(update: () => void) {
  window.addEventListener(changed, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(changed, update);
    window.removeEventListener("storage", update);
  };
}

function read(group: Group) {
  try {
    return localStorage.getItem(keys[group]);
  } catch {
    return null;
  }
}

function parse(value: string | null): string[] {
  try {
    const ids = JSON.parse(value || "[]");
    return Array.isArray(ids)
      ? Array.from(new Set<string>(ids.filter((id) => valid.has(id))))
      : [];
  } catch {
    return [];
  }
}

function useGroup(group: Group) {
  const value = useSyncExternalStore(subscribe, () => read(group));
  return useMemo(() => parse(value), [value]);
}

export function useProgress() {
  return {
    saved: useGroup("saved"),
    difficult: useGroup("difficult"),
    reviewed: useGroup("reviewed"),
  };
}

const kinds: Record<string, string> = {
  ospe: "OSPE",
  viva: "Viva",
  case: "Case",
  theory: "Theory",
  recall: "Recall",
};
const origins: Record<string, string> = {
  original: "Practice",
  historical: "Past paper",
  adapted: "Adapted",
  "last-day": "Last day",
  mock: "Mock",
  forecast: "Forecast",
};
const sections: Record<string, number> = {
  theory: 0,
  ospe: 2,
  viva: 3,
  case: 4,
  recall: 5,
};
const actions = [
  { group: "saved", label: "Save", Icon: Bookmark },
  { group: "difficult", label: "Difficult", Icon: Flag },
  { group: "reviewed", label: "Reviewed", Icon: CircleCheck },
] as const;
const topicById = new Map(syllabus.topics.map((t) => [t.id, t]));
const batchSize = 15;

const QuestionRow = memo(function QuestionRow({
  q,
  ...progress
}: { q: Question } & Record<Group, boolean>) {
  const id = useId();
  const [notice, setNotice] = useState("");
  const history = papers.occurrences.filter((r) => r.questionId === q.id);
  const chapter = syllabus.chapters.find((c) => c.id === q.chapter);
  const topic = q.topics
    .map((id) => topicById.get(id))
    .find((t) => t?.chapter === q.chapter);
  const tasks = q.tasks ?? [];
  const copied = notice === "Copied";

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  function toggle(group: Group) {
    const ids = parse(read(group));
    const next = ids.includes(q.id)
      ? ids.filter((x) => x !== q.id)
      : [...ids, q.id];
    try {
      localStorage.setItem(keys[group], JSON.stringify(next));
      window.dispatchEvent(new Event(changed));
    } catch {
      setNotice("Could not save progress. Check browser storage.");
    }
  }

  async function copy() {
    const text = [
      q.prompt,
      ...tasks.map((task, i) => `${i + 1}. ${task.prompt}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Copied");
    } catch {
      setNotice("Clipboard unavailable. Select the text to copy it.");
    }
  }

  return (
    <article className="ql-row" aria-labelledby={id}>
      <div className="ql-meta">
        {history.length ? (
          history.map((row) => (
            <span key={row.id}>
              {row.type === "board"
                ? `${row.year} BS`
                : `Batch ${row.batch} · ${row.block}`}{" "}
              · Q{row.label} ·{" "}
              {row.marks === null ? "Shared marks" : `${row.marks} marks`}
              {row.split.length > 0 && ` (${row.split.join(" + ")})`}
            </span>
          ))
        ) : (
          <span>
            {kinds[q.kind]} · {origins[q.origin] || q.origin}
          </span>
        )}
        {chapter && topic && (
          <a
            href={`#/study/${chapter.system}/${chapter.id}/${topic.id}/${sections[q.kind]}`}
          >
            {topic.title}
          </a>
        )}
      </div>
      <p id={id}>{q.prompt}</p>
      {"exhibitRequired" in q && q.exhibitRequired && <Exhibit id={q.id} />}
      {tasks.length > 0 && (
        <details open={tasks.length <= 2}>
          <summary>
            <ChevronDown size={16} />
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
          </summary>
          <ol>
            {tasks.map((task, i) => (
              <li key={i}>
                {task.prompt}
                {task.marks != null && (
                  <span>
                    {" "}
                    {task.marks} {task.marks === 1 ? "mark" : "marks"}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </details>
      )}
      <Answer q={q} />
      <div className="ql-actions">
        {actions.map(({ group, label, Icon }) => {
          const active = progress[group];
          return (
            <button
              key={group}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(group)}
            >
              <Icon
                size={16}
                fill={active && group !== "reviewed" ? "currentColor" : "none"}
              />
              {group === "saved" ? (
                <span className="ql-label" data-width="Saved">
                  {active ? "Saved" : label}
                </span>
              ) : (
                label
              )}
            </button>
          );
        })}
        <button
          type="button"
          onClick={copy}
          title="Copy question and tasks"
          aria-label="Copy question and tasks"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span className="ql-label" data-width="Copied">
            {copied ? "Copied" : "Copy"}
          </span>
        </button>
      </div>
      <div className={copied ? "ql-announcement" : "ql-note"} role="status">
        {notice}
      </div>
    </article>
  );
});

export default function QuestionList({
  items,
  limits,
  view,
}: {
  items: Question[];
  limits: Map<string, number>;
  view: string;
}) {
  const { saved, difficult, reviewed } = useProgress();
  const flags = useMemo(
    () => ({
      saved: new Set(saved),
      difficult: new Set(difficult),
      reviewed: new Set(reviewed),
    }),
    [saved, difficult, reviewed],
  );
  // Restore expanded batches before the parent restores its scroll position.
  const [expanded, setExpanded] = useState({
    view,
    limit: limits.get(view) ?? batchSize,
  });
  const limit =
    expanded.view === view ? expanded.limit : (limits.get(view) ?? batchSize);
  function showMore() {
    const next = limit + batchSize;
    limits.set(view, next);
    setExpanded({ view, limit: next });
  }
  if (!items.length)
    return <p className="ql-empty">No questions in this selection.</p>;
  return (
    <div className="ql-list">
      {items.slice(0, limit).map((q) => (
        <QuestionRow
          key={q.id}
          q={q}
          saved={flags.saved.has(q.id)}
          difficult={flags.difficult.has(q.id)}
          reviewed={flags.reviewed.has(q.id)}
        />
      ))}
      {limit < items.length && (
        <button type="button" className="ql-more" onClick={showMore}>
          Show {Math.min(batchSize, items.length - limit)} more ·{" "}
          {items.length - limit} remaining
        </button>
      )}
    </div>
  );
}
