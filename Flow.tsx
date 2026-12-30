import { Fragment, useState } from "react";
import { ArrowDown, Eye, EyeOff } from "lucide-react";

export default function Flow({
  line,
  practice = false,
}: {
  line: string;
  practice?: boolean;
}) {
  const steps = line.split("→").map((part) => part.trim());
  const [hidden, hide] = useState(false);
  return (
    <div className="pathway">
      {practice && (
        <div className="flow-heading">
          <strong>Step by step</strong>
          <button type="button" onClick={() => hide(!hidden)}>
            {hidden ? <Eye /> : <EyeOff />}
            {hidden ? "Reveal outcome" : "Hide outcome"}
          </button>
        </div>
      )}
      <div className="answer-flow" data-steps={steps.length}>
        {steps.map((part, i) => (
          <Fragment key={i}>
            {i > 0 && <ArrowDown aria-label="leads to" />}
            <span>
              <b aria-hidden="true">{i + 1}</b>
              {hidden && i === steps.length - 1 ? "What happens next?" : part}
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
