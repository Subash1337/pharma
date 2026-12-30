import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import questions from "../data/questions.json" with { type: "json" };
import syllabus from "../data/syllabus.json" with { type: "json" };

function blocks(file) {
  return readFileSync(
    new URL("../answers/" + file + ".txt", import.meta.url),
    "utf8",
  )
    .trim()
    .split(/\n\n+/)
    .map((block) => block.split("\n"));
}
test("every syllabus topic has a unique referenced revision section", () => {
  const topics = [...blocks("topics"), ...blocks("neuro")];
  assert.deepEqual(
    topics.map((t) => t[0]).sort(),
    syllabus.topics.map((t) => t.id).sort(),
  );
  for (const [id, title, reference, ...lines] of topics) {
    assert.ok(title && lines.length >= 3, id);
    assert.match(reference, /^Chs?\./, id);
    for (const line of lines) {
      assert.ok(line.split("|").length <= 2, id);
      assert.ok(!(line.includes("|") && line.includes("→")), id);
    }
  }
  const ids = new Set(topics.map((t) => t[0]));
  for (const q of questions)
    assert.ok(q.topics.length && q.topics.every((t) => ids.has(t)), q.id);
});
test("case reasoning is keyed to each case exactly once", () => {
  const cases = blocks("cases");
  assert.deepEqual(
    cases.map((c) => c[0]).sort(),
    questions
      .filter((q) => q.kind === "case")
      .map((q) => q.id)
      .sort(),
  );
  for (const [id, reference, ...points] of cases) {
    assert.match(reference, /^Chs?\./, id);
    assert.ok(points.length >= 3, id);
  }
});

test("all topics have a recall prompt, explanation and printed page pointer", () => {
  const checks = readFileSync(
    new URL("../answers/recall.txt", import.meta.url),
    "utf8",
  )
    .trim()
    .split("\n")
    .map((row) => row.split("|"));
  assert.deepEqual(
    checks.map(([id]) => id).sort(),
    syllabus.topics.map((t) => t.id).sort(),
  );
  for (const [id, page, question, answer] of checks) {
    assert.match(page, /^\d+(?:[–,] ?\d+)*$/, id);
    assert.match(question, /\?$/, id);
    assert.ok(answer.trim().length > 60, id);
  }
});
