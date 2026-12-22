"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo } from "react";
import Link from "next/link";
import { getQuestion } from "@/lib/questions";
import MarkingDesk from "@/components/MarkingDesk";
import type { MarkResult, SessionResult } from "@/lib/types";

function AIInsightsCard({ results }: { results: SessionResult[] }) {
  const totalScore = results.reduce((s, r) => s + r.result.score, 0);
  const totalMax = results.reduce((s, r) => s + r.result.maxScore, 0);
  const pct = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

  const perfect = results.filter((r) => r.result.score === r.result.maxScore);
  const missed = results.filter((r) => r.result.score < r.result.maxScore);

  let insight = "";
  let next = "";

  if (pct >= 90) {
    insight = "Excellent work! You demonstrated strong mastery across all questions in this session.";
    next = "Try increasing the difficulty or attempting a timed session to push your skills further.";
  } else if (pct >= 70) {
    insight = `Good performance. You scored full marks on ${perfect.length} question${perfect.length !== 1 ? "s" : ""}.${missed.length > 0 ? ` Review the ${missed.length} question${missed.length !== 1 ? "s" : ""} you didn't fully complete.` : ""}`;
    next = "Use 'Fix Mistakes' to re-attempt incorrect questions and consolidate your understanding.";
  } else if (pct >= 40) {
    insight = `You're making progress, but there are gaps to address. ${missed.length} question${missed.length !== 1 ? "s" : ""} need${missed.length === 1 ? "s" : ""} more work.`;
    next = "Review the Study Notes for these topics, then retry the Fix Mistakes session.";
  } else {
    insight = "This topic needs more practice. Don't be discouraged — reviewing the notes will help significantly.";
    next = "Start with the Study Notes for these chapters before attempting more questions.";
  }

  const xpEarned = results.length * 2 + (pct >= 70 ? 10 : 0) + (pct >= 90 ? 10 : 0);

  return (
    <div className="rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-wash text-brand">
          <svg fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
          </svg>
        </span>
        <p className="text-sm font-bold text-ink">AI Insights</p>
        <span className="ml-auto rounded-full bg-brand-wash px-2.5 py-0.5 text-xs font-bold text-brand">
          +{xpEarned} XP
        </span>
      </div>
      <p className="text-sm leading-relaxed text-ink">{insight}</p>
      <p className="mt-2 text-sm text-muted"><strong className="text-ink">Next step:</strong> {next}</p>
    </div>
  );
}

