"""Independent acceptance checks against the originals and board fixture."""
import csv
import json
import re
import unittest
from collections import Counter
from pathlib import Path

from scripts.tripathi import audit

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text())


def index(rows):
    return {r["id"]: r for r in rows}


S = load("syllabus")
P = load("papers")
SOURCES = index(load("sources"))
QS = index(load("questions"))
ROWS = index(P["occurrences"])
SETS = index(P["collections"])
TOPICS = index(S["topics"])
CHAPTERS = index(S["chapters"])
MASTER = (ROOT / "sources/IBMS_Master_Import.md").read_text().split("## C · Pharmacology")[1].split("## D ·")[0]
YEARS = [2074, 2075, 2076, 2078, 2079, 2080, 2081, 2082]


class Inventory(unittest.TestCase):
    def test_archive(self):
        self.assertEqual(len(SOURCES), 18)
        self.assertEqual({str(p.relative_to(ROOT)) for p in (ROOT / "sources").rglob("*") if p.is_file()},
                         {s["path"] for s in SOURCES.values()})
        self.assertEqual(sum(s.get("pages", 0) for s in SOURCES.values()), 1228)
        self.assertEqual(len({s["sha256"] for s in SOURCES.values()}), 17)
        self.assertEqual(SOURCES["ospe4"]["duplicateOf"], "ospe3")
        for source in SOURCES.values():
            if source["kind"] != "master":
                self.assertTrue((ROOT / source["reviewLog"]).is_file())
                self.assertEqual(source["reviewed"], [1, source["pages"]])
            for key in ("duplicateOf", "alternateOf"):
                if key in source:
                    self.assertIn(source[key], SOURCES)

    def test_textbook(self):
        self.assertIn("56 cited", audit())
        citations = [ref["exercise"] for q in QS.values() if q["kind"] == "case"
                     for ref in q["refs"] if "exercise" in ref]
        self.assertEqual(len(citations), 56)
        self.assertEqual(len(set(citations)), 56)

    def test_scan_reconciliation(self):
        stations = [q for q in QS.values() if q["kind"] == "ospe" and q["origin"] == "adapted"
                    and q["id"].startswith("ospe-")]
        self.assertEqual(len(stations), 18)
        self.assertEqual(sum(len(q["tasks"]) for q in stations), 45)
        expected = set(range(2, 23)) - {8, 16}
        for source in ("ospe1", "ospe2"):
            pages = [r["page"] for q in stations for r in q["refs"] if r["source"] == source]
            self.assertCountEqual(pages, expected)
        for q in QS.values():
            loc = {(r["source"], r.get("page")) for r in q["refs"]}
            for a, b in [("ospe1", "ospe2"), ("ospe3", "ospe4"), ("revision1", "revision2")]:
                self.assertEqual({p for s, p in loc if s == a}, {p for s, p in loc if s == b}, q["id"])
        for source, span in [("revision1", range(5, 12)), ("revision2", range(5, 12)),
                             ("revision3", range(1, 14))]:
            actual = {r["page"] for q in QS.values() for r in q["refs"] if r["source"] == source}
            self.assertEqual(actual, set(span))

    def test_identity_and_links(self):
        for group in [*S.values(), P["occurrences"], P["collections"], load("questions"), load("sources")]:
            self.assertEqual(len(index(group)), len(group))
        for alias in S["aliases"]:
            owner = index(S[alias["kind"] + "s"])[alias["target"]]
            self.assertIn(alias["title"], owner["aliases"])
        for topic in TOPICS.values():
            self.assertIn(topic["chapter"], CHAPTERS)
            self.assertTrue(set(topic["drugs"]) <= index(S["drugs"]).keys())
        for q in QS.values():
            self.assertIn(q["chapter"], {TOPICS[t]["chapter"] for t in q["topics"]})
            self.assertEqual(len(q["topics"]), len(set(q["topics"])))
            self.assertNotIn(q["id"], q["relatedIds"])
            for other in q["relatedIds"]:
                self.assertIn(q["id"], QS[other]["relatedIds"])
        for c in SETS.values():
            ids = c["questionIds"]
            self.assertTrue(ids and set(ids) <= QS.keys())
            self.assertEqual(len(ids), len(set(ids)))
            if "entries" in c:
                self.assertEqual(ids, [e["questionId"] for e in c["entries"]])

    def test_provenance(self):
        records = set(ROWS) | set(index(S["objectives"])) | set(SETS["last-day"]["questionIds"])
        records.update(e.get("record", e["label"]) for c in SETS.values() for e in c.get("entries", []))
        for q in [*QS.values(), *S["objectives"]]:
            self.assertTrue(q["refs"], q["id"])
            for ref in q["refs"]:
                source = SOURCES[ref["source"]]
                if source["kind"] == "master":
                    self.assertIn(ref["record"], records)
                else:
                    self.assertTrue(1 <= ref["page"] <= source["pages"])
                    if source["kind"] == "tripathi":
                        self.assertTrue(ref["exercise"] and ref["printedPage"])
        for row in ROWS.values():
            self.assertEqual(row["source"], "master")
            self.assertIn({"source": "master", "record": row["id"]}, QS[row["questionId"]]["refs"])

    def test_scope_and_unique_prompts(self):
        seen = {}
        for q in QS.values():
            self.assertTrue(q["prompt"].strip() and q["review"] and q["origin"])
            self.assertIn(q["kind"], {"theory", "case", "ospe", "viva", "recall"})
            parts = [q["prompt"], *(t["prompt"] for t in q.get("tasks", []))]
            key = re.sub(r"\W", "", " ".join(parts).casefold())
            self.assertNotIn(key, seen, q["id"])
            seen[key] = q["id"]
            self.assertNotRegex(" ".join(parts).lower(), r"answer outline|answer structure|\*\*evidence|solution:|answer key|!\[|<img")
        def check(obj):
            if isinstance(obj, dict):
                self.assertFalse({"answer", "rubric", "solution", "image", "asset", "explanation"} & obj.keys())
                for value in obj.values():
                    check(value)
            elif isinstance(obj, list):
                for item in obj:
                    check(item)
        check([list(QS.values()), P, S])
        self.assertEqual({p.name for p in (ROOT / "data").iterdir()},
                         {"sources.json", "syllabus.json", "papers.json", "questions.json"})

    def test_syllabus(self):
        self.assertEqual(Counter(c["system"] for c in CHAPTERS.values()),
                         {"general": 6, "msk": 3, "neuro": 5})
        self.assertEqual(set(index(S["systems"])), {"general", "msk", "neuro"})
        body = MASTER.split("#### SYLLABUS", 1)[1].split("### FORECAST")[0]
        self.assertEqual([o["prompt"] for o in S["objectives"]], re.findall(r"^- (.+)", body, re.M))
        self.assertEqual(len(S["objectives"]), 41)
        self.assertEqual(sum(o["group"] == "Practical" for o in S["objectives"]), 3)
        self.assertEqual({t for o in S["objectives"] for t in o["topics"]}, set(TOPICS))
        self.assertEqual({r for o in S["objectives"] for r in o["history"]}, set(ROWS))
        for o in S["objectives"]:
            self.assertEqual(o["topics"], QS["theory-" + o["id"]]["topics"])
            self.assertTrue(set(QS["viva-" + o["id"]]["topics"]) <= set(o["topics"]))
            for record in o["history"]:
                self.assertTrue(set(QS[ROWS[record]["questionId"]]["topics"]) & set(o["topics"]))

    def test_coverage(self):
        for t, topic in TOPICS.items():
            linked = [q for q in QS.values() if t in q["topics"]]
            self.assertTrue({"theory", "ospe", "viva"} <= {q["kind"] for q in linked}, t)
            self.assertTrue(any(q["id"] in SETS["stations"]["questionIds"] for q in linked), t)
            if t != "analeptics":
                self.assertTrue(any(q["id"] in SETS["cases"]["questionIds"] for q in linked), t)
            rev = SETS["revision-" + topic["chapter"]]["questionIds"]
            self.assertTrue(any(q["id"] in rev for q in linked), t)
        for chapter in CHAPTERS:
            owned = [q for q in QS.values() if q["chapter"] == chapter]
            self.assertTrue({"theory", "case", "viva", "ospe"} <= {q["kind"] for q in owned}, chapter)
            self.assertTrue(any(q["id"] in SETS["stations"]["questionIds"] for q in owned))
        self.assertEqual(SETS["cases"]["questionIds"],
                         [k for k, q in QS.items() if q["kind"] == "case" or q.get("clinical")])

    def test_station_rules(self):
        playable = []
        for q in QS.values():
            if q["kind"] in ("ospe", "case"):
                self.assertTrue(q["tasks"])
                for task in q["tasks"]:
                    self.assertTrue(task["prompt"].strip())
                    if q["origin"] == "original":
                        self.assertIsNone(task["marks"])
                    elif task["marks"] is not None:
                        self.assertGreater(task["marks"], 0)
            if q["kind"] == "ospe":
                self.assertIs(q["exhibitRequired"], bool(q["exhibit"]))
                if not q["exhibitRequired"]:
                    playable.append(q["id"])
        self.assertEqual(playable, SETS["stations"]["questionIds"])
        self.assertNotIn("ospe-atenolol", playable)
        self.assertEqual([t["marks"] for t in QS["ospe-atenolol"]["tasks"]], [0.5] * 4)

    def test_exam_rows(self):
        self.assertEqual(Counter(r["type"] for r in ROWS.values()), {"board": 37, "internal": 22})
        self.assertEqual({r["paper"] for r in ROWS.values() if r["type"] == "internal"},
                         {"44 General", "44 MSK", "44 Neuro", "45 General", "45 MSK", "45 Neuro", "46 MSK"})
        self.assertEqual({k for k, q in QS.items() if q["origin"] == "historical"}, set(ROWS))
        self.assertEqual(len({(r["paper"], r["label"]) for r in ROWS.values()}), 59)
        self.assertEqual(P["sharedMarks"], [{"id": "45-neuro-4", "marks": 5, "members": ["Q374", "Q375"]}])
        for line in re.findall(r"^\| Q\d+ .+", MASTER, re.M):
            key, paper, page, label, marks, topic, original = map(str.strip, line.strip("|").split("|"))
            row = ROWS[key]
            self.assertEqual(row["chapter"], QS[row["questionId"]]["chapter"])
            self.assertEqual((row["citedPage"], row["label"], row["sourceTopic"], row["original"]),
                             (int(page), label, topic, original))
            self.assertEqual(row["paper"], {"2076": "2076/8", "2082": "2082/08"}.get(paper, paper))
            if "shared" in marks:
                self.assertIsNone(row["marks"])
                self.assertEqual(row["sharedGroup"], "45-neuro-4")
            else:
                self.assertEqual(row["marks"], float(marks))
            if "+" in original:
                self.assertGreater(len(row["split"]), 1)
                self.assertEqual(sum(row["split"]), row["marks"])
        for key, year, label, chapter, split in [
            ("Q014", 2082, "9", "antibiotics", [2, 1.5, 1.5]),
            ("Q110", 2079, "10", "autonomic", [4, 1]), ("Q017", 2082, "11b", "autonomic", [])]:
            r = ROWS[key]
            self.assertEqual((r["year"], r["label"], r["chapter"], r["split"]), (year, label, chapter, split))
        self.assertEqual(ROWS["Q017"]["marks"], 2.5)
        self.assertTrue({"atropine", "poisoning"} <= set(QS["Q110"]["topics"]))

    def test_baseline_and_priority(self):
        with (ROOT / "docs/board-marks.csv").open() as f:
            baseline = list(csv.DictReader(f))
        board = [r for r in ROWS.values() if r["type"] == "board"]
        self.assertEqual(sorted({r["year"] for r in board}), YEARS)
        self.assertEqual(sum(r["marks"] for r in board), 160)
        for y in YEARS:
            self.assertEqual(sum(r["marks"] for r in board if r["year"] == y), 20)
        for c, expected in zip(CHAPTERS.values(), baseline, strict=True):
            self.assertEqual(c["title"], expected["chapter"])
            self.assertEqual(c["system"], expected["system"].lower())
            owned = [r for r in board if r["chapter"] == c["id"]]
            for y in YEARS:
                self.assertEqual(sum(r["marks"] for r in owned if r["year"] == y), float(expected[str(y)]))
            self.assertEqual(sum(r["marks"] for r in owned), float(expected["total"]))
            years = {r["year"] for r in owned}
            batches = {r["batch"] for r in ROWS.values() if r["chapter"] == c["id"] and r["type"] == "internal"}
            points = 2 * len(years) + len(years & {2080, 2081, 2082}) + len(batches)
            self.assertEqual(len(years), int(expected["papers"]))
            self.assertEqual(points, c["points"])
            self.assertEqual(c["priority"], expected["priority"])
            self.assertEqual(c["priority"], "First" if points >= 10 else "Next" if points >= 6 else "Reserve")

    def test_collections(self):
        self.assertEqual(len(SETS["last-day"]["questionIds"]), 4)
        forecasts = SETS["forecasts"]["entries"]
        self.assertEqual([e["label"] for e in forecasts], [f"C{i:02}" for i in range(1, 9)])
        mocks = [c for c in SETS.values() if c["kind"] == "mock"]
        self.assertEqual(len(mocks), 6)
        for c in mocks:
            entries = c["entries"]
            self.assertEqual([e["label"] for e in entries], ["8", "9", "10", "11a", "11b"])
            self.assertEqual(sum(e["marks"] for e in entries), 20)
            for e in entries:
                self.assertIn({"source": "master", "record": e["record"]}, QS[e["questionId"]]["refs"])
        for e in forecasts + [e for c in mocks for e in c["entries"]]:
            if e["split"]:
                self.assertEqual(sum(e["split"]), e["marks"])
