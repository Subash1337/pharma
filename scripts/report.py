"""Render the coverage tables from the same linked records consumed by the catalog."""
from collections import Counter


def tables(data):
    syllabus = data["syllabus"]
    questions = data["questions"]
    papers = data["papers"]
    sets = {c["id"]: set(c["questionIds"]) for c in papers["collections"]}
    rows = papers["occurrences"]
    topics = {t["id"]: t for t in syllabus["topics"]}
    qs = Counter(q["kind"] for q in questions)
    yield f'{len(questions)} canonical prompts span {len(topics)} topics, {len(syllabus["drugs"])} indexed drugs and {len(syllabus["aliases"])} aliases.'
    yield (f'There are {qs["theory"]} theory, {qs["viva"]} viva, {qs["ospe"]} OSPE, '
           f'{qs["case"]} case and {qs["recall"]} last-day prompts. '
           f'{len(sets["stations"])} stations are playable and {qs["ospe"] - len(sets["stations"])} await exhibits. '
           f'Cases contains {len(sets["cases"])} IDs including four clinical stations.')
    yield ''
    yield '## Chapter coverage'
    yield ''
    yield ('Study columns count distinct linked IDs, including secondary topic links. '
           'Marks and board frequency use only the owning chapter. Revision reuses existing IDs.')
    yield ''
    yield '| Chapter | Theory | OSPE | Playable | Viva | Cases | Revision | Board papers | Marks | Priority |'
    yield '|---|---:|---:|---:|---:|---:|---:|---:|---:|---|'
    for c in syllabus["chapters"]:
        key = c["id"]
        linked = [q for q in questions if any(topics[t]["chapter"] == key for t in q["topics"])]
        ids = {q["id"] for q in linked}
        board = [r for r in rows if r["chapter"] == key and r["type"] == "board"]
        kinds = Counter(q["kind"] for q in linked)
        cells = [c["title"], kinds["theory"], kinds["ospe"], len(ids & sets["stations"]),
                 kinds["viva"], len(ids & sets["cases"]), len(sets["revision-" + key]),
                 len({r["year"] for r in board}), format(sum(r["marks"] for r in board), "g"),
                 c["priority"]]
        yield "| " + " | ".join(map(str, cells)) + " |"
    yield ''
    yield '## Objective coverage'
    yield ''
    yield ('Every row has a dedicated written and oral prompt with the objective key after '
           '`theory-` and `viva-`. Each listed topic has theory, viva, revision and playable practice. '
           'History identifies assessed aspects, not every clause of a bullet. **Syllabus** means '
           'no direct occurrence assigned. Topic overlap alone never supplies exam history.')
    yield ''
    yield '| Objective | Topic links | Board and internal IDs |'
    yield '|---|---|---|'
    for o in syllabus["objectives"]:
        yield f'| {o["id"]} | {", ".join(o["topics"])} | {", ".join(o["history"]) or "Syllabus"} |'


def render(data):
    return "\n".join(tables(data)) + "\n"
