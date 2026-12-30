import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import questions from "../data/questions.json" with { type: "json" };

const stations = questions.filter((q) => ["ospe", "viva"].includes(q.kind));

test("each OSPE and viva has one answer with a textbook page and at least three points", () => {
  const rows = readFileSync(
    new URL("../station-notes.txt", import.meta.url),
    "utf8",
  )
    .trim()
    .split("\n")
    .map((line) => line.split("|"));
  assert.deepEqual(
    rows.map(([id]) => id).sort(),
    stations.map((q) => q.id).sort(),
  );
  const audit = readFileSync(
    new URL("../docs/TRIPATHI.md", import.meta.url),
    "utf8",
  );
  const starts = new Map(
    Array.from(
      audit.matchAll(/^\| (\d+) \| [^|]+ \| (\d+) \|/gm),
      ([, chapter, page]) => [Number(chapter), Number(page)],
    ),
  );
  starts.set(72, 995); // First page of the solution appendix.
  for (const [id, chapters, ...points] of rows) {
    assert.match(chapters, /^\d+(, \d+)* · p\. \d+$/, id);
    const [list, page] = chapters.split(" · p. ");
    assert.ok(
      list
        .split(", ")
        .map(Number)
        .some(
          (n) =>
            starts.get(n) <= Number(page) && Number(page) < starts.get(n + 1),
        ),
      id,
    );
    assert.ok(points.length >= 3 && points.every((p) => p.trim()), id);
  }
});

test("each visual station has exactly one exhibit", () => {
  assert.deepEqual(
    readdirSync(new URL("../exhibits/", import.meta.url)).sort(),
    stations
      .filter((q) => q.exhibitRequired)
      .map((q) => q.id + ".jpg")
      .sort(),
  );
});
