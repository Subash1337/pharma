import { Fragment } from "react";
import { ArrowDown } from "lucide-react";

export default function Flow({ line }: { line: string }) {
  return (
    <div className="answer-flow">
      {line.split("→").map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <ArrowDown size={21} aria-label="leads to" />}
          <span>{part.trim()}</span>
        </Fragment>
      ))}
    </div>
  );
}
