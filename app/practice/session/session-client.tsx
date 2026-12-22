"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo } from "react";
import Link from "next/link";
import { getQuestion } from "@/lib/questions";
import MarkingDesk from "@/components/MarkingDesk";
import type { MarkResult, SessionResult } from "@/lib/types";

export default function SessionClient({ demo }: { demo: boolean }) {
  const searchParams = useSearchParams();
  const assignmentId = searchParams.get("assignment") ?? null;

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
        <Link href="/practice/setup" className="mt-4 inline-block font-bold underline underline-offset-4 hover:text-red">
          Back to setup
        </Link>
      </div>
    );
  }

  if (phase === "done") {
    const totalScore = results.reduce((s, r) => s + r.result.score, 0);
    const totalMax = results.reduce((s, r) => s + r.result.maxScore, 0);
    const pct = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

    return (
      <div className="py-10">
        <p className="hand text-lg text-red">Session complete</p>
        <h1 className="mt-2 text-3xl font-bold">
          {totalScore} / {totalMax}
          <span className="ml-3 text-xl font-normal text-muted">({pct}%)</span>
        </h1>

        <div className="mt-8 space-y-4">
          {results.map((r, i) => {
            const q = r.question;
            return (
              <div key={r.questionId + i} className="flex items-center justify-between rounded-md border border-rule bg-sheet px-5 py-4">
                <div className="min-w-0 flex-1">
                  <p className="font-bold">{q.topic}</p>
                  <p className="truncate text-sm text-muted">{q.prompt.slice(0, 80)}{q.prompt.length > 80 ? "…" : ""}</p>
                </div>
                <span className="hand circled ml-4 grid h-14 w-16 shrink-0 place-items-center text-xl text-red">
                  {r.result.score}/{r.result.maxScore}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/practice/setup" className="rounded-md bg-ink px-5 py-3 font-bold text-paper hover:opacity-90">
            New session
          </Link>
          <Link href="/progress" className="rounded-md border border-ink/30 px-5 py-3 font-bold hover:border-red hover:text-red">
            See progress
          </Link>
          <Link href="/dashboard" className="px-2 py-3 text-muted underline underline-offset-4 hover:text-red">
            Dashboard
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
    <div className="py-10">
      <div className="mb-6 flex items-center gap-3">
        <span className="shrink-0 text-sm font-bold text-muted">
          {currentIndex + 1} / {questionIds.length}
        </span>
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-rule">
          <span
            className="block h-full bg-ink transition-[width]"
            style={{ width: `${(currentIndex / questionIds.length) * 100}%` }}
          />
        </span>
      </div>

      <p className="text-sm text-muted">{question.subject} · {question.paper} · {question.topic}</p>
      <div className="mt-3 grid grid-cols-[1fr_auto] gap-6 border-y-2 border-ink py-5">
        <div className="whitespace-pre-line text-lg">{question.prompt}</div>
        <span className="self-end font-bold tabular-nums">[{question.totalMarks}]</span>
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
