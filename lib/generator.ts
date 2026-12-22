import "server-only";
import { z } from "zod";
import { askJson } from "./ai";
import { parseLooseJson, repairLatex } from "./latex-json";
import type { McqQuestion, Question, Subject, Topic, WrittenQuestion } from "./types";

export type Difficulty = "easier" | "standard" | "harder";
export type Kind = "mcq" | "written";

const RULES = `You write original exam-style practice questions for Cambridge International AS & A Level students.

Rules:
- Write a new question. Never reproduce or closely paraphrase a real past-paper question.
- Stay inside the topic and level given. Choose numbers that give clean answers.
- Solve the question yourself, step by step, before writing anything else. The answer you give must match that working exactly.
- The question must be complete without a diagram.
- Put maths in LaTeX between $ signs, or $$ for display. Escape currency as \\$.
- "solution" is a short worked solution in Markdown.`;

const WRITTEN_RULES = `
- The mark scheme is a list of 1-mark points. M = method, A = accuracy (follows an M mark), B = independent. Use ids like M1, A1, B1, and never repeat an id. For non-mathematical answers, use B points.`;

const MCQ_RULES = `
- Give one correct answer and three wrong ones. Each wrong answer should come from a real mistake students make, and must be clearly wrong, not just less precise.
- Keep all four similar in length and form. Never write "all of these", "none of these" or option letters.
- "solution" explains the correct answer without mentioning option letters.`;

const obj = (properties: Record<string, unknown>) => ({ type: "object", additionalProperties: false, required: Object.keys(properties), properties });
const str = { type: "string" };
const WORKING = { type: "string", description: "Your own full working, done first" };

const WRITTEN_SCHEMA = obj({ working: WORKING, prompt: str, scheme: { type: "array", items: obj({ id: str, type: { type: "string", enum: ["M", "A", "B"] }, description: str }) }, solution: str });
const MCQ_SCHEMA = obj({ working: WORKING, prompt: str, correct: str, wrong: { type: "array", items: str }, solution: str });
const MCQ_CHECK = obj({ working: WORKING, answer: { type: "string", enum: ["A", "B", "C", "D", "none", "several"] } });
const WRITTEN_CHECK = obj({ working: WORKING, solvable: { type: "boolean" }, answers_match: { type: "boolean" }, scheme_correct: { type: "boolean" } });

const WrittenDraft = z.object({
  prompt: z.string().min(10).max(4000),
  scheme: z.array(z.object({ id: z.string().min(1).max(6), type: z.enum(["M", "A", "B"]), description: z.string().min(1).max(600) })).min(2).max(10),
  solution: z.string().min(5).max(6000),
});
const McqDraft = z.object({
  prompt: z.string().min(10).max(2000),
  correct: z.string().trim().min(1).max(300),
  wrong: z.array(z.string().trim().min(1).max(300)).length(3),
  solution: z.string().min(5).max(4000),
});

const ask = async (system: string, before: string, schema: Record<string, unknown>, name: string) => parseLooseJson(await askJson({ system, before, schema, name }));

function brief(subject: Subject, topic: Topic, difficulty: Difficulty, kind: Kind) {
  const level = kind === "mcq"
    ? { easier: "Easier: one step.", standard: "Standard: one or two steps.", harder: "Harder: two or three linked steps." }[difficulty]
    : { easier: "Easier: one or two steps, 3 marks.", standard: "Standard exam difficulty, 4 to 5 marks.", harder: "Harder: several linked steps, 6 to 7 marks." }[difficulty];
  const headings = [...topic.notes.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  const focus = headings[Math.floor(Math.random() * headings.length)];
  const seen = topic.questions.filter((q) => q.kind === kind).map((q) => `- ${q.prompt.replace(/\s+/g, " ").slice(0, 160)}`).join("\n");
  return `Subject: ${subject.name} ${subject.code}, ${subject.paper}\nTopic: ${topic.title} (${topic.blurb})\nFocus on: ${focus}\nDifficulty: ${level}\n\nThe student may already have seen these, so make yours clearly different:\n${seen}\n\nVariety seed: ${Math.floor(Math.random() * 100000)}`;
}

async function writeMcq(context: string): Promise<McqQuestion | null> {
  const d = McqDraft.parse(await ask(RULES + MCQ_RULES, context, MCQ_SCHEMA, "question"));
  const options = [d.correct, ...d.wrong].map(repairLatex);
  if (new Set(options.map((o) => o.replace(/\s+/g, ""))).size !== 4) return null;
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const shuffled = order.map((i) => options[i]) as McqQuestion["options"];
  const answer = order.indexOf(0) as McqQuestion["answer"];
  const prompt = repairLatex(d.prompt);

  // Solve it again without being told the answer. Only keep it if both agree.
  const check = z.object({ answer: z.string() }).parse(await ask(
    "Solve this multiple-choice question yourself, showing full working, then say which option is correct. Answer \"none\" if no option is right and \"several\" if more than one is.",
    `${prompt}\n\n${shuffled.map((o, i) => `${"ABCD"[i]}. ${o}`).join("\n")}`, MCQ_CHECK, "check"));
  if (check.answer !== "ABCD"[answer]) return null;
  return { kind: "mcq", id: `gen-${crypto.randomUUID()}`, marks: 1, prompt, options: shuffled, answer, solution: repairLatex(d.solution) };
}

async function writeWritten(context: string): Promise<WrittenQuestion | null> {
  const d = WrittenDraft.parse(await ask(RULES + WRITTEN_RULES, context, WRITTEN_SCHEMA, "question"));
  const ids = d.scheme.map((p) => p.id.toUpperCase());
  if (new Set(ids).size !== ids.length) return null;
  const prompt = repairLatex(d.prompt);
  const scheme = d.scheme.map((p, i) => ({ id: ids[i], type: p.type, marks: 1, description: repairLatex(p.description) }));
  const solution = repairLatex(d.solution);

  const check = z.object({ solvable: z.boolean(), answers_match: z.boolean(), scheme_correct: z.boolean() }).parse(await ask(
    "You check exam questions before students see them. First solve the question yourself, showing full working, without relying on the solution given. Then compare. solvable: the question is clear, complete and has a definite answer. answers_match: your answer agrees with the worked solution. scheme_correct: every mark point is correct and a full answer could earn every mark. Be strict: if in doubt, say false.",
    `Question:\n${prompt}\n\nMark scheme:\n${scheme.map((p) => `${p.id}: ${p.description}`).join("\n")}\n\nWorked solution:\n${solution}`, WRITTEN_CHECK, "check"));
  if (!check.solvable || !check.answers_match || !check.scheme_correct) return null;
  return { kind: "written", id: `gen-${crypto.randomUUID()}`, marks: scheme.length, prompt, scheme, solution };
}

/** Writes a question, has the AI solve it a second time, and drops it if the two disagree.
 *  Tries once more if there is time left. Returns null when nothing passed. */
export async function generateQuestion(subject: Subject, topic: Topic, difficulty: Difficulty, kind: Kind): Promise<Question | null> {
  const started = Date.now();
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt && Date.now() - started > 22_000) break;
    const context = brief(subject, topic, difficulty, kind);
    try {
      const q = kind === "mcq" ? await writeMcq(context) : await writeWritten(context);
      if (q) return q;
    } catch (err) {
      // A malformed draft is worth one more try. Anything else (no key, busy) is not.
      if (!(err instanceof z.ZodError) && !(err instanceof SyntaxError)) throw err;
    }
  }
  return null;
}
