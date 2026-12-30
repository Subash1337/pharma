const mint = "var(--mint)";
const muted = "var(--muted)";
const side = "var(--side)";

function Serotonin() {
  return (
    <>
      <path
        d="M12 8H328V31Q328 57 302 57H38Q12 57 12 31Z"
        fill={mint}
        fillOpacity=".1"
        stroke={mint}
      />
      <text x="170" y="32">
        Presynaptic terminal
      </text>
      <path
        d="M12 168V155Q12 142 25 142H315Q328 142 328 155V168Z"
        fill={muted}
        fillOpacity=".14"
      />
      <path
        d="M54 56V78L48 72M54 78L60 72"
        stroke={mint}
        strokeWidth="2"
        fill="none"
      />
      {[42, 78, 114, 150].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={96 + (i % 2) * 14} r="4.5" fill={mint} />
          <path
            d={`M${x - 9} 132q9 20 18 0`}
            fill="none"
            stroke={muted}
            strokeWidth="5"
          />
        </g>
      ))}
      <text x="122" y="78">
        Serotonin
      </text>
      <path
        d="M234 43V72M258 43V72"
        stroke={mint}
        strokeWidth="11"
        strokeLinecap="round"
      />
      <text x="294" y="52">
        SERT
      </text>
      <path
        d="M246 117V84M240 90L246 84L252 90"
        fill="none"
        stroke={muted}
        strokeDasharray="4 2"
        strokeWidth="2"
      />
      <rect x="222" y="67" width="48" height="10" rx="5" fill="var(--text)" />
      <text x="294" y="77">
        SSRI
      </text>
      <text x="246" y="134">
        Uptake ↓
      </text>
      <text x="170" y="162">
        Receiving cell
      </text>
    </>
  );
}

function SodiumBlock() {
  return (
    <>
      <text x="85" y="22">
        Outside the axon
      </text>
      <text x="245" y="22">
        Na⁺
      </text>
      <path d="M8 57H332M8 94H332" stroke={muted} strokeWidth="3" />
      <rect
        x="8"
        y="59"
        width="324"
        height="33"
        fill={muted}
        fillOpacity=".13"
      />
      <text x="145" y="81">
        Membrane
      </text>
      <circle cx="54" cy="40" r="11" fill={mint} fillOpacity=".2" />
      <text x="54" y="45">
        B
      </text>
      <path
        d="M54 52V114Q54 132 73 132H104L97 126M104 132L97 138M155 132H210Q245 132 245 105"
        fill="none"
        stroke={mint}
        strokeWidth="2"
      />
      <text x="130" y="137" fill={mint}>
        BH⁺
      </text>
      <text x="130" y="163">
        Inside the axon
      </text>
      <rect x="204" y="46" width="26" height="61" rx="9" fill={mint} />
      <rect x="260" y="46" width="26" height="61" rx="9" fill={mint} />
      <path
        d="M245 29V70L238 63M245 70L252 63"
        stroke={muted}
        strokeWidth="2.5"
        fill="none"
      />
      <rect
        x="221"
        y="78"
        width="48"
        height="25"
        rx="10"
        fill={side}
        stroke={mint}
        strokeWidth="2"
      />
      <text x="245" y="96">
        BH⁺
      </text>
    </>
  );
}

function Fluctuations() {
  return (
    <>
      <rect
        x="29"
        y="58"
        width="301"
        height="56"
        rx="4"
        fill={mint}
        fillOpacity=".12"
      />
      <path d="M29 58H330M29 114H330" stroke={muted} strokeDasharray="4 4" />
      <path d="M29 12V146H330" stroke={muted} strokeWidth="1.5" fill="none" />
      <text transform="translate(17 80) rotate(-90)">Drug effect</text>
      <path
        d="M32 140C55 140 49 26 88 26S171 140 204 140S230 79 262 79S297 98 328 117"
        stroke={mint}
        strokeWidth="3"
        fill="none"
      />
      <circle cx="88" cy="26" r="5" fill={mint} />
      <text x="121" y="22" textAnchor="start">
        Peak dyskinesia
      </text>
      <text x="121" y="86" fill={mint}>
        Useful range
      </text>
      <text x="213" y="129">
        Off
      </text>
      <text x="178" y="165">
        Time after dosing →
      </text>
    </>
  );
}

function SeizureClock() {
  return (
    <>
      <circle
        cx="78"
        cy="85"
        r="64"
        fill={mint}
        fillOpacity=".08"
        stroke={mint}
        strokeWidth="3"
      />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d="M78 26V34"
          stroke={mint}
          strokeWidth="2"
          transform={`rotate(${i * 36} 78 85)`}
        />
      ))}
      <text x="78" y="87" fontSize="34" fill={mint}>
        5
      </text>
      <text x="78" y="107">
        minutes
      </text>
      <g textAnchor="start">
        <text x="161" y="38">
          Convulsions persist
        </text>
        <text x="161" y="61" fill={muted}>
          or recur without
        </text>
        <text x="161" y="82" fill={muted}>
          recovery
        </text>
        <path d="M161 98H324" stroke={muted} strokeDasharray="4 4" />
        <text x="161" y="122" fill={mint}>
          Emergency care
        </text>
        <text x="161" y="143">
          Benzodiazepine
        </text>
      </g>
    </>
  );
}

const diagrams = {
  antidepressants: [
    Serotonin,
    "Serotonin reuptake blockade",
    "An SSRI blocks the serotonin transporter (SERT) on the releasing terminal. Serotonin remains available in the cleft for longer, although mood improvement takes time.",
  ],
  local: [
    SodiumBlock,
    "Local anaesthetic access to a sodium channel",
    "The uncharged base (B) diffuses through the axonal membrane. Its protonated form (BH⁺) binds inside the sodium channel and limits the inward current needed for an impulse.",
  ],
  adjuncts: [
    Fluctuations,
    "Levodopa response across two illustrative doses",
    "A high peak can produce involuntary movements. As the effect falls below the useful range, stiffness returns. The second peak illustrates a smoother response within the target range.",
  ],
  status: [
    SeizureClock,
    "Convulsive status emergency threshold",
    "Start timing and protect the person immediately. Continuous convulsions for five minutes or repeated seizures without recovery require emergency treatment. Follow the prescribed rescue plan and call for emergency help.",
  ],
} as const;

export default function NeuroFigures({ topic }: { topic: string }) {
  if (!Object.hasOwn(diagrams, topic)) return null;
  const [Drawing, title, caption] = diagrams[topic as keyof typeof diagrams];
  return (
    <figure style={{ margin: "1rem 0", breakInside: "avoid" }}>
      <svg
        viewBox="0 0 340 174"
        role="img"
        aria-label={title}
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          maxWidth: 480,
          margin: "0 auto",
          fill: "var(--text)",
          fontSize: 15,
          fontWeight: 700,
          textAnchor: "middle",
        }}
      >
        <Drawing />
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
