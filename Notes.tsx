import { Fragment } from "react";
import { ArrowDown, Brain } from "lucide-react";
import PharmacyPhotos from "./PharmacyPhotos";
import recall from "./answers/recall.txt?raw";
import type { Question } from "./study";
import neuro from "./answers/neuro.txt?raw";
import topics from "./answers/topics.txt?raw";
import cases from "./answers/cases.txt?raw";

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
const notes = parse(topics.trim() + "\n\n" + neuro),
  decisions = parse(cases);
const prompts=new Map(recall.trim().split("\n").map(row=>{
  const [key,page,prompt,reason]=row.split("|");
  return [key,{page,prompt,reason}];
}));

export function Lesson({topic}:{topic:string}) {
  const lines=notes.get(topic);
  if (!lines) return null;
  return <>
    <Section lines={lines} topic={topic}/>
    <PharmacyPhotos topic={topic}/>
    <small>For exam revision. Check clinical decisions against current local guidance.</small>
  </>;
}

function Section({ lines,topic }: { lines: string[];topic?:string }) {
  const exercise=topic && prompts.get(topic);
  const [title, reference, ...body] = lines;
  const rows = body.filter((line) => line.includes("|"));
  return (
    <section>
      <h4>{title}</h4>
      {body
        .filter((line) => line.includes("→"))
        .map((line) => (
          <div className="answer-flow" key={line}>
            {line.split("→").map((part, i) => (
              <Fragment key={i}>
                {i > 0 && <ArrowDown size={21} aria-label="leads to"/>}
                <span>{part}</span>
              </Fragment>
            ))}
          </div>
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
      <ul>
        {body
          .filter((line) => !/[|→]/.test(line))
          .map((line) => (
            <li key={line}>{line}</li>
          ))}
      </ul>
      {exercise && <details className="recall-check">
        <summary><Brain size={19}/>{exercise.prompt}</summary>
        <div>{exercise.reason}</div>
        <small>Tripathi, 8th ed. · pp. {exercise.page}</small>
      </details>}
      <small>
        K. D. Tripathi · Essentials of Medical Pharmacology, 8th ed. ·{" "}
        {reference}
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
