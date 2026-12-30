import { Fragment } from "react";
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
function Section({ lines }: { lines: string[] }) {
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
                {i > 0 && <b>→</b>}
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
              <Section lines={notes.get(key)!} />
            </details>
          ) : (
            <Section key={key} lines={notes.get(key)!} />
          )),
      )}
    </>
  );
}
