import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import questions from "../data/questions.json" with { type: "json" };

const stations = questions.filter((q) => ["ospe", "viva"].includes(q.kind));

test("each OSPE and viva has one answer with reading and at least two points", () => {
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
  for (const [id, chapters, ...points] of rows) {
    assert.match(chapters, /^\d+(, \d+)*( · p\. \d+)?$/, id);
    assert.ok(points.length >= 2 && points.every((p) => p.trim()), id);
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
