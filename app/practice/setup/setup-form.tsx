"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type QuestionMeta = { id: string; topic: string; totalMarks: number };

export default function SetupForm({
  topics,
  questionsByTopic,
  initialTopics = [],
}: {
  topics: string[];
  questionsByTopic: Record<string, QuestionMeta[]>;
  initialTopics?: string[];
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(() => {
    const matched = initialTopics.flatMap((t) =>
      topics.filter((topic) => topic.toLowerCase().includes(t.toLowerCase()))
    );
    return new Set(matched);
  });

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
        <button
          onClick={selectAll}
          className="font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
        >
          Select all
        </button>
        <button
          onClick={clearAll}
          className="text-muted underline underline-offset-4 hover:text-ink"
        >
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
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors hover:bg-brand-wash hover:border-brand ${
                checked ? "border-brand bg-brand-wash" : "border-rule bg-sheet"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(topic)}
                className="mt-1 accent-brand"
              />
              <div>
                <p className="font-bold text-ink">{topic}</p>
                <p className="text-sm text-muted">
                  {qs.length} question{qs.length !== 1 ? "s" : ""} · {marks} mark
                  {marks !== 1 ? "s" : ""}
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
          className="rounded-full bg-brand px-7 py-3 font-bold text-white shadow-[0_10px_30px_rgba(100,85,245,.35)] transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          Start session →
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
