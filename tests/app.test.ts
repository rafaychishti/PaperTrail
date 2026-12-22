import assert from "node:assert/strict";
import { test } from "node:test";
import katex from "katex";
import { safeReturnPath } from "../lib/auth-utils";
import { allQuestions, COUNTS, SUBJECTS } from "../lib/content";
import { parseLooseJson, repairLatex } from "../lib/latex-json";
import { parseMarkerJson } from "../lib/parse-json";
import { pickBalanced } from "../lib/pick";
import { applyRules, schemeFromAi } from "../lib/rules";
import { AttemptSchema, MarkBody } from "../lib/schemas";
import { speak } from "../lib/speak";
import { byTopic, perDay, streak } from "../lib/stats";
import type { Attempt, WrittenQuestion } from "../lib/types";

const written = (id: string) => allQuestions().find((x) => x.question.id === id)!.question as WrittenQuestion;
const ai = (id: string, awarded: number, evidence = "seen") => ({ id, awarded, evidence, reason: "" });

test("question bank is well formed", () => {
  const seen = new Set<string>();
  let count = 0;
  for (const s of SUBJECTS) for (const t of s.topics) for (const q of t.questions) {
    count++;
    assert.ok(!seen.has(q.id), `repeated id ${q.id}`);
    seen.add(q.id);
    if (q.kind === "mcq") { assert.equal(new Set(q.options).size, 4, q.id); continue; }
    assert.equal(q.scheme.reduce((n, p) => n + p.marks, 0), q.marks, `${q.id} marks`);
    const ids = q.scheme.map((p) => p.id);
    assert.equal(new Set(ids).size, ids.length, q.id);
    q.scheme.forEach((p, i) => p.dependsOn?.forEach((d) => assert.ok(ids.indexOf(d) >= 0 && ids.indexOf(d) < i, `${q.id} ${p.id}`)));
    const parts = [...q.prompt.matchAll(/\[(\d)\]/g)].map((m) => Number(m[1]));
    if (parts.length) assert.equal(parts.reduce((a, b) => a + b, 0), q.marks, `${q.id} part marks`);
  }
  assert.equal(count, COUNTS.questions);
});

test("every formula in the notes and questions typesets", () => {
  const strings = SUBJECTS.flatMap((s) => s.topics.flatMap((t) => [t.notes, ...t.summary, ...t.cards.flat(), ...t.questions.flatMap((q) => [q.prompt, q.solution, ...(q.kind === "mcq" ? q.options : q.scheme.map((p) => p.description))])]));
  let n = 0;
  for (const s of strings) {
    const clean = s.replace(/\\\$/g, "");
    assert.equal((clean.match(/\$/g) ?? []).length % 2, 0, `unbalanced $ in: ${s.slice(0, 80)}`);
    for (const m of clean.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g)) { katex.renderToString(m[1] ?? m[2], { throwOnError: true, strict: false }); n++; }
  }
  assert.ok(n > 300);
});

test("rules: full marks pass, accuracy needs method, evidence is required, over-awards are capped", () => {
  const { scheme } = written("quad-w1");
  assert.equal(applyRules(scheme, scheme.map((p) => ai(p.id, 1))).score, 4);
  assert.equal(applyRules(scheme, [ai("B1", 1), ai("M1", 0), ai("A1", 1), ai("B2", 1)]).score, 2);
  assert.equal(applyRules(scheme, [ai("B1", 1, " "), ai("M1", 1), ai("A1", 0), ai("B2", 0)]).score, 1);
  assert.equal(applyRules(scheme, [ai("b1", 9), ai("M1", 1), ai("B2", 1)]).score, 3);
});
test("rules: an accuracy mark needs every method mark it depends on", () => {
  const { scheme } = written("ser-w1");
  assert.equal(applyRules(scheme, scheme.map((p) => ai(p.id, p.id === "M3" ? 0 : 1))).score, 3);
});
test("rules: pasted schemes get default dependencies", () => {
  const points = [{ ...ai("M1", 0, ""), type: "M", max_marks: 1 }, { ...ai("A1", 1), type: "A", max_marks: 1 }];
  assert.equal(applyRules(schemeFromAi(points), points).score, 0);
});

