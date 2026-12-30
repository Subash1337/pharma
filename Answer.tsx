import { lazy, Suspense, useState } from "react";
import { BookOpen, BookOpenCheck } from "lucide-react";
import type { Question } from "./study";
import "./answer.css";

const Notes = lazy(() => import("./Notes"));
const Lesson = lazy(() =>
  import("./Notes").then((m) => ({ default: m.Lesson })),
);
const Station = lazy(() =>
  import("./Viva").then((m) => ({ default: m.StationAnswer })),
);

export function TopicLesson({ topic }: { topic: string }) {
  return (
    <div className="answer-body lesson" key={topic}>
      <Suspense fallback="Loading topic…">
        <Lesson topic={topic} />
      </Suspense>
    </div>
  );
}

export function AnswerButton({
  open,
  toggle,
}: {
  open: boolean;
  toggle: () => void;
}) {
  const label = open ? "Hide answer" : "Show answer";
  const Icon = open ? BookOpenCheck : BookOpen;
  return (
    <button
      title={label}
      aria-label={label}
      type="button"
      className="answer-toggle"
      aria-expanded={open}
      onClick={toggle}
    >
      <Icon size={18} />
    </button>
  );
}

export function AnswerContent({ q }: { q: Question }) {
  return (
    <div className="answer-body">
      <Suspense fallback="Loading answer…">
        {q.kind === "viva" || q.kind === "ospe" ? (
          <Station id={q.id} />
        ) : (
          <Notes q={q} />
        )}
      </Suspense>
      <small>
        Exam revision only · Verify clinical decisions against current local
        guidance.
      </small>
    </div>
  );
}

export default function Answer({ q }: { q: Question }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="answer">
      <AnswerButton open={open} toggle={() => setOpen(!open)} />
      {open && <AnswerContent q={q} />}
    </div>
  );
}
