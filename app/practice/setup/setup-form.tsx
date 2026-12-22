"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type QuestionMeta = { id: string; topic: string; totalMarks: number };

export default function SetupForm({
  topics,
  questionsByTopic,
}: {
  topics: string[];
  questionsByTopic: Record<string, QuestionMeta[]>;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  function toggle(topic: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(topic)) next.delete(topic);
      else next.add(topic);
      return next;
    });
  }

  function selectAll() {
    setSelected(new Set(topics));
  }

  function clearAll() {
    setSelected(new Set());
  }

  function startSession() {
    const questionIds = topics
      .filter((t) => selected.has(t))
      .flatMap((t) => questionsByTopic[t] ?? [])
      .map((q) => q.id);
    if (questionIds.length === 0) return;
    const params = new URLSearchParams({ q: questionIds.join(",") });
    router.push(`/practice/session?${params}`);
  }

  const totalQuestions = topics
    .filter((t) => selected.has(t))
    .reduce((sum, t) => sum + (questionsByTopic[t]?.length ?? 0), 0);

  const totalMarks = topics
    .filter((t) => selected.has(t))
    .flatMap((t) => questionsByTopic[t] ?? [])
    .reduce((sum, q) => sum + q.totalMarks, 0);

  return (
    <div className="mt-8">
      <div className="mb-4 flex items-center gap-4 text-sm">
        <button onClick={selectAll} className="font-bold underline underline-offset-4 hover:text-red">
          Select all
        </button>
        <button onClick={clearAll} className="text-muted underline underline-offset-4 hover:text-ink">
          Clear
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {topics.map((topic) => {
          const qs = questionsByTopic[topic] ?? [];
          const marks = qs.reduce((s, q) => s + q.totalMarks, 0);
          const checked = selected.has(topic);
          return (
            <label
              key={topic}
              className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors hover:bg-wash ${
                checked ? "border-ink bg-wash" : "border-rule bg-sheet"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(topic)}
                className="mt-1"
              />
              <div>
                <p className="font-bold">{topic}</p>
                <p className="text-sm text-muted">
                  {qs.length} question{qs.length !== 1 ? "s" : ""} · {marks} mark{marks !== 1 ? "s" : ""}
                </p>
              </div>
            </label>
          );
        })}
      </div>

      <div className="mt-8 flex items-center gap-6">
        <button
          onClick={startSession}
          disabled={totalQuestions === 0}
          className="rounded-md bg-ink px-6 py-3 font-bold text-paper hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Start session
        </button>
        {totalQuestions > 0 && (
          <p className="text-sm text-muted">
            {totalQuestions} question{totalQuestions !== 1 ? "s" : ""} · {totalMarks} marks total
          </p>
        )}
      </div>
    </div>
  );
}
