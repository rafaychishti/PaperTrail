import type { Question, Subject, Topic, WrittenQuestion } from "../types";
import { coordinateGeometry, functions, quadratics, series } from "./maths-1";
import { circularMeasure, differentiation, integration, trigonometry } from "./maths-2";
import { MATHS_CARDS } from "./maths-cards";
import { MATHS_MORE } from "./maths-more";
import { elasticity, inflation, scarcity } from "./economics";
import { dataRepresentation, databases, logicGates } from "./computing";

/** Adds the extra questions (multiple choice first, then written) and the full flashcard set to a maths topic. */
const extend = (t: Topic): Topic => {
  const questions = [...t.questions, ...(MATHS_MORE[t.slug] ?? [])];
  return {
    ...t,
    questions: [...questions.filter((q) => q.kind === "mcq"), ...questions.filter((q) => q.kind === "written")],
    cards: [...t.cards, ...(MATHS_CARDS[t.slug] ?? [])],
  };
};

/** Every question here is original, written in the style of the syllabus.
 *  To add a topic: write it in a content file and list it below. */
export const SUBJECTS: Subject[] = [
  {
    slug: "mathematics-9709",
    name: "Mathematics",
    code: "9709",
    level: "AS & A Level",
    paper: "Pure Mathematics 1",
    blurb: "All eight Pure Mathematics 1 topics, with worked examples and method-marked questions.",
    icon: "maths",
    topics: [quadratics, functions, series, coordinateGeometry, circularMeasure, trigonometry, differentiation, integration].map(extend),
  },
  {
    slug: "economics-9708",
    name: "Economics",
    code: "9708",
    level: "AS & A Level",
    paper: "AS Level",
    blurb: "Core AS topics: clear definitions, calculations, and answers that explain as well as state.",
    icon: "economics",
    topics: [scarcity, elasticity, inflation],
  },
  {
    slug: "computer-science-9618",
    name: "Computer Science",
    code: "9618",
    level: "AS & A Level",
    paper: "Theory Fundamentals",
    blurb: "Binary, logic and databases, with the working examiners want to see.",
    icon: "computing",
    topics: [dataRepresentation, logicGates, databases],
  },
];

export const getSubject = (slug: string): Subject | undefined => SUBJECTS.find((s) => s.slug === slug);

export function getTopic(subjectSlug: string, topicSlug: string): { subject: Subject; topic: Topic } | undefined {
  const subject = getSubject(subjectSlug);
  const topic = subject?.topics.find((t) => t.slug === topicSlug);
  return subject && topic ? { subject, topic } : undefined;
}

type Located = { subject: Subject; topic: Topic; question: Question };
const byId = new Map<string, Located>();
for (const subject of SUBJECTS) for (const topic of subject.topics) for (const question of topic.questions) byId.set(question.id, { subject, topic, question });

export const findQuestion = (id: string): Located | undefined => byId.get(id);
export const allQuestions = (): Located[] => [...byId.values()];
export const isWritten = (q: Question): q is WrittenQuestion => q.kind === "written";
export const topicsBySection = (s: Subject): [string, Topic[]][] => {
  const map = new Map<string, Topic[]>();
  for (const t of s.topics) map.set(t.section, [...(map.get(t.section) ?? []), t]);
  return [...map];
};
export const totalMarks = (t: Topic) => t.questions.reduce((n, q) => n + q.marks, 0);
export const readingMinutes = (t: Topic) => Math.max(2, Math.round(t.notes.split(/\s+/).length / 160));

export const COUNTS = {
  subjects: SUBJECTS.length,
  topics: SUBJECTS.reduce((n, s) => n + s.topics.length, 0),
  questions: byId.size,
};