export default function SessionClient({ demo }: { demo: boolean }) {
  const searchParams = useSearchParams();
  const assignmentId = searchParams.get("assignment") ?? null;
  const fixMistakesParam = searchParams.get("fix") ?? null;

  const questionIds = useMemo(() => {
    const qParam = searchParams.get("q") ?? "";
    return qParam
      .split(",")
      .filter(Boolean)
      .filter((id) => getQuestion(id) !== undefined);
  }, [searchParams]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<SessionResult[]>([]);
  const [phase, setPhase] = useState<"question" | "done">("question");

  if (questionIds.length === 0) {
    return (
      <div className="py-10">
        <p className="text-muted">No valid questions found for this session.</p>
        <Link href="/practice/setup" className="mt-4 inline-block font-bold underline underline-offset-4 hover:text-brand">
          Back to setup
        </Link>
      </div>
    );
  }

  if (phase === "done") {
    const totalScore = results.reduce((s, r) => s + r.result.score, 0);
    const totalMax = results.reduce((s, r) => s + r.result.maxScore, 0);
    const pct = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

    // Find wrong answers for Fix Mistakes
    const wrongIds = results
      .filter((r) => r.result.score < r.result.maxScore)
      .map((r) => r.questionId);

    return (
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">
          {fixMistakesParam ? "Fix Mistakes — " : ""}Session complete
        </p>

        {/* Score display */}
        <div className="mt-3 flex items-center gap-6">
          <span
            className="hand circled grid h-20 w-24 place-items-center text-4xl text-red"
            aria-label={`${totalScore} out of ${totalMax}`}
          >
            {totalScore}/{totalMax}
          </span>
          <div>
            <p
              className={`text-5xl font-extrabold tabular-nums ${
                pct >= 70 ? "text-ok" : pct >= 40 ? "text-warning" : "text-red"
              }`}
            >
              {pct}%
            </p>
            <p className="text-sm text-muted">
              {results.length} question{results.length !== 1 ? "s" : ""} · {results.filter(r => r.result.score === r.result.maxScore).length} perfect
            </p>
          </div>
        </div>

        {/* AI Insights */}
        <div className="mt-6">
          <AIInsightsCard results={results} />
        </div>

        {/* Per-question results */}
        <div className="mt-6 flex flex-col gap-3">
          {results.map((r, i) => {
            const q = r.question;
            const p = r.result.maxScore > 0 ? Math.round((100 * r.result.score) / r.result.maxScore) : 0;
            const scoreColor = p >= 70 ? "text-ok" : p >= 40 ? "text-warning" : "text-red";
            const isPerfect = r.result.score === r.result.maxScore;
            return (
              <div
                key={r.questionId + i}
                className={`flex items-center justify-between rounded-2xl border bg-sheet px-5 py-4 shadow-sm ${isPerfect ? "border-ok/40" : "border-rule"}`}
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-ink">{q.topic}</p>
                  <p className="mt-0.5 truncate text-sm text-muted">
                    {q.prompt.slice(0, 70)}{q.prompt.length > 70 ? "…" : ""}
                  </p>
                  {r.result.summary && (
                    <p className="mt-1 text-xs text-muted italic">{r.result.summary.slice(0, 100)}{r.result.summary.length > 100 ? "…" : ""}</p>
                  )}
                </div>
                <div className="ml-4 shrink-0 text-right">
                  <span className={`text-lg font-extrabold tabular-nums ${scoreColor}`}>
                    {r.result.score}/{r.result.maxScore}
                  </span>
                  <p className={`text-xs font-semibold ${scoreColor}`}>{p}%</p>
                  {isPerfect && <p className="text-xs text-ok">✓ Perfect</p>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/practice/setup"
            className="rounded-full bg-brand px-6 py-3 font-bold text-white shadow-[0_10px_30px_rgba(100,85,245,.35)] transition-colors hover:bg-brand-dark"
          >
            New session
          </Link>

          {wrongIds.length > 0 && (
            <Link
              href={`/practice/session?q=${wrongIds.join(",")}&fix=1`}
              className="rounded-full border-2 border-warning bg-warning-wash px-6 py-3 font-bold text-warning transition-colors hover:bg-warning hover:text-white"
            >
              Fix {wrongIds.length} mistake{wrongIds.length !== 1 ? "s" : ""} (+{wrongIds.length * 5} XP)
            </Link>
          )}

          <Link
            href="/study"
            className="rounded-full border border-rule px-6 py-3 font-bold transition-colors hover:border-brand hover:text-brand"
          >
            Study notes
          </Link>
          <Link
            href="/progress"
            className="px-2 py-3 text-muted underline underline-offset-4 hover:text-brand text-sm"
          >
            See progress
          </Link>
        </div>
      </div>
    );
  }

  const questionId = questionIds[currentIndex];
  const question = getQuestion(questionId)!;
  const isLast = currentIndex >= questionIds.length - 1;

  function handleResult(result: MarkResult, attemptId: string | null) {
    setResults((prev) => [
      ...prev,
      { questionId: question.id, question, result, attemptId },
    ]);
  }

  function handleNext() {
    if (isLast) {
      setPhase("done");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }

  return (
    <div className="max-w-3xl">
      {/* Fix Mistakes banner */}
      {fixMistakesParam && (
        <div className="mb-4 rounded-xl bg-warning-wash border border-warning/20 px-4 py-3 text-sm font-medium text-warning">
          Fix Mistakes session — re-answer your incorrect questions for +5 XP each
        </div>
      )}

      {/* Progress rail */}
      <div className="mb-6 flex items-center gap-3">
        <span className="shrink-0 text-xs font-bold text-muted tabular-nums">
          {currentIndex + 1} / {questionIds.length}
        </span>
        <div
          className="flex flex-1 items-center gap-1.5"
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemax={questionIds.length}
        >
          {questionIds.map((_, i) => (
            <span
              key={i}
              className={`flex-1 h-1.5 rounded-full transition-colors ${
                i < currentIndex
                  ? "bg-ok"
                  : i === currentIndex
                  ? "bg-brand"
                  : "bg-rule"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Overline + question card */}
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">
        {question.subject} · {question.paper}
      </p>
      <h1 className="mt-1 text-xl font-extrabold tracking-tight text-ink">{question.topic}</h1>

      <div className="mt-4 rounded-2xl border border-rule bg-sheet px-6 py-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="whitespace-pre-line leading-relaxed text-ink">{question.prompt}</div>
          <span className="shrink-0 rounded-full bg-brand-wash px-3 py-1 text-sm font-semibold text-ink">
            [{question.totalMarks}]
          </span>
        </div>
      </div>

      <div className="mt-8">
        <MarkingDesk
          key={questionId}
          questionId={questionId}
          demo={demo}
          assignmentId={assignmentId}
          onResult={handleResult}
          onNext={handleNext}
          nextLabel={isLast ? "See results" : "Next question →"}
        />
      </div>
    </div>
  );
}
