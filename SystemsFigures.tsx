const mint = "var(--mint)";
const muted = "var(--muted)";

function CoxPathway() {
  return (
    <>
      <text x="160" y="18">
        Arachidonic acid
      </text>
      <path
        d="M160 25v37M155 57l5 5 5-5M160 87v12H80v16m160 0V99h-80M75 110l5 5 5-5m150 0 5 5 5-5"
        stroke={muted}
        fill="none"
      />
      <text x="138" y="47" textAnchor="end">
        COX
      </text>
      <path d="M150 39v10m0-5h33" stroke={mint} strokeWidth="3" />
      <text x="191" y="48" fill={mint} textAnchor="start">
        Aspirin
      </text>
      <text x="160" y="81">
        Prostaglandin H₂
      </text>
      <g fill={mint}>
        <text x="80" y="134">
          PGE₂
        </text>
        <text x="240" y="134">
          Thromboxane A₂
        </text>
      </g>
      <text x="80" y="156">
        Pain sensitivity
      </text>
      <text x="240" y="156">
        Platelet clumping
      </text>
    </>
  );
}

function TwitchTrace() {
  return (
    <>
      {[
        [26, 26, 26, 26],
        [46, 32, 21, 12],
      ].map((heights, row) => (
        <g key={row} transform={`translate(0 ${row * 80})`}>
          <text x="14" y="23" textAnchor="start">
            {row ? "Competitive block" : "Phase I block"}
          </text>
          <path d="M15 71H305" stroke={muted} />
          {heights.map((h, i) => (
            <path
              key={i}
              d={`M${50 + i * 70} 71 q6 0 9 -${h} q4 ${h} 19 ${h}`}
              stroke={mint}
              strokeWidth="3"
              fill="none"
            />
          ))}
          <text x="304" y="23" textAnchor="end" fill={mint}>
            {row ? "Fade" : "Equal twitches"}
          </text>
        </g>
      ))}
    </>
  );
}

function FungalCell() {
  return (
    <>
      <circle
        cx="78"
        cy="86"
        r="64"
        fill="none"
        stroke={muted}
        strokeWidth="11"
        strokeDasharray="8 2"
      />
      <circle
        cx="78"
        cy="86"
        r="51"
        fill={mint}
        fillOpacity=".07"
        stroke={mint}
        strokeWidth="5"
      />
      <circle
        cx="73"
        cy="91"
        r="23"
        fill={muted}
        fillOpacity=".2"
        stroke={muted}
      />
      <path
        d="M58 88q9-16 15 0t15 0M58 94q9 16 15 0t15 0"
        fill="none"
        stroke={mint}
        strokeWidth="2"
      />
      <path
        d="M109 30h47M129 82h27M87 106l31 31h38"
        fill="none"
        stroke="var(--text)"
      />
      <g textAnchor="start">
        <text x="164" y="28">
          Glucan wall
        </text>
        <text x="164" y="46" fill={mint}>
          Caspofungin
        </text>
        <text x="164" y="80">
          Membrane sterol
        </text>
        <text x="164" y="98" fill={mint}>
          Amphotericin B
        </text>
        <text x="164" y="135">
          DNA / RNA
        </text>
        <text x="164" y="153" fill={mint}>
          Flucytosine
        </text>
      </g>
    </>
  );
}

function Synapse() {
  return (
    <>
      <path
        d="M48 6v17C-7 60 20 72 69 72s76-12 21-49V6M9 145h35v-16h10v16h37v-16h10v16h32"
        stroke={muted}
        strokeWidth="3"
        fill="none"
      />
      <circle cx="69" cy="50" r="16" fill="none" stroke={mint} />
      {[
        [64, 45],
        [76, 50],
        [64, 56],
        [48, 87],
        [80, 82],
        [68, 103],
        [96, 120],
        [50, 121],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill={mint} />
      ))}
      <path d="M86 49h58M86 82h58M102 136h42" stroke={muted} />
      <g textAnchor="start">
        <text x="152" y="52">
          Storage vesicle
        </text>
        <text x="152" y="86" fill={mint}>
          Acetylcholine
        </text>
        <text x="152" y="140">
          Muscle receptor
        </text>
      </g>
      <text x="69" y="167">
        Muscle fibre
      </text>
    </>
  );
}

const diagrams = {
  nsaids: [
    CoxPathway,
    "Aspirin inhibits COX before the prostaglandin and thromboxane pathways diverge",
    "Aspirin acts upstream of two different responses. Less PGE₂ reduces pain sensitisation, while less platelet thromboxane A₂ reduces aggregation.",
  ],
  blockade: [
    TwitchTrace,
    "Train-of-four response with and without fade",
    "Each peak represents a muscle twitch after one of four equal stimuli. Phase I succinylcholine block typically depresses all four equally. Competitive block progressively reduces twitch height.",
  ],
  antifungals: [
    FungalCell,
    "Fungal cell wall, membrane and nucleic acid targets",
    "Locate each target from the outside in. Caspofungin impairs wall synthesis, amphotericin B binds membrane ergosterol and activated flucytosine disrupts nucleic acid synthesis.",
  ],
  cholinergic: [
    Synapse,
    "Acetylcholine release from a nerve ending onto a muscle fibre",
    "At the motor end plate, a nerve releases acetylcholine from vesicles. It crosses the gap and activates muscle nicotinic receptors (Nm). Acetylcholinesterase rapidly ends the signal.",
  ],
} as const;

export default function SystemsFigures({ topic }: { topic: string }) {
  if (!Object.hasOwn(diagrams, topic)) return null;
  const [Diagram, title, caption] = diagrams[topic as keyof typeof diagrams];
  return (
    <figure style={{ margin: "1rem 0", breakInside: "avoid" }}>
      <svg
        viewBox="0 0 320 175"
        role="img"
        aria-label={title}
        fill="var(--text)"
        fontSize="14"
        fontWeight="650"
        textAnchor="middle"
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          maxWidth: 480,
          margin: "0 auto 12px",
        }}
      >
        <Diagram />
      </svg>
      <figcaption
        style={{
          maxWidth: "65ch",
          margin: ".75rem auto 0",
          color: muted,
          lineHeight: 1.6,
        }}
      >
        {caption}
      </figcaption>
    </figure>
  );
}
