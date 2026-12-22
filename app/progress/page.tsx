"use client";

import { useEffect, useState, useMemo } from "react";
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

type TimeRange = "7d" | "30d" | "90d" | "all";

function pct(a: Attempt) {
  return a.max_score ? Math.round((100 * a.score) / a.max_score) : 0;
}

function toLocalDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function relativeDay(iso: string): string {
  const todayStr = toLocalDate(new Date().toISOString());
  const attemptStr = toLocalDate(iso);
  const diff = Math.round((new Date(todayStr).getTime() - new Date(attemptStr).getTime()) / 86_400_000);
  if (diff === 0) return "today";
  if (diff === 1) return "yesterday";
  if (diff <= 30) return `${diff}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

function computeStreak(attempts: Attempt[]): number {
  if (!attempts.length) return 0;
  const days = new Set(attempts.map((a) => toLocalDate(a.created_at)));
  const today = toLocalDate(new Date().toISOString());
  if (!days.has(today)) return 0;
  let streak = 0;
  let cursor = new Date(today);
  while (days.has(toLocalDate(cursor.toISOString()))) {
    streak++;
    cursor = new Date(cursor.getTime() - 86_400_000);
  }
  return streak;
}

function filterByRange(attempts: Attempt[], range: TimeRange): Attempt[] {
  if (range === "all") return attempts;
  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
  const cutoff = new Date(Date.now() - days * 86_400_000).toISOString();
  return attempts.filter((a) => a.created_at >= cutoff);
}

function ScoreTrendChart({ attempts }: { attempts: Attempt[] }) {
  if (attempts.length === 0) return null;
  const W = 640, H = 160, padX = 28, padY = 20;

  // 7-attempt rolling average
  const pts = attempts.map((a, i) => {
    const window = attempts.slice(Math.max(0, i - 3), i + 4);
    const avg = window.reduce((s, x) => s + pct(x), 0) / window.length;
    const x = attempts.length === 1 ? W / 2 : padX + (i * (W - 2 * padX)) / (attempts.length - 1);
    const y = H - padY - (avg / 100) * (H - 2 * padY);
    return { x, y, raw: pct(a) };
  });

  const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Score trend chart">
      {[0, 50, 70, 100].map((v) => {
        const y = H - padY - (v / 100) * (H - 2 * padY);
        return (
          <g key={v}>
            <line x1={padX} x2={W - padX} y1={y} y2={y} stroke="var(--rule)" strokeDasharray={v === 70 ? "4 3" : undefined} />
            <text x={0} y={y + 4} fontSize="10" fill="var(--muted)">{v}%</text>
          </g>
        );
      })}
      <path d={lineD} fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="var(--sheet)" stroke="var(--brand)" strokeWidth="2" />
      ))}
    </svg>
  );
}

function ActivityCalendar({ attempts }: { attempts: Attempt[] }) {
  const days: { date: string; count: number }[] = [];
  const today = new Date(toLocalDate(new Date().toISOString()));

  const countByDay = new Map<string, number>();
  for (const a of attempts) countByDay.set(toLocalDate(a.created_at), (countByDay.get(toLocalDate(a.created_at)) ?? 0) + 1);

  for (let i = 27; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 86_400_000);
    const str = toLocalDate(d.toISOString());
    days.push({ date: str, count: countByDay.get(str) ?? 0 });
  }

  const weeks: { date: string; count: number }[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));

  return (
    <div className="flex gap-1.5">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-1.5">
          {week.map((day) => (
            <div
              key={day.date}
              title={`${day.date}: ${day.count} answer${day.count !== 1 ? "s" : ""}`}
              className={`h-5 w-5 rounded-sm ${
                day.count === 0
                  ? "bg-rule"
                  : day.count === 1
                  ? "bg-brand/30"
                  : day.count <= 3
                  ? "bg-brand/60"
                  : "bg-brand"
              }`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function ProgressPage() {
  const [attempts, setAttempts] = useState<Attempt[] | null>(null);
  const [note, setNote] = useState("");
  const [range, setRange] = useState<TimeRange>("30d");

  useEffect(() => {
    const anon = getAnonId();
    async function load() {
      try {
        const res = await fetch(`/api/attempts?anon=${encodeURIComponent(anon)}`, { cache: "no-store" });
        const j = await res.json();
        if (!res.ok) throw new Error(j.error || "Failed to load");
        if (j.storage === "off") {
          setAttempts(getLocalAttempts());
          setNote("Saved in this browser only.");
          return;
        }
        const local = getLocalAttempts();
        const combined = [...(j.attempts ?? []), ...local]
          .sort((a: Attempt, b: Attempt) => a.created_at.localeCompare(b.created_at))
          .slice(-500);
        setAttempts(combined);
        if (local.length) setNote("Includes attempts saved on this browser.");
      } catch (err) {
        setAttempts(getLocalAttempts());
        setNote(`${err instanceof Error ? err.message : "Could not load"} — showing local attempts.`);
      }
    }
    void load();
  }, []);

  const filtered = useMemo(() => filterByRange(attempts ?? [], range), [attempts, range]);

  if (attempts === null) {
    return (
      <div className="max-w-4xl">
        <div className="mb-6">
          <div className="h-3 w-20 animate-pulse rounded bg-rule" />
          <div className="mt-2 h-8 w-48 animate-pulse rounded bg-rule" />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[1, 2, 3, 4].map((i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-rule" />)}
        </div>
      </div>
    );
  }

  const allStreak = computeStreak(attempts);
  const totalAttempts = filtered.length;
  const avgScore = totalAttempts > 0 ? Math.round(filtered.reduce((s, a) => s + pct(a), 0) / totalAttempts) : 0;
  const perfectCount = filtered.filter((a) => a.score === a.max_score).length;
  const improvingTopics = (() => {
    const byTopic = new Map<string, number[]>();
    for (const a of filtered) {
      if (!byTopic.has(a.topic)) byTopic.set(a.topic, []);
      byTopic.get(a.topic)!.push(pct(a));
    }
    return [...byTopic.entries()].filter(([, scores]) => {
      if (scores.length < 2) return false;
      const half = Math.floor(scores.length / 2);
      const early = scores.slice(0, half).reduce((s, v) => s + v, 0) / half;
      const late = scores.slice(half).reduce((s, v) => s + v, 0) / (scores.length - half);
      return late > early + 5;
    }).length;
  })();

  // Topic breakdown
  const topicMap = new Map<string, Attempt[]>();
  for (const a of filtered) {
    if (!topicMap.has(a.topic)) topicMap.set(a.topic, []);
    topicMap.get(a.topic)!.push(a);
  }
  const topics = [...topicMap.entries()]
    .map(([topic, list]) => {
      const sorted = [...list].sort((a, b) => a.created_at.localeCompare(b.created_at));
      const avg = Math.round(sorted.reduce((s, a) => s + pct(a), 0) / sorted.length);
      const first = pct(sorted[0]);
      const last = pct(sorted[sorted.length - 1]);
      const trend = sorted.length > 1 ? last - first : 0;
      return { topic, count: list.length, avg, last, trend };
    })
    .sort((a, b) => a.avg - b.avg);

  const recent = [...filtered].reverse().slice(0, 10);

  const ranges: { label: string; value: TimeRange }[] = [
    { label: "7 days", value: "7d" },
    { label: "30 days", value: "30d" },
    { label: "90 days", value: "90d" },
    { label: "All time", value: "all" },
  ];

  if (attempts.length === 0) {
    return (
      <div className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">Reports</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">Your Reports</h1>
        <div className="mt-10 rounded-2xl border border-rule bg-sheet p-10 text-center">
          <p className="text-2xl">📊</p>
          <p className="mt-3 font-bold text-ink">No attempts yet</p>
          <p className="mt-1 text-sm text-muted">Answer some questions and your analytics will appear here.</p>
          <Link
            href="/practice/setup"
            className="mt-5 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
          >
            Start practising
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Reports</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">Your Reports</h1>
          {note && <p className="mt-1 text-xs text-muted">{note}</p>}
        </div>

        {/* Time range filter */}
        <div className="flex rounded-xl border border-rule bg-sheet p-1 gap-1">
          {ranges.map((r) => (
            <button
              key={r.value}
              onClick={() => setRange(r.value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                range === r.value
                  ? "bg-brand text-white shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats strip */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-rule bg-sheet px-4 py-4 shadow-sm">
          <p className="text-2xl font-extrabold tabular-nums text-ink">{totalAttempts}</p>
          <p className="mt-0.5 text-xs text-muted">answers</p>
        </div>
        <div className="rounded-2xl border border-rule bg-sheet px-4 py-4 shadow-sm">
          <p className={`text-2xl font-extrabold tabular-nums ${avgScore >= 70 ? "text-ok" : avgScore >= 40 ? "text-warning" : "text-red"}`}>
            {avgScore}%
          </p>
          <p className="mt-0.5 text-xs text-muted">avg score</p>
        </div>
        <div className="rounded-2xl border border-rule bg-sheet px-4 py-4 shadow-sm">
          <p className="text-2xl font-extrabold tabular-nums text-gold">{allStreak}</p>
          <p className="mt-0.5 text-xs text-muted">day streak 🔥</p>
        </div>
        <div className="rounded-2xl border border-rule bg-sheet px-4 py-4 shadow-sm">
          <p className="text-2xl font-extrabold tabular-nums text-ok">{perfectCount}</p>
          <p className="mt-0.5 text-xs text-muted">full marks</p>
        </div>
      </div>

      {improvingTopics > 0 && (
        <div className="mb-6 flex items-center gap-2 rounded-xl border border-ok/30 bg-ok-wash px-4 py-3">
          <span className="text-ok">↑</span>
          <p className="text-sm font-medium text-ok">
            You&apos;re improving in {improvingTopics} topic{improvingTopics !== 1 ? "s" : ""} this period.
          </p>
        </div>
      )}

      {/* Score trend */}
      {filtered.length > 1 && (
        <section className="mb-6 rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
          <h2 className="mb-4 text-sm font-bold text-ink">Score trend</h2>
          <ScoreTrendChart attempts={filtered} />
          <p className="mt-2 text-xs text-muted">Rolling average over attempts — dashed line at 70%</p>
        </section>
      )}

      {/* Activity calendar */}
      <section className="mb-6 rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">Activity — last 28 days</h2>
          <span className="text-xs text-muted">{attempts.filter(a => {
            const cutoff = new Date(Date.now() - 28 * 86_400_000).toISOString();
            return a.created_at >= cutoff;
          }).length} answers</span>
        </div>
        <ActivityCalendar attempts={attempts} />
        <div className="mt-3 flex items-center gap-2 text-xs text-muted">
          <span>Less</span>
          {["bg-rule", "bg-brand/30", "bg-brand/60", "bg-brand"].map((c) => (
            <span key={c} className={`h-3.5 w-3.5 rounded-sm ${c}`} />
          ))}
          <span>More</span>
        </div>
      </section>

      {/* Topic breakdown */}
      {topics.length > 0 && (
        <section className="mb-6 rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-ink">By topic</h2>
            <span className="text-xs text-muted">{topics.length} topic{topics.length !== 1 ? "s" : ""}</span>
          </div>
          <div className="flex flex-col gap-3">
            {topics.map((t) => (
              <div key={t.topic} className="flex items-center gap-4">
                <div className="w-28 shrink-0 sm:w-36">
                  <p className="truncate text-sm font-bold text-ink">{t.topic}</p>
                  <p className="text-xs text-muted">{t.count} attempt{t.count !== 1 ? "s" : ""}</p>
                </div>
                <div className="flex-1">
                  <div className="overflow-hidden rounded-full bg-rule h-2">
                    <div
                      className={`h-full rounded-full transition-all ${t.avg >= 70 ? "bg-ok" : t.avg >= 40 ? "bg-warning" : "bg-red"}`}
                      style={{ width: `${Math.max(2, t.avg)}%` }}
                    />
                  </div>
                </div>
                <div className="shrink-0 text-right w-20">
                  <span className={`text-sm font-extrabold tabular-nums ${t.avg >= 70 ? "text-ok" : t.avg >= 40 ? "text-warning" : "text-red"}`}>
                    {t.avg}%
                  </span>
                  {t.trend !== 0 && (
                    <span className={`ml-1.5 text-xs font-bold ${t.trend > 0 ? "text-ok" : "text-red"}`}>
                      {t.trend > 0 ? "↑" : "↓"}{Math.abs(t.trend)}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recent attempts */}
      {recent.length > 0 && (
        <section className="rounded-2xl border border-rule bg-sheet shadow-sm overflow-hidden">
          <div className="border-b border-rule px-5 py-4">
            <h2 className="text-sm font-bold text-ink">Recent attempts</h2>
          </div>
          <div className="divide-y divide-rule">
            {recent.map((a) => {
              const p = pct(a);
              const scoreColor = p >= 70 ? "text-ok" : p >= 40 ? "text-warning" : "text-red";
              const isPerfect = a.score === a.max_score;
              return (
                <div key={a.id} className="flex items-center gap-4 px-5 py-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-ink">{a.topic}</p>
                    <p className="text-xs text-muted">{relativeDay(a.created_at)}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className={`text-sm font-extrabold tabular-nums ${scoreColor}`}>
                      {a.score}/{a.max_score}
                    </span>
                    <p className={`text-xs font-semibold ${scoreColor}`}>{p}%</p>
                    {isPerfect && <p className="text-xs text-ok">✓ Perfect</p>}
                  </div>
                </div>
              );
            })}
          </div>
          {filtered.length > 10 && (
            <div className="border-t border-rule px-5 py-3 text-center">
              <Link href="/history" className="text-xs font-semibold text-brand hover:underline">
                View full history →
              </Link>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
