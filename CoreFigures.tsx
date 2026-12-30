import type { ReactNode } from "react";

const accent = "var(--mint)";
const ink = "var(--text)";

function Plate({
  title,
  caption,
  children,
}: {
  title: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure style={{ margin: "1em auto", maxWidth: 560 }}>
      <strong>{title}</strong>
      <svg
        role="img"
        aria-label={title + ". " + caption}
        viewBox="0 0 340 180"
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          maxWidth: 520,
          margin: "10px auto",
          fontSize: 13,
          fill: ink,
          fontWeight: 600,
        }}
      >
        {children}
      </svg>
      <figcaption style={{ lineHeight: 1.6 }}>{caption}</figcaption>
    </figure>
  );
}

function Curve({
  fn,
  dashed = false,
}: {
  fn: (x: number) => number;
  dashed?: boolean;
}) {
  const points = Array.from({ length: 121 }, (_, i) =>
    [46 + 2.3 * i, 138 - 108 * fn(i / 120)].join(","),
  );
  return (
    <polyline
      points={points.join(" ")}
      stroke={dashed ? ink : accent}
      fill="none"
      strokeWidth={3}
      strokeDasharray={dashed ? "6 4" : undefined}
    />
  );
}

export default function CoreFigures({ topic }: { topic: string }) {
  switch (topic) {
    case "essential":
      return (
        <Plate
          title="How large is the benefit?"
          caption="Each dot represents one person. Filled circles show events over one year. A reduction from four to three events per 100 people is a 25% relative reduction and a 1 percentage point absolute reduction."
        >
          {[4, 3].map((events, group) => (
            <g key={events} transform={`translate(${22 + 168 * group} 18)`}>
              <text x={63} textAnchor="middle">
                {group ? "Treated" : "Control"} · {events}/100
              </text>
              {Array.from({ length: 100 }, (_, i) => (
                <circle
                  key={i}
                  cx={(i % 10) * 14}
                  cy={18 + Math.floor(i / 10) * 14}
                  r={i < events ? 5.7 : 4.4}
                  fill={i < events ? accent : "none"}
                  stroke={i < events ? accent : ink}
                  opacity={i < events ? 1 : 0.38}
                />
              ))}
            </g>
          ))}
        </Plate>
      );
    case "prescribing":
      return (
        <Plate
          title="Read an oral syringe"
          caption="Practice calculation for a fictional medicine. A strength of 100 mg per 5 mL gives 20 mg per mL. For 60 mg, align the front edge of the plunger with the 3 mL mark."
        >
          <rect
            x="38"
            y="58"
            width="232"
            height="62"
            rx="3"
            fill="none"
            stroke={ink}
            strokeWidth={2}
          />
          <path
            d="M38 78H14V100H38 M270 49V129 M184 89H322 M322 66V112"
            fill="none"
            stroke={ink}
            strokeWidth={4}
          />
          <rect
            x="39"
            y="59"
            width="137"
            height="60"
            fill={accent}
            opacity=".22"
          />
          <rect x="176" y="58" width="10" height="62" fill={accent} />
          {Array.from({ length: 26 }, (_, i) => (
            <g key={i} transform={`translate(${38 + i * 9.2} 120)`}>
              <path d={i % 5 ? "M0 0V-8" : "M0 0V-18"} stroke={ink} />
              {i % 5 === 0 && (
                <text y={20} textAnchor="middle">
                  {i / 5}
                </text>
              )}
            </g>
          ))}
          <text x="176" y="23" textAnchor="middle" fill={accent}>
            60 mg = 3 mL
          </text>
          <path
            d="M176 30V51 M171 45L176 51L181 45"
            fill="none"
            stroke={accent}
            strokeWidth="2"
          />
          <text x="287" y="140">
            mL
          </text>
        </Plate>
      );
    case "disposition":
      return (
        <Plate
          title="First-order elimination"
          caption="The same fraction disappears in each half-life. Starting with 100 mg, the next three half-lives leave 50, 25 and 12.5 mg. The amount removed per interval keeps falling."
        >
          <path d="M46 24V138H327" fill="none" stroke={ink} />
          <text x="46" y="15">
            Amount remaining (mg)
          </text>
          <Curve fn={(x) => 2 ** (-3 * x)} />
          {[100, 50, 25, 12.5].map((mg, i) => (
            <g key={i} transform={`translate(${46 + 92 * i} 138)`}>
              <path
                d={`M0 0V${-1.08 * mg}h${-92 * i}`}
                stroke={ink}
                opacity=".4"
                fill="none"
                strokeDasharray="3 3"
              />
              <text y="17" textAnchor="middle">
                {i}
              </text>
              <circle cy={-1.08 * mg} r="4" fill={accent} />
              <text x={-92 * i - 8} y={4 - 1.08 * mg} textAnchor="end">
                {mg}
              </text>
            </g>
          ))}
          <text x="184" y="176" textAnchor="middle">
            Half-lives elapsed
          </text>
        </Plate>
      );
    case "metabolism":
      return (
        <Plate
          title="Two fates of paracetamol"
          caption="Most paracetamol is conjugated directly at therapeutic exposure. A smaller fraction forms reactive NAPQI. Glutathione normally neutralises it, but depletion leaves liver proteins vulnerable to injury."
        >
          <g textAnchor="middle">
            <rect
              x="104"
              y="2"
              width="132"
              height="30"
              rx="9"
              fill={accent}
              opacity=".14"
            />
            <text x="170" y="22">
              Paracetamol
            </text>
            <path
              d="M170 32V44H82V61 M77 56L82 61L87 56 M170 44H253V61 M248 56L253 61L258 56"
              fill="none"
              stroke={ink}
              strokeWidth="1.5"
            />
            <text x="82" y="80" fill={accent}>
              Major route
            </text>
            <text x="253" y="80" fill={accent}>
              Minor route
            </text>
            <text x="82" y="102">
              Conjugation
            </text>
            <text x="253" y="102">
              CYP oxidation
            </text>
            {[82, 253].map((x) => (
              <path
                key={x}
                transform={`translate(${x} 110)`}
                d="M0 0V16 M-5 11L0 16L5 11"
                stroke={ink}
                strokeWidth="1.5"
                fill="none"
              />
            ))}
            <text x="82" y="145">
              Glucuronide and
            </text>
            <text x="82" y="163">
              sulfate conjugates
            </text>
            <text x="253" y="145">
              NAPQI
            </text>
            <text x="253" y="163">
              (reactive metabolite)
            </text>
          </g>
        </Plate>
      );
    case "response":
      return (
        <Plate
          title="Reversible competitive antagonism"
          caption="The dashed curve shows the agonist with a competitive antagonist. More agonist is needed to reach 50% response, but the maximum remains attainable. The rightward shift indicates reduced apparent potency."
        >
          <path d="M46 23V138H327" fill="none" stroke={ink} />
          <text x="46" y="15">
            Response (%)
          </text>
          <text x="38" y="34" textAnchor="end">
            100
          </text>
          <text x="38" y="88" textAnchor="end">
            50
          </text>
          <path
            d="M46 84H220V138 M146 84V138 M46 30H322"
            stroke={ink}
            opacity=".45"
            fill="none"
            strokeDasharray="3 4"
          />
          <Curve fn={(x) => 1 / (1 + Math.exp(16 * (100 / 276 - x)))} />
          <Curve fn={(x) => 1 / (1 + Math.exp(16 * (174 / 276 - x)))} dashed />
          <path
            d="M155 84H211 M205 78L211 84L205 90"
            stroke={accent}
            strokeWidth="2"
            fill="none"
          />
          <text x="184" y="162" textAnchor="middle">
            Log agonist concentration
          </text>
        </Plate>
      );
    default:
      return null;
  }
}
