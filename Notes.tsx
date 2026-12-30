import DrugProfiles from "./DrugProfiles";
import { Pill, Route } from "lucide-react";
import CoreFigures from "./CoreFigures";
import SystemsFigures from "./SystemsFigures";
import NeuroFigures from "./NeuroFigures";
import BacterialTargets from "./BacterialTargets";
import Flow from "./Flow";
import { Brain, BookmarkCheck, BookOpen, Layers3 } from "lucide-react";
import PharmacyPhotos from "./PharmacyPhotos";
import recall from "./answers/recall.txt?raw";
import type { Question } from "./study";
import neuro from "./answers/neuro.txt?raw";
import topics from "./answers/topics.txt?raw";
import cases from "./answers/cases.txt?raw";

import core from "./answers/core-guide.txt?raw";
import systems from "./answers/systems-guide.txt?raw";
import nerves from "./answers/neuro-guide.txt?raw";

function parse(text: string) {
  return new Map(
    text
      .trim()
      .split(/\n\n+/)
      .map((block) => {
        const [key, ...lines] = block.split("\n");
        return [key, lines] as const;
      }),
  );
}
const guides = parse(
  [core, systems, nerves].map((text) => text.trim()).join("\n\n"),
);
const notes = parse(topics.trim() + "\n\n" + neuro),
  decisions = parse(cases);
const prompts = new Map(
  recall
    .trim()
    .split("\n")
    .map((row) => {
      const [key, page, prompt, reason] = row.split("|");
      return [key, { page, prompt, reason }];
    }),
);

export function Lesson({ topic }: { topic: string }) {
  const lines = notes.get(topic);
  if (!lines) return null;
  return (
    <>
      <div className="lesson-jumps" role="group" aria-label="Jump to section">
        {(
          [
            [Pill, "Drugs", ".profiles"],
            [Route, "Flowchart", ".pathway"],
            [Layers3, "In depth", ".reasoning"],
            [Brain, "Recall", ".recall-check"],
          ] as const
        ).map(([Icon, label, target]) => (
          <button
            key={target}
            onClick={(e) => {
              const el = e.currentTarget
                .closest(".lesson")
                ?.querySelector<HTMLElement>(target);
              if (!el) return;
              el.tabIndex = -1;
              el.focus({ preventScroll: true });
              el.scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              });
            }}
          >
            <Icon />
            {label}
          </button>
        ))}
      </div>
      <Section lines={lines} topic={topic} lesson />
      <PharmacyPhotos topic={topic} />
      <small>
        For exam revision. Check clinical decisions against current local
        guidance.
      </small>
    </>
  );
}

function Section({
  lines,
  topic,
  lesson,
}: {
  lines: string[];
  topic?: string;
  lesson?: boolean;
}) {
  const exercise = topic && prompts.get(topic);
  const [title, reference, ...body] = lines;
  const rows = body.filter((line) => line.includes("|"));
  const guide = topic && guides.get(topic);
  const bullets = body.filter((line) => !/[|→]/.test(line));
  return (
    <section className="study-note">
      {guide && (
        <div className="must-know">
          <h4>
            <BookmarkCheck /> Must know
          </h4>
          <ol>
            {guide.slice(0, 3).map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ol>
        </div>
      )}
      <h4>{title}</h4>
      {topic && (
        <div className="lesson-figure">
          {topic === "antimicrobials" && <BacterialTargets />}
          <CoreFigures topic={topic} />
          <SystemsFigures topic={topic} />
          <NeuroFigures topic={topic} />
        </div>
      )}
      {body
        .filter((line) => line.includes("→"))
        .map((line) => (
          <Flow practice key={line} line={line} />
        ))}
      {rows.length > 0 && (
        <table>
          <tbody>
            {rows.map((row) => {
              const [label, value] = row.split("|");
              return (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{value}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {bullets.length > 0 && (
        <ul>
          {bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
      {guide && (
        <div className="reasoning">
          <h4>
            <Layers3 /> In depth
          </h4>
          <dl>
            {guide.slice(3).map((row) => {
              const [label, detail] = row.split("|");
              return (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{detail}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      )}
      {lesson && topic && <DrugProfiles topic={topic} />}
      {exercise && (
        <details className="recall-check">
          <summary>
            <Brain size={19} />
            {exercise.prompt}
          </summary>
          <div>{exercise.reason}</div>
          <small>
            Tripathi, 8th ed. · {/[–,]/.test(exercise.page) ? "pp." : "p."}{" "}
            {exercise.page}
          </small>
        </details>
      )}
      <small className="reading-reference">
        <BookOpen /> Further reading · K. D. Tripathi · Essentials of Medical
        Pharmacology, 8th ed. · {reference}
      </small>
    </section>
  );
}
export default function Notes({ q }: { q: Question }) {
  const direct = decisions.get(q.id);
  const keys = [...new Set(q.topics)];
  const targeted: Record<string, string[]> = {
    Q291: ["cancer"],
    Q145: ["dmards"],
    Q242: ["dmards"],
    C05: ["dmards"],
    Q395: ["pancuronium", "reversal"],
    C03: ["blockade", "pancuronium", "reversal"],
    Q208: ["reactions", "prescribing"],
    Q143: ["local"],
    Q017: ["antagonists", "atenolol"],
  };
  return (
    <>
      {direct && (
        <Section lines={["Case reasoning", direct[0], ...direct.slice(1)]} />
      )}
      {(targeted[q.id] ?? keys).map(
        (key) =>
          notes.has(key) &&
          (direct ? (
            <details key={key}>
              <summary>Review · {notes.get(key)![0]}</summary>
              <Section topic={key} lines={notes.get(key)!} />
            </details>
          ) : (
            <Section key={key} topic={key} lines={notes.get(key)!} />
          )),
      )}
    </>
  );
}
