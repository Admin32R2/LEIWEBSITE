import { TOPICS as ICT_TOPICS, QUESTIONS as ICT_RAW } from "./questions.js";
import { TOPICS as CSC_TOPICS, RAW as CSC_RAW } from "./csc105/questions.js";
import { NOTES as CSC_NOTES } from "./csc105/notes.js";
import { TOPICS as ETHICS_TOPICS, RAW as ETHICS_RAW } from "./ethics/questions.js";
import { TOPICS as ETHF_TOPICS, RAW as ETHF_RAW } from "./ethicsFinals/questions.js";
import { TOPICS as SE2_TOPICS, RAW as SE2_RAW } from "./csc107/questions.js";
import { NOTES as SE2_NOTES } from "./csc107/notes.js";
import { TOPICS as IAS_TOPICS, RAW as IAS_RAW } from "./it107/questions.js";
import { TOPICS as CAF_TOPICS, RAW as CAF_RAW } from "./csc105Finals/questions.js";
import { TOPICS as LIE_TOPICS, RAW as LIE_RAW } from "./lieFinals/questions.js";

// Every question is normalized to:
// { id, subject, topic, text, context?, hint?, choices (first is correct), explain: string[], steps: string[], diagram: id | null }
// context is an optional short primer shown above the question.
// hint is optional and stays hidden until the student asks for it.

export const SUBJECTS = [
  {
    id: "ict",
    name: "ICT Fundamentals",
    short: "ICT",
    topics: ICT_TOPICS,
    notes: null,
    questions: ICT_RAW.map((q) => ({
      id: `ict-${q.id}`,
      subject: "ict",
      topic: q.topic,
      text: q.text,
      choices: q.choices,
      explain: [q.explain],
      steps: [],
      diagram: null,
    })),
  },
  {
    id: "csc105",
    name: "CSC 105 Computer Architecture and Organization",
    short: "CSC 105",
    topics: CSC_TOPICS,
    notes: CSC_NOTES,
    questions: CSC_RAW.map((q, i) => ({
      id: `csc105-${i + 1}`,
      subject: "csc105",
      topic: q.t,
      text: q.q,
      choices: q.c,
      explain: [].concat(q.e),
      steps: q.s ?? [],
      diagram: q.d ?? null,
    })),
  },
  {
    id: "ethics",
    name: "Ethics",
    short: "Ethics",
    topics: ETHICS_TOPICS,
    notes: null,
    questions: ETHICS_RAW.map((q, i) => ({
      id: `ethics-${i + 1}`,
      subject: "ethics",
      topic: q.t,
      text: q.q,
      context: q.x ?? null,
      choices: q.c,
      explain: [].concat(q.e),
      steps: [],
      diagram: null,
    })),
  },
  {
    id: "ethics-finals",
    name: "Ethics Finals",
    short: "Ethics Finals",
    topics: ETHF_TOPICS,
    notes: null,
    questions: ETHF_RAW.map((q, i) => ({
      id: `ethics-finals-${i + 1}`,
      subject: "ethics-finals",
      topic: q.t,
      text: q.q,
      context: q.x ?? null,
      choices: q.c,
      explain: [].concat(q.e),
      steps: [],
      diagram: null,
    })),
  },
  {
    id: "csc107",
    name: "CSC 107 Software Engineering 2",
    short: "CSC 107",
    topics: SE2_TOPICS,
    notes: SE2_NOTES,
    questions: SE2_RAW.map((q, i) => ({
      id: `csc107-${i + 1}`,
      subject: "csc107",
      topic: q.t,
      text: q.q,
      context: q.x ?? null,
      choices: q.c,
      explain: [].concat(q.e),
      steps: [],
      diagram: q.d ?? null,
    })),
  },
  {
    id: "it107",
    name: "IT 107 Information Assurance and Security",
    short: "IT 107",
    topics: IAS_TOPICS,
    notes: null,
    questions: IAS_RAW.map((q, i) => ({
      id: `it107-${i + 1}`,
      subject: "it107",
      topic: q.t,
      text: q.q,
      context: q.x ?? null,
      choices: q.c,
      explain: [].concat(q.e),
      steps: [],
      diagram: null,
    })),
  },
  {
    id: "csc105-finals",
    name: "CSC 105 Finals",
    short: "CSC 105 Finals",
    topics: CAF_TOPICS,
    notes: null,
    questions: CAF_RAW.map((q, i) => ({
      id: `csc105-finals-${i + 1}`,
      subject: "csc105-finals",
      topic: q.t,
      text: q.q,
      context: q.x ?? null,
      hint: q.h ?? null,
      choices: q.c,
      explain: [].concat(q.e),
      steps: q.s ?? [],
      diagram: null,
    })),
  },
  {
    id: "lie-finals",
    name: "LIE Finals",
    short: "LIE Finals",
    topics: LIE_TOPICS,
    notes: null,
    questions: LIE_RAW.map((q, i) => ({
      id: `lie-finals-${i + 1}`,
      subject: "lie-finals",
      topic: q.t,
      text: q.q,
      context: q.x ?? null,
      hint: q.h ?? null,
      choices: q.c,
      explain: [].concat(q.e),
      steps: [],
      diagram: null,
    })),
  },
];

export const getSubject = (id) => SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
export const ALL_QUESTIONS = SUBJECTS.flatMap((s) => s.questions);
