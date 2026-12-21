/**
 * Phase 2 — AI marking verification.
 * Tests real API calls against p1-quad-01 (quadratics, 4 marks).
 * Run via: npm run test:ai   (uses --env-file=.env.local)
 */
import { markAnswer, provider } from "../lib/marker.ts";
import { isDemo } from "../lib/mode.ts";
import { getQuestion } from "../lib/questions.ts";
import type { MarkResult } from "../lib/types.ts";

const Q = getQuestion("p1-quad-01")!;

// Three test answers for p1-quad-01:
//   "Express 2x² − 12x + 7 in the form a(x+b)²+c; state the minimum value."
// Mark scheme: B1(a=2), M1(complete square b=−3), A1(c=−11, depends M1), B2(min=−11 ft)

const CORRECT = `2x² - 12x + 7
= 2(x² - 6x) + 7
= 2[(x - 3)² - 9] + 7
= 2(x - 3)² - 18 + 7
= 2(x - 3)² - 11
So a = 2, b = -3, c = -11.
Minimum value = -11 (attained when x = 3).`;

// Arithmetic slip: forgot to multiply -9 by 2 → c = -2 instead of -11
// Expected: B1 ✓, M1 ✓ (method correct), A1 ✗ (wrong c), B2 ✓ ft (min = their c = -2)
// Score: 3/4
const SLIP = `2x² - 12x + 7
= 2(x - 3)² - 9 + 7
= 2(x - 3)² - 2
Minimum value = -2.`;

// Wrong answer: drops the leading 2, wrong b and c
// Expected: low score (≤ 1/4)
const WRONG = `2x² - 12x + 7 = (x - 6)² - 29
So the minimum value is -29.`;

function checkStructure(r: MarkResult): string[] {
  const errors: string[] = [];
  if (r.mode !== "ai") errors.push(`mode is "${r.mode}", expected "ai"`);
  if (typeof r.score !== "number") errors.push("score missing");
  if (typeof r.maxScore !== "number") errors.push("maxScore missing");
  if (!Array.isArray(r.points) || r.points.length === 0) errors.push("points array empty");
  if (r.score < 0 || r.score > r.maxScore) errors.push(`score ${r.score} out of range [0, ${r.maxScore}]`);
  if (!r.summary?.trim()) errors.push("summary empty");
  if (!r.nextStep?.trim()) errors.push("nextStep empty");
  for (const p of r.points ?? []) {
    if (!p.id) errors.push("point missing id");
    if (p.awarded < 0 || p.awarded > p.maxMarks) errors.push(`${p.id}: awarded ${p.awarded} out of range [0, ${p.maxMarks}]`);
    if (!p.evidence?.trim()) errors.push(`${p.id}: evidence empty`);
    if (!p.reason?.trim()) errors.push(`${p.id}: reason empty`);
  }
  return errors;
}

function printPoints(r: MarkResult) {
  for (const p of r.points) {
    const tick = p.awarded === p.maxMarks ? "✓" : "✗";
    const adj = p.adjustedByRules ? ` [rules: ${p.adjustedByRules}]` : "";
    const ev = p.evidence.slice(0, 70).replace(/\n/g, " ");
    console.log(`    ${tick} ${p.id} (${p.awarded}/${p.maxMarks}): ${ev}${adj}`);
  }
}

async function runTest(
  name: string,
  answer: string,
  check: (r: MarkResult) => string[],
): Promise<boolean> {
  try {
    const result = await markAnswer({ question: Q, answerText: answer, images: [] });
    const structErrors = checkStructure(result);
    const checkErrors = check(result);
    const failed = [...structErrors, ...checkErrors];
    const score = `${result.score}/${result.maxScore}`;
    const adj = result.ruleAdjustments > 0 ? ` (${result.ruleAdjustments} rule adj)` : "";
    if (failed.length) {
      console.log(`✗ ${name} [${score}${adj}]`);
      for (const f of failed) console.log(`    ${f}`);
    } else {
      console.log(`✓ ${name} [${score}${adj}]`);
    }
    printPoints(result);
    return failed.length === 0;
  } catch (err) {
    const msg = (err as Error).message || String(err);
    if (msg.includes("busy") || msg.includes("rate") || msg.includes("429")) {
      console.log(`⚠ SKIP ${name} — rate limited: ${msg.slice(0, 120)}`);
    } else {
      console.log(`✗ ${name} — API error: ${msg.slice(0, 200)}`);
    }
    return false;
  }
}

async function main() {
  console.log("\nPhase 2 — AI marking verification");
  console.log(`Provider: ${provider()}`);
  console.log(`Demo mode: ${isDemo()}`);

  if (isDemo()) {
    console.error("\nERROR: No AI key loaded — running in demo mode.");
    console.error("Run via: npm run test:ai  (loads .env.local automatically)");
    process.exit(1);
  }

  console.log(`\nQuestion: ${Q.id} — ${Q.topic} (${Q.totalMarks} marks)`);
  console.log(`Scheme: ${Q.markScheme.map((p) => `${p.id}(${p.type})`).join(", ")}\n`);

  let passed = 0;
  let total = 0;

  // 1. Correct answer: all 4 marks
  total++;
  if (
    await runTest(
      "Correct answer earns full marks (expect 4/4)",
      CORRECT,
      (r) => r.score !== 4 ? [`expected 4, got ${r.score}`] : [],
    )
  ) passed++;

  // 2. Arithmetic slip: M awarded, A not, B2 follow-through (expect 3/4)
  total++;
  if (
    await runTest(
      "Arithmetic slip earns M but not A mark (expect 2–3/4)",
      SLIP,
      (r) => {
        const errors: string[] = [];
        if (r.score < 2 || r.score > 3) errors.push(`expected 2–3, got ${r.score}`);
        const m1 = r.points.find((p) => p.id.toLowerCase() === "m1");
        const a1 = r.points.find((p) => p.id.toLowerCase() === "a1");
        if (m1 && m1.awarded === 0) errors.push("M1 should be awarded for correct method");
        if (a1 && a1.awarded > 0) errors.push("A1 should not be awarded when c is wrong");
        return errors;
      },
    )
  ) passed++;

  // 3. Wrong answer: low score
  total++;
  if (
    await runTest(
      "Wrong answer scores low (expect 0–1/4)",
      WRONG,
      (r) => r.score > 1 ? [`expected 0–1, got ${r.score}`] : [],
    )
  ) passed++;

  console.log(`\n${passed}/${total} tests passed`);

  if (passed < total) {
    console.log(
      "\nNote: Score discrepancies may reflect legitimate AI variation.",
      "Re-run once before treating as a defect.",
    );
  }
}

await main();
