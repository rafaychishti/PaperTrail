"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAnonId, getLocalAttempts } from "@/lib/client";

type Attempt = {
  id: string;
  question_id: string;
  topic: string;
  score: number;
  max_score: number;
  confidence?: string;
  created_at: string;
};

const pct = (a: Attempt) => (a.max_score ? Math.round((100 * a.score) / a.max_score) : 0);

/** Returns the date string "YYYY-MM-DD" in local time for a given ISO timestamp. */
function toLocalDate(isoString: string): string {
  const d = new Date(isoString);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** "today", "yesterday", "2 days ago", "3 days ago" … for dates within 30 days;
 *  falls back to locale short date otherwise. */
function relativeDay(isoString: string): string {
  const todayStr = toLocalDate(new Date().toISOString());
  const attemptStr = toLocalDate(isoString);
  const todayMs = new Date(todayStr).getTime();
  const attemptMs = new Date(attemptStr).getTime();
  const diffDays = Math.round((todayMs - attemptMs) / 86_400_000);
  if (diffDays === 0) return "today";
  if (diffDays === 1) return "yesterday";
  if (diffDays <= 30) return `${diffDays} days ago`;
  return new Date(isoString).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

/** Longest consecutive-day streak of attempts that ends today (or yesterday if
 *  no attempt today). Counts backwards from today. */
function computeStreak(attempts: Attempt[]): number {
  if (attempts.length === 0) return 0;

  const uniqueDays = new Set(attempts.map((a) => toLocalDate(a.created_at)));
  const todayStr = toLocalDate(new Date().toISOString());

  // Start counting from today; if today has no attempt, streak is 0.
  if (!uniqueDays.has(todayStr)) return 0;

  let streak = 0;
  let cursor = new Date(todayStr);
  while (true) {
    const dayStr = toLocalDate(cursor.toISOString());
    if (!uniqueDays.has(dayStr)) break;
    streak++;
    cursor = new Date(cursor.getTime() - 86_400_000);
  }
  return streak;
}

export default function ProgressPage() {
  const [attempts, setAttempts] = useState<Attempt[] | null>(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    const anon = getAnonId();
    async function loadProgress() {
      try {
        const response = await fetch(`/api/attempts?anon=${encodeURIComponent(anon)}`, { cache: "no-store" });
        const j = await response.json();
        if (!response.ok) throw new Error(j.error || "Couldn't load your progress.");
        if (j.storage === "off") {
          setAttempts(getLocalAttempts());
          setNote("Saved in this browser only. Progress moves to the database once Supabase is set up.");
          return;
        }
        const local = getLocalAttempts();
        const combined = [...(j.attempts ?? []), ...local]
          .sort((a: Attempt, b: Attempt) => a.created_at.localeCompare(b.created_at))
          .slice(-200);
        setAttempts(combined);
        if (local.length) setNote("Includes attempts saved on this browser.");
      } catch (error) {
        setAttempts(getLocalAttempts());
        setNote(`${error instanceof Error ? error.message : "Couldn't load your progress."} Showing attempts saved in this browser.`);
      }
    }
    void loadProgress();
  }, []);

  if (attempts === null) {
    return (
      <div className="max-w-3xl py-10">
        <div className="h-8 w-48 animate-pulse rounded bg-rule" />
        <div className="mt-6 grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl bg-rule" />
          ))}
        </div>
      </div>
    );
  }

  if (attempts.length === 0) {
    return (
      <div className="max-w-3xl py-10">
        <h1 className="text-3xl font-bold">Your progress</h1>
        <p className="mt-3 text-muted">
          {note || "Answer a question and your marks will appear here, topic by topic."}
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-ink px-5 py-3 font-bold text-paper transition-opacity hover:opacity-90"
        >
          Pick a question
        </Link>
      </div>
    );
  }

  // ── Summary stats ────────────────────────────────────────────────────────
  const totalAttempts = attempts.length;
  const avgScore = Math.round(attempts.reduce((sum, a) => sum + pct(a), 0) / totalAttempts);
  const streak = computeStreak(attempts);

  // ── By-topic breakdown ───────────────────────────────────────────────────
  const byTopic = new Map<string, Attempt[]>();
  for (const a of attempts) byTopic.set(a.topic, [...(byTopic.get(a.topic) ?? []), a]);
  const topics = [...byTopic.entries()]
    .map(([topic, list]) => ({
      topic,
      count: list.length,
      first: pct(list[0]),
      latest: pct(list[list.length - 1]),
    }))
    .sort((a, b) => a.latest - b.latest);

  // ── Score trend SVG ──────────────────────────────────────────────────────
  const W = 640, H = 160, pad = 24;
  const pts = attempts.map((a, i) => {
    const x = attempts.length === 1 ? W / 2 : pad + (i * (W - 2 * pad)) / (attempts.length - 1);
    const y = H - pad - (pct(a) / 100) * (H - 2 * pad);
    return [x, y] as const;
  });

  // ── Recent 10 attempts (most-recent first) ───────────────────────────────
  const recent = [...attempts].reverse().slice(0, 10);

  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">Progress</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">Your progress</h1>
      {note && <p className="mt-2 text-sm text-muted">{note}</p>}

      {/* Summary stats bar */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-rule bg-sheet px-4 py-5 text-center shadow-sm">
          <p className="text-3xl font-extrabold tabular-nums text-ink">{totalAttempts}</p>
          <p className="mt-1 text-sm text-muted">total answers</p>
        </div>
        <div className="rounded-2xl border border-rule bg-sheet px-4 py-5 text-center shadow-sm">
          <p className="text-3xl font-extrabold tabular-nums text-brand">{avgScore}%</p>
          <p className="mt-1 text-sm text-muted">average score</p>
        </div>
        <div className="rounded-2xl border border-rule bg-sheet px-4 py-5 text-center shadow-sm">
          <p className="hand text-3xl font-extrabold tabular-nums text-gold">{streak}</p>
          <p className="mt-1 text-sm text-muted">day streak 🔥</p>
        </div>
      </div>

      {/* Score trend chart */}
      <section className="mt-8" aria-labelledby="trend">
        <h2 id="trend" className="text-lg font-bold tracking-tight">Score on each attempt</h2>
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full max-w-3xl" role="img" aria-label={`Scores from ${pct(attempts[0])}% to ${pct(attempts[attempts.length - 1])}%`}>
          {[0, 50, 100].map((v) => {
            const y = H - pad - (v / 100) * (H - 2 * pad);
            return (
              <g key={v}>
                <line x1={pad} x2={W - pad} y1={y} y2={y} stroke="var(--rule)" />
                <text x={0} y={y + 4} fontSize="11" fill="var(--muted)">{v}%</text>
              </g>
            );
          })}
          <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--red)" strokeWidth="2.5" strokeLinejoin="round" />
          {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="var(--sheet)" stroke="var(--red)" strokeWidth="2" />)}
        </svg>
      </section>

      {/* By-topic breakdown */}
      <section className="mt-8" aria-labelledby="topics">
        <h2 id="topics" className="border-b-2 border-ink pb-2 font-bold">By topic</h2>
        <ul>
          {topics.map((t) => (
            <li
              key={t.topic}
              className="grid grid-cols-[9rem_1fr_7rem] items-center gap-4 border-b border-rule py-3 sm:grid-cols-[12rem_1fr_8rem]"
            >
              <span className="font-bold">{t.topic}</span>
              <span className="h-2 rounded-full bg-wash" aria-hidden>
                <span
                  className="block h-full rounded-full bg-brand transition-[width]"
                  style={{ width: `${Math.max(3, t.latest)}%` }}
                />
              </span>
              <span className="text-right text-[15px] tabular-nums">
                {t.latest}%
                {t.count > 1 && <span className="text-muted"> (from {t.first}%)</span>}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Recent 10 attempts table */}
      <section className="mt-8" aria-labelledby="recent">
        <h2 id="recent" className="border-b-2 border-ink pb-2 font-bold">Recent attempts</h2>
        <div className="overflow-x-auto">
          <table className="mt-2 w-full text-[15px]">
            <thead>
              <tr className="border-b border-rule text-left text-sm text-muted">
                <th className="pb-2 pr-4 font-normal">Topic</th>
                <th className="pb-2 pr-4 font-normal tabular-nums">Score</th>
                <th className="pb-2 pr-4 font-normal tabular-nums">%</th>
                <th className="pb-2 font-normal">When</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((a) => {
                const p = pct(a);
                const scoreColour = p >= 70 ? "text-ok" : p >= 40 ? "text-ink" : "text-red";
                return (
                  <tr key={a.id} className="border-b border-rule">
                    <td className="py-2 pr-4 font-bold">{a.topic}</td>
                    <td className={`py-2 pr-4 tabular-nums ${scoreColour}`}>
                      {a.score}/{a.max_score}
                    </td>
                    <td className={`py-2 pr-4 tabular-nums font-bold ${scoreColour}`}>{p}%</td>
                    <td className="py-2 text-muted">{relativeDay(a.created_at)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
