import { useState } from "react";

const targets = [
  [
    "Wall",
    "Penicillin",
    "Inhibits the enzymes that cross-link strands of peptidoglycan. Growing cells lose mechanical support and can rupture.",
  ],
  [
    "Membrane",
    "Daptomycin",
    "Disrupts membrane function in susceptible Gram-positive bacteria. Loss of the electrical gradient interferes with essential cell processes.",
  ],
  [
    "Ribosome",
    "Doxycycline",
    "Binds the small (30S) subunit. Aminoacyl-tRNA cannot enter the A site, so the next amino acid cannot join the peptide.",
  ],
  [
    "DNA",
    "Ciprofloxacin",
    "Traps DNA gyrase or topoisomerase IV on cut DNA. Broken strands accumulate and chromosome replication is disrupted.",
  ],
  [
    "Folate",
    "Trimethoprim",
    "Inhibits bacterial dihydrofolate reductase. The cell loses the reduced folate needed to make thymidylate and purines.",
  ],
];

export default function BacterialTargets() {
  const [selected, select] = useState(0);
  const [target, drug, effect] = targets[selected];
  const color = (i: number) =>
    i === selected ? "var(--tone)" : "var(--muted)";
  return (
    <figure className="target-map">
      <figcaption>Where does the drug act?</figcaption>
      <div className="target-layout">
        <svg
          viewBox="0 0 340 220"
          role="img"
          aria-label={"Bacterial cell highlighting " + target}
        >
          <g fill="none" strokeWidth="2">
            <rect
              x="23"
              y="54"
              width="294"
              height="136"
              rx="68"
              stroke={color(0)}
              strokeWidth="8"
            />
            <rect
              x="34"
              y="65"
              width="272"
              height="114"
              rx="57"
              stroke={color(1)}
              strokeWidth="4"
            />
            <g stroke={color(3)} strokeWidth="3">
              <path d="M128 117 C97 55 222 97 189 135 S115 160 136 116 S209 78 186 142 S98 123 146 98 S223 141 169 155 S116 88 167 115 S169 155 148 138" />
            </g>
            <g fill={color(2)}>
              {[
                [76, 104],
                [99, 135],
                [224, 98],
              ].map(([x, y]) => (
                <g key={x} transform={`translate(${x} ${y}) rotate(-25)`}>
                  <ellipse rx="12" ry="8" />
                  <ellipse cy="13" rx="10" ry="4" />
                </g>
              ))}
            </g>
            <g stroke={color(4)}>
              <path d="M214 145 h16 l-5 -5 m5 5 -5 5 M246 145 h16 l-5 -5 m5 5 -5 5" />
              {[207, 239, 271].map((x) => (
                <circle key={x} cx={x} cy="145" r="5" />
              ))}
            </g>
          </g>
          {[
            [55, 30, 55, 62],
            [168, 30, 169, 65],
            [288, 30, 228, 92],
            [141, 215, 152, 152],
            [248, 215, 239, 151],
          ].map(([x, y, u, v], i) => (
            <g key={i} fill={color(i)}>
              <text
                x={x}
                y={y}
                textAnchor="middle"
                fontSize="14"
                fontWeight="750"
              >
                {targets[i][0]}
              </text>
              <path
                stroke={color(i)}
                d={`M${x} ${y < 100 ? y + 5 : y - 15} L${u} ${v}`}
              />
            </g>
          ))}
        </svg>
        <div>
          <div
            className="target-buttons"
            role="group"
            aria-label="Explore a bacterial target"
          >
            {targets.map(([name], i) => (
              <button
                className="control"
                key={name}
                aria-pressed={selected === i}
                onClick={() => select(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <strong>{drug}</strong>
            <br />
            {effect}
          </div>
        </div>
      </div>
    </figure>
  );
}
