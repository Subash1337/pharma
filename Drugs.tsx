import DrugProfiles from "./DrugProfiles";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { choices } from "./drugChoices";
import "./drugs.css";

const cards = Object.entries(choices).flatMap(([group, entries]) =>
  entries.map(([condition, drug, why, caution, pages]) => ({
    group,
    condition,
    drug,
    why,
    caution,
    pages,
    search: [group, condition, drug, why, caution].join(" ").toLowerCase(),
  })),
);

export default function Drugs() {
  const [lookup, setLookup] = useState(true);
  return (
    <>
      <div className="profile-switch">
        <button aria-pressed={lookup} onClick={() => setLookup(true)}>
          Drug profiles
        </button>
        <button aria-pressed={!lookup} onClick={() => setLookup(false)}>
          Drug of choice
        </button>
      </div>
      <div hidden={!lookup}>
        <DrugProfiles />
      </div>
      <div hidden={lookup}>
        <Choices />
      </div>
    </>
  );
}

function Choices() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const terms = query.toLowerCase().trim().split(/\s+/);
  const results = cards.filter(
    (card) =>
      (topic === "All" || topic === card.group) &&
      terms.every((term) => card.search.includes(term)),
  );
  const allOpen = results.every((card) => open.has(card.condition));

  function toggle(keys: string[], hide: boolean) {
    setOpen((previous) => {
      const next = new Set(previous);
      for (const key of keys) {
        if (hide) next.delete(key);
        else next.add(key);
      }
      return next;
    });
  }

  return (
    <div className="drug-review">
      <p>
        Recall a usual choice and explain when it changes. These exam examples
        draw on K. D. Tripathi, <i>Essentials of Medical Pharmacology</i>, 8th
        ed. Page numbers refer to the printed book.
      </p>
      <p>
        For revision only. These notes await clinical review. Check current
        local guidelines, resistance, allergies, age, pregnancy and organ
        function before applying any choice.
      </p>
      <input
        type="search"
        placeholder="Search a condition or drug"
        aria-label="Search drug choices"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="drug-filters">
        {["All", ...Object.keys(choices)].map((name) => (
          <button
            key={name}
            aria-pressed={topic === name}
            onClick={() => setTopic(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="drug-count">
        <span role="status">
          {results.length} of {cards.length} conditions
        </span>
        {results.length ? (
          <button
            onClick={() =>
              toggle(
                results.map((card) => card.condition),
                allOpen,
              )
            }
          >
            {allOpen ? "Hide answers" : "Reveal all shown"}
          </button>
        ) : (
          <button
            onClick={() => {
              setTopic("All");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {results.map(({ group, condition, drug, why, caution, pages }) => {
        const expanded = open.has(condition);
        return (
          <div key={condition} className="drug-row">
            <button
              aria-expanded={expanded}
              onClick={() => toggle([condition], expanded)}
            >
              <span>
                <small>{group}</small>
                {condition}
              </span>
              <ChevronDown size={18} aria-hidden />
            </button>
            {expanded && (
              <div className="drug-detail">
                <strong>{drug}</strong>
                <p>{why}</p>
                <p>
                  <b>Remember</b> · {caution}
                </p>
                <small>
                  Tripathi 8e · {/[–,]/.test(pages) ? "pp." : "p."} {pages}
                </small>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
