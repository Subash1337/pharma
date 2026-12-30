import { useState } from "react";
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Pill,
  Search,
  ShieldAlert,
  Activity,
  Cross,
  TriangleAlert,
} from "lucide-react";
import { syllabus } from "./study";
import core from "./answers/core-drugs.txt?raw";
import systems from "./answers/systems-drugs.txt?raw";
import neuro from "./answers/neuro-drugs.txt?raw";
import "./profiles.css";

const topicTitle = (id: string) =>
  syllabus.topics.find((t) => t.id === id)?.title;
const profiles = [core, systems, neuro]
  .flatMap((text) => text.trim().split(/\n+/))
  .map((line) => {
    const [ids, name, group, ...fields] = line.split("|");
    const entry = syllabus.drugs.find(
      (d) => d.title.toLowerCase() === name.toLowerCase(),
    );
    const topics = ids.split(" ");
    const aliases = entry?.aliases ?? [];
    const search = [name, group, ...aliases, ...topics.map(topicTitle)]
      .join(" ")
      .toLowerCase();
    return { topics, name, group, fields, aliases, search, id: entry?.id };
  });
type Profile = (typeof profiles)[number];
const names = new Set(profiles.map((p) => p.name));
const labelFor = (p: Profile) => p.name + " · " + topicTitle(p.topics[0]);
const categories = [
  ["Mechanism of action", Activity],
  ["Uses", Cross],
  ["Adverse effects", TriangleAlert],
  ["Contraindications & precautions", ShieldAlert],
] as const;

function ProfileView({ items }: { items: Profile[] }) {
  return (
    <div
      className={"profile-view" + (items.length > 1 ? " comparing" : "")}
      aria-live="polite"
    >
      <div className="profile-pair">
        {items.map((item) => (
          <div key={labelFor(item)}>
            <strong>{item.name}</strong>
            <small>{item.group}</small>
            {item.aliases.length > 0 && (
              <small>Also called {item.aliases.join(", ")}</small>
            )}
          </div>
        ))}
      </div>
      {categories.map(([label, Icon], index) => (
        <div key={label} className="profile-field">
          <h5>
            <Icon />
            {label}
          </h5>
          <div className="profile-pair">
            {items.map((item) => (
              <div key={labelFor(item)}>
                {items.length > 1 && (
                  <b>
                    {items[0].name === items[1].name
                      ? labelFor(item)
                      : item.name}
                  </b>
                )}
                {item.fields[index]}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DrugProfiles({ topic }: { topic?: string }) {
  const [query, search] = useState("");
  const [chosen, choose] = useState<Profile>();
  const [second, compare] = useState<Profile>();
  const syllabusDrugs =
    syllabus.topics.find((t) => t.id === topic)?.drugs ?? [];
  const rank = (p: Profile) =>
    p.id && syllabusDrugs.includes(p.id)
      ? syllabusDrugs.indexOf(p.id)
      : Infinity;
  const isCore = (p: Profile) => !!p.id && syllabusDrugs.includes(p.id);
  const available = profiles
    .filter((p) => !topic || p.topics.includes(topic))
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = available.filter((p) =>
    terms.every((term) => p.search.includes(term)),
  );
  const first = chosen && matches.includes(chosen) ? chosen : matches[0];
  const other = second && second !== first ? second : undefined;
  const index = matches.indexOf(first);
  const select = (item: Profile) => {
    if (item === other) compare(first);
    choose(item);
  };
  const move = (step: number) =>
    select(matches[(index + step + matches.length) % matches.length]);
  const visible = topic ? matches : [];
  const groups =
    topic && available.some(isCore)
      ? ([
          ["Syllabus drugs", visible.filter(isCore)],
          ["Related examples", visible.filter((p) => !isCore(p))],
        ] as const)
      : ([[topic ? "Study examples" : "", visible]] as const);
  return (
    <div
      className="profiles"
      tabIndex={-1}
      aria-label="Drug profiles"
      role="region"
    >
      <div className="profile-head">
        <h4>
          <Pill /> {topic ? "Drugs to know" : "Drug profiles"}{" "}
          <small>{topic ? available.length : names.size + " names"}</small>
        </h4>
        {available.length > 1 && first && (
          <button
            className="control"
            aria-pressed={!!other}
            onClick={() =>
              compare(
                other
                  ? undefined
                  : (matches.find((p) => p !== first) ??
                      available.find((p) => p !== first)),
              )
            }
          >
            <ArrowLeftRight />
            {other ? "End comparison" : "Compare"}
          </button>
        )}
      </div>
      <small>
        For exam revision. These examples include comparisons and interactions.
        Safety information is selective and awaits clinical review.
      </small>
      {!topic && (
        <label className="profile-search">
          <Search />
          <input
            type="search"
            aria-label="Find a drug"
            placeholder="Drug, alias, class or topic"
            value={query}
            onChange={(e) => {
              search(e.target.value);
              choose(undefined);
              compare(undefined);
            }}
          />
        </label>
      )}
      {!topic && matches.length > 0 && (
        <label className="profile-picker">
          Select a profile · {matches.length} results
          <select
            aria-label="Select a profile"
            value={index}
            onChange={(e) => select(matches[Number(e.target.value)])}
          >
            {matches.map((p, i) => (
              <option key={i} value={i}>
                {labelFor(p)}
              </option>
            ))}
          </select>
        </label>
      )}
      {groups.map(
        ([label, items]) =>
          items.length > 0 && (
            <div className="drug-chips" key={label}>
              {label && <strong>{label}</strong>}
              {items.map((p) => (
                <button
                  key={p.name + p.topics[0]}
                  aria-pressed={first === p}
                  onClick={() => select(p)}
                >
                  {p.name}
                </button>
              ))}
            </div>
          ),
      )}
      {!matches.length ? (
        <p>
          No matching drugs.{" "}
          <button className="control" onClick={() => search("")}>
            Clear search
          </button>
        </p>
      ) : (
        <>
          <div className="profile-tools">
            <button
              aria-label="Previous drug"
              disabled={matches.length < 2}
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <span>
              {index + 1} of {matches.length}
            </span>
            <button
              aria-label="Next drug"
              disabled={matches.length < 2}
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
            {other && (
              <label>
                Compare with
                <select
                  value={available.indexOf(other)}
                  onChange={(e) => compare(available[Number(e.target.value)])}
                >
                  {available.map(
                    (p, i) =>
                      p !== first && (
                        <option key={i} value={i}>
                          {topic ? p.name : labelFor(p)}
                        </option>
                      ),
                  )}
                </select>
              </label>
            )}
          </div>
          {!topic && (
            <div className="profile-links">
              {first.topics.map((id) => {
                const t = syllabus.topics.find((t) => t.id === id)!;
                const c = syllabus.chapters.find((c) => c.id === t.chapter)!;
                return (
                  <a key={id} href={`#/study/${c.system}/${t.chapter}/${id}/0`}>
                    {t.title} ↗
                  </a>
                );
              })}
            </div>
          )}
          <ProfileView items={other ? [first, other] : [first]} />
        </>
      )}
    </div>
  );
}