test("marker replies parse with fences or extra text", () => {
  const body = '{"points":[{"id":"M1","awarded":1,"evidence":"x","reason":"ok"}],"summary":"s","next_step":"n","confidence":"odd","reading_issues":""}';
  for (const t of [body, "```json\n" + body + "\n```", `Here:\n${body}\nDone`]) assert.equal(parseMarkerJson(t).confidence, "low");
  assert.throws(() => parseMarkerJson("sorry"));
});
test("under-escaped LaTeX is repaired", () => {
  const o = parseLooseJson('{"a":"$\\frac{1}{2} \\times \\sin x$"}') as { a: string };
  assert.equal(repairLatex(o.a), "$\\frac{1}{2} \\times \\sin x$");
});

test("return paths can't leave the site", () => {
  for (const bad of ["https://evil.test", "//evil.test", "/\\evil.test", "", null]) assert.equal(safeReturnPath(bad, "/progress"), "/progress");
  assert.equal(safeReturnPath("/study"), "/study");
});
test("bad requests are rejected", () => {
  assert.ok(!MarkBody.safeParse({ source: { type: "custom", prompt: " ", schemeText: "x" }, answerText: "a", images: [] }).success);
  assert.ok(!MarkBody.safeParse({ source: { type: "bank", questionId: "quad-w1" }, answerText: "", images: [{ mediaType: "image/svg+xml", data: "AAAA" }] }).success);
});

const attempt = (createdAt: string, score: number, topic = "quadratics"): Attempt => ({ id: crypto.randomUUID(), questionId: "q", subject: "mathematics-9709", topic, kind: "written", mode: "ai", score, maxScore: 4, createdAt });
test("progress numbers", () => {
  const now = new Date(2026, 0, 10, 12);
  const at = (d: number) => new Date(2026, 0, d, 9).toISOString();
  const list = [attempt(at(9), 4), attempt(at(8), 2), attempt(at(8), 1, "functions"), attempt(at(5), 0, "functions")];
  assert.equal(streak(list, now), 2);
  assert.deepEqual(perDay(list, 3, now).map((d) => d.count), [2, 1, 0]);
  assert.deepEqual(byTopic(list).map((t) => [t.topic, t.score, t.max]), [["functions", 1, 8], ["quadratics", 6, 8]]);
  assert.ok(AttemptSchema.safeParse(list[0]).success);
  assert.ok(!AttemptSchema.safeParse({ ...list[0], score: 9 }).success);
});
test("practice sets are balanced, repeatable and never repeat a question", () => {
  const groups = [[1, 2, 3], [4, 5, 6], [7]];
  const a = pickBalanced(groups, 6, 42);
  assert.deepEqual(a, pickBalanced(groups, 6, 42));
  assert.equal(new Set(a).size, 6);
  assert.ok(a.includes(7));
  assert.equal(pickBalanced(groups, 50, 1).length, 7);
});
test("every answer option and flashcard can be read aloud, and options stay distinct", () => {
  assert.equal(speak("$\\tfrac{3}{5}$"), "3 over 5");
  assert.equal(speak("$-2 < x < 7$"), "minus 2 less than x less than 7");
  assert.equal(speak("$\\pm 6$"), "plus or minus 6");
  assert.equal(speak("\\$15"), "$15");
  for (const { question: q } of allQuestions()) if (q.kind === "mcq") {
    const spoken = q.options.map(speak);
    assert.equal(new Set(spoken).size, 4, q.id);
    spoken.forEach((o) => assert.ok(o && !/[\\{}]/.test(o), `${q.id}: ${o}`));
  }
  for (const s of SUBJECTS) for (const t of s.topics) for (const side of t.cards.flat()) assert.ok(!/[\\{}]/.test(speak(side)), side);
});
