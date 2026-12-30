import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import syllabus from "../data/syllabus.json" with { type: "json" };

const rows = ["core", "systems", "neuro"]
  .flatMap((group) =>
    readFileSync(
      new URL("../answers/" + group + "-drugs.txt", import.meta.url),
      "utf8",
    )
      .trim()
      .split("\n"),
  )
  .map((row) => row.split("|"));

test("all profile fields and topic references are present", () => {
  const ids = new Set(syllabus.topics.map((t) => t.id));
  for (const row of rows) {
    assert.equal(row.length, 7, row[1]);
    assert.ok(
      row.every((value) => value.trim().length > 0),
      row[1],
    );
    for (const id of row[0].split(" ")) assert.ok(ids.has(id), id);
  }
});

test("each lesson has distinct profiles and covers every named syllabus drug", () => {
  const drugs = new Map(
    syllabus.drugs.map((d) => [d.id, d.title.toLowerCase()]),
  );
  for (const t of syllabus.topics) {
    const entries = rows
      .filter((row) => row[0].split(" ").includes(t.id))
      .map((row) => row[1].toLowerCase());
    assert.ok(entries.length >= 2, t.id);
    assert.equal(entries.length, new Set(entries).size, t.id);
    for (const id of t.drugs)
      assert.ok(entries.includes(drugs.get(id)), t.id + " missing " + id);
  }
});
