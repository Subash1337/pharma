import { lazy, Suspense, useState } from "react";
import { BookOpen } from "lucide-react";
import type { Question } from "./study";
import "./answer.css";

const Notes = lazy(() => import("./Notes"));
const Station = lazy(() =>
  import("./Viva").then((m) => ({ default: m.StationAnswer })),
);
import Image from "./StationImage";

export function Exhibit({ id }: { id: string }) {
  const [open, set] = useState(false);
  return (
    <>
      <button
        className="answer-toggle"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? "Hide" : "View"} exhibit
      </button>
      {open && <Image id={id} />}
    </>
  );
}

export default function Answer({ q }: { q: Question }) {
  const [open, set] = useState(false);
  return (
    <div className="answer">
      <button
        className="answer-toggle"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        <BookOpen size={16} />
        {open ? "Hide answer" : "Show answer"}
      </button>
      {open && (
        <div className="answer-body">
          <Suspense fallback="Loading…">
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
      )}
    </div>
  );
}
