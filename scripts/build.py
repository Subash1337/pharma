"""Build the offline Phase 1 dataset from pinned originals and reviewed inputs."""
import json
from collections import Counter

from inventory import inventory
from report import render
from master import CURATED, ROOT, read_links, read_master


def load(name):
    return json.loads((CURATED / f"{name}.json").read_text())


def manifest():
    files = load("archive")
    if inventory() != files:
        raise ValueError("Source inventory changed. Reconcile before changing curated/archive.json.")
    for item in files[1:]:
        item["reviewed"] = [1, item["pages"]]
        item["method"] = ("Poppler text, exercise audit and manual adaptation"
                          if item["kind"] == "tripathi" else "Poppler renders and visual transcription")
        if item["id"] in ("ospe2", "revision2"):
            item["alternateOf"] = item["kind"] + "1"
        if item["id"] == "revision3":
            item["overlaps"] = ["revision1", "revision2"]
    return files


def compile_data():
    sources = manifest()
    links = read_links()
    syllabus, questions, papers = read_master(links)
    topics = {t["id"]: t["chapter"] for t in syllabus["topics"]}
    for name in ["ospe", "revision", "tripathi", "practice"]:
        for q in load(name):
            key = q["id"]
            if key in questions:
                raise ValueError(f"Duplicate ID {key}")
            if key in links:
                q["topics"] = links[key]
            q.setdefault("origin", "transcribed" if name == "ospe" else "adapted")
            q.setdefault("relatedIds", [])
            questions[key] = q

    for line in (CURATED / "viva.tsv").read_text().splitlines():
        topic, parent, prompt = line.split("\t")
        key = f"followup-{topic}"
        if key in questions:
            raise ValueError(key)
        questions[key] = dict(id=key, chapter=topics[topic], topics=[topic], prompt=prompt,
                              kind="viva", origin="original", refs=questions[parent]["refs"],
                              relatedIds=[parent])

    history = {}
    for line in (CURATED / "history.txt").read_text().splitlines():
        objective, *records = line.split()
        history[objective] = records
    for q in questions.values():
        q["review"] = "clinical-review" if q["kind"] == "case" or q.get("clinical") else "source-checked"
        if q["chapter"] not in {topics[t] for t in q["topics"]}:
            raise ValueError(f"Missing owning chapter topic: {q['id']}")
        for other in q["relatedIds"]:
            inverse = questions[other]["relatedIds"]
            if q["id"] not in inverse:
                inverse.append(q["id"])

    for obj in syllabus["objectives"]:
        obj["history"] = history.pop(obj["id"], [])
    if history:
        raise ValueError(f"Unknown objectives {list(history)}")

    sets = papers["collections"]
    for chapter in syllabus["chapters"]:
        key = chapter["id"]
        selected = [q for q in questions.values() if any(topics[t] == key for t in q["topics"])]
        revision = [q["id"] for kind in ("recall", "theory", "viva") for q in selected
                    if q["kind"] == kind and q["origin"] not in ("mock", "forecast")]
        sets.append(dict(id=f"revision-{key}", chapter=key, kind="revision", questionIds=revision))
    cases = [q["id"] for q in questions.values() if q["kind"] == "case" or q.get("clinical")]
    sets.append(dict(id="cases", title="Cases", kind="case", questionIds=cases))
    playable = [q["id"] for q in questions.values() if q["kind"] == "ospe" and not q["exhibitRequired"]]
    sets.append(dict(id="stations", kind="ospe", questionIds=playable))
    return dict(sources=sources, syllabus=syllabus, questions=list(questions.values()), papers=papers)


def encode(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2, allow_nan=False) + "\n"


if __name__ == "__main__":
    data = compile_data()
    (ROOT / "data").mkdir(exist_ok=True)
    for name, content in data.items():
        (ROOT / "data" / f"{name}.json").write_text(encode(content))
    report = ROOT / "docs/COVERAGE.md"
    header, marker, _ = report.read_text().partition("## Generated inventory\n\n")
    if not marker:
        raise ValueError("Missing generated inventory heading")
    report.write_text(header + marker + render(data))
    print("Questions:", dict(Counter(q["kind"] for q in data["questions"])))
