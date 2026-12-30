"""Parse the pinned subject C section. No marks fixture or answer sections are inputs."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CURATED = ROOT / "curated"
SYSTEMS = dict(general="General", msk="Musculoskeletal", neuro="Neurosensory")
LABELS = {2076: "2076/8", 2082: "2082/08"}
INTERNAL = {44: "44Th Batch Internal assessments  (1).pdf",
            45: "45th batch Internal assessment.pdf", 46: "46th MSK.pdf"}
# Identical decisions in different sets. Retain exact task variants on each paper.
REUSE = {"mock-01-11b": "Q310", "mock-02-9": "Q015", "mock-02-10": "C05",
         "mock-02-11b": "Q143", "mock-04-8": "Q241", "mock-04-9": "Q142",
         "mock-05-8": "Q045", "mock-05-10": "Q179", "mock-06-11b": "Q374"}
LAST = {"Antibacterials": ("antibacterials", "Q142 Q076 Q046 Q014"),
        "Autonomic and muscle drugs": ("autonomic", "Q110 Q047 Q395"),
        "General and CNS drugs": ("general", "Q108 Q048 Q013 Q015"),
        "Write": ("write", "Q015 Q145")}


def read_links():
    links = {}
    for line in (CURATED / "links.txt").read_text().splitlines():
        key, *topics = line.split()
        if key in links:
            raise ValueError(key)
        links[key] = topics
    return links


def vocabulary():
    chapters, topics, drugs = {}, {}, {}
    for line in (CURATED / "topics.txt").read_text().splitlines():
        if line.startswith("["):
            chapter = line[1:-1]
            chapters[chapter] = dict(id=chapter)
            continue
        key, title, aliases, agents = (line.split("|") + ["", ""])[:4]
        ids = []
        for agent in filter(None, agents.split(",")):
            name, *other = agent.split("=")
            slug = name.lower().replace(" ", "-")
            drug = drugs.setdefault(slug, dict(id=slug, title=name, aliases=[]))
            drug["aliases"] = sorted(set(other + drug["aliases"]))
            ids.append(slug)
        if key in topics:
            raise ValueError(key)
        topics[key] = dict(id=key, chapter=chapter, title=title, drugs=ids,
                           aliases=aliases.split(",") if aliases else [])
    return chapters, topics, drugs


def alias_index(topics, drugs):
    for kind, records in [("topic", topics), ("drug", drugs)]:
        for key, row in records.items():
            for label in row["aliases"]:
                slug = re.sub(r"[^a-z0-9]+", "-", label.lower()).strip("-")
                yield dict(id=f"{kind}-{key}-{slug}", title=label, kind=kind, target=key)


def numeric(value):
    return [float(n) for n in value.split("+")]


def read_master(links):
    text = (ROOT / "sources/IBMS_Master_Import.md").read_text()
    section = text.split("## C · Pharmacology\n")[1].split('\n<a id="subject-d">')[0]
    chapters, topics, drugs = vocabulary()
    titles, objectives, questions, exams, sets = {}, [], {}, [], []
    headings = re.findall(r"^#### Pharmacology / (\w+) / (.+)\n\n\*\*(\w+) · (\d+) points", section, re.M)
    for key, (system, title, priority, points) in zip(chapters, headings, strict=True):
        titles[title] = key
        chapters[key].update(system=system.lower(), title=title, priority=priority, points=int(points))

    def add(key, kind, prompt, origin, chapter=None, related=()):
        ref = dict(source="master", record=key)
        canonical = REUSE.get(key, key)
        if canonical != key:
            target = questions[canonical]
            if target["chapter"] != chapter or links[key] != target["topics"]:
                raise ValueError(f"Review equivalence: {key}")
            target["refs"].append(ref)
        else:
            questions[key] = dict(id=key, prompt=prompt, kind=kind, origin=origin,
                                  chapter=chapter or topics[links[key][0]]["chapter"],
                                  topics=links[key], refs=[ref], relatedIds=list(related))
        return canonical

    # Lines outside the syllabus include a chapter ranking list. Drop it explicitly.
    bullets = []
    for group, body in re.findall(r"^##### (.+?)\n\n((?:- .+\n)+)", section, re.M):
        bullets.extend((group, line[2:]) for line in body.splitlines())
    practical = section.split("### PRACTICAL · Pharmacology")[1].split("### FORECAST")[0]
    bullets.extend(("Practical", s) for s in re.findall(r"^- (.+)", practical, re.M))
    rows = (CURATED / "objectives.tsv").read_text().splitlines()
    for (group, prompt), row in zip(bullets, rows, strict=True):
        key, targets, theory, viva, viva_links = row.split("\t")
        mapped = targets.split()
        ref = dict(source="master", record=key, section=group)
        objectives.append(dict(id=key, prompt=prompt, group=group, topics=mapped, refs=[ref]))
        for kind, content in [("theory", theory), ("viva", viva)]:
            qid = f"{kind}-{key}"
            selected = mapped if kind == "theory" else viva_links.split()
            questions[qid] = dict(id=qid, prompt=content, kind=kind, origin="original",
                                  chapter=topics[selected[0]]["chapter"], topics=selected,
                                  refs=[ref], relatedIds=[] if kind == "theory" else [f"theory-{key}"])

    for match in re.finditer(r"^##### (BOARD|INTERNAL) · (.+)\n((?:\n|\|.*\n)+)", section, re.M):
        kind, title, block = match.groups()
        for line in block.splitlines():
            if not line.startswith("| Q"):
                continue
            key, paper, page, label, marks, topic, original = map(str.strip, line.strip("|").split("|"))
            shared = marks.endswith(" shared")
            split = re.search(r"\(([\d.+]+)\)\.?$", original)
            prompt = original[:split.start()].rstrip() if split else original.split(" Q4a–b share")[0]
            if not prompt.endswith((".", "?")):
                prompt += "."
            qid = add(key, "theory", prompt, "historical", titles[title])
            year = int(paper) if kind == "BOARD" else None
            batch = None if year else int(paper.split()[0])
            exams.append(dict(id=key, questionId=qid, chapter=titles[title], type=kind.lower(),
                              year=year, batch=batch, block=None if year else paper.split()[1],
                              paper=LABELS.get(year, paper), label=label, sourceTopic=topic,
                              marks=None if shared else float(marks), original=original,
                              split=numeric(split[1]) if split else [],
                              sharedGroup="45-neuro-4" if shared else None,
                              source="master", citedFile="pyq.pdf" if year else INTERNAL[batch],
                              citedPage=int(page)))

    def collection(key, kind, entries):
        sets.append(dict(id=key, kind=kind, entries=entries,
                         questionIds=[entry["questionId"] for entry in entries]))

    forecasts = []
    for key, title, marks, prompt in re.findall(
            r"^#### (C\d+) · \w+ · (.+)\n\n\*\*([\d+]+) = 5 marks\*\* — (.+)", section, re.M):
        qid = add(key, "theory", prompt, "forecast", titles[title])
        forecasts.append(dict(label=key, questionId=qid, marks=5, split=numeric(marks)))
    collection("forecasts", "forecast", forecasts)
    for number, block in re.findall(r"^### MOCK (\d+) · Group C · Pharmacology · 20 marks\n([^#]+)", section, re.M):
        entries = []
        for line in block.splitlines():
            if not re.match(r"\| \d", line):
                continue
            label, system, title, prompt, marks = map(str.strip, line.strip("|").split("|"))
            key = f"mock-{number}-{label}"
            qid = add(key, "theory", prompt, "mock", titles[title])
            parts = numeric(marks)
            entries.append(dict(label=label, questionId=qid, record=key, original=prompt,
                                marks=sum(parts), split=parts if len(parts) > 1 else []))
        collection(f"mock-{number}", "mock", entries)
    last = section.split("### LAST DAY")[1]
    recall = []
    for label, prompt in re.findall(r"^\*\*(.+?)\*\* — (.+)", last, re.M):
        slug, related = LAST[label]
        recall.append(add("recall-" + slug, "recall", prompt.split(" · ")[0], "last-day",
                          related=related.split()))
    sets.append(dict(id="last-day", kind="recall", questionIds=recall))
    syllabus = dict(systems=[dict(id=k, title=v) for k, v in SYSTEMS.items()],
                    chapters=list(chapters.values()), topics=list(topics.values()),
                    drugs=list(drugs.values()), objectives=objectives,
                    aliases=list(alias_index(topics, drugs)))
    return syllabus, questions, dict(occurrences=exams, collections=sets,
                                     sharedMarks=[dict(id="45-neuro-4", marks=5, members=["Q374", "Q375"])])
