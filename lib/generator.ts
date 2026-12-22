import "server-only";
import { z } from "zod";
import { askJson } from "./ai";
import { parseLooseJson, repairLatex } from "./latex-json";
import type { Subject, Topic, WrittenQuestion } from "./types";

const SYSTEM = `You write original exam-style practice questions for Cambridge International AS & A Level students.

Rules:
- Write a new question. Never reproduce or closely paraphrase a real past-paper question.
- Stay inside the topic and level given. Choose numbers that give clean answers.
- Solve the question yourself, step by step, before writing the mark scheme. Check that the answer in the scheme matches your worked solution exactly.
- The mark scheme is a list of 1-mark points. M = method, A = accuracy (follows an M mark), B = independent. Use ids like M1, A1, B1, and never repeat an id. For non-mathematical answers, use B points.
- Put maths in LaTeX between $ signs, or $$ for display. Escape currency as \\$.
- "solution" is a short worked solution in Markdown.`;

const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["solution_check", "prompt", "scheme", "solution"],
  properties: {
    solution_check: { type: "string", description: "Your own full working, done first to confirm the answer" },
    prompt: { type: "string" },
    scheme: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["id", "type", "description"],
        properties: { id: { type: "string" }, type: { type: "string", enum: ["M", "A", "B"] }, description: { type: "string" } },
      },
    },
    solution: { type: "string" },
  },
};

const Generated = z.object({
  prompt: z.string().min(10).max(4000),
  scheme: z.array(z.object({ id: z.string().min(1).max(6), type: z.enum(["M", "A", "B"]), description: z.string().min(1).max(600) })).min(2).max(10),
  solution: z.string().min(5).max(6000),
});

export type Difficulty = "easier" | "standard" | "harder";

export async function generateQuestion(subject: Subject, topic: Topic, difficulty: Difficulty): Promise<WrittenQuestion> {
  const level = { easier: "Easier: one or two steps, 3 marks.", standard: "Standard exam difficulty, 4 to 5 marks.", harder: "Harder: several linked steps, 6 to 7 marks." }[difficulty];
  const before = `Subject: ${subject.name} ${subject.code}, ${subject.paper}\nTopic: ${topic.title} (${topic.blurb})\nDifficulty: ${level}\n\nThe student may already have seen these, so make yours clearly different:\n${topic.questions.filter((q) => q.kind === "written").map((q) => `- ${q.prompt.replace(/\s+/g, " ").slice(0, 220)}`).join("\n")}\n\nVariety seed: ${Math.floor(Math.random() * 100000)}`;
  const q = Generated.parse(parseLooseJson(await askJson({ system: SYSTEM, before, schema: SCHEMA, name: "question" })));
  const ids = q.scheme.map((p) => p.id.toUpperCase());
  if (new Set(ids).size !== ids.length) throw new Error("Repeated mark ids.");
  return {
    kind: "written",
    id: `gen-${crypto.randomUUID()}`,
    marks: q.scheme.length,
    prompt: repairLatex(q.prompt),
    scheme: q.scheme.map((p, i) => ({ id: ids[i], type: p.type, marks: 1, description: repairLatex(p.description) })),
    solution: repairLatex(q.solution),
  };
}
