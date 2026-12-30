import { createCatalog } from "./lib/catalog.mjs";
import syllabus from "./data/syllabus.json";
import questions from "./data/questions.json";
import papers from "./data/papers.json";
const catalog = createCatalog({ syllabus, questions, papers });
export const practiceStations = questions.filter(q => q.kind === "ospe");
export { catalog, syllabus, questions, papers };
export type Question = (typeof questions)[number];
