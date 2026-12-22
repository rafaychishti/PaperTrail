import type { Attempt } from "./types";

export type TopicStat = { subject: string; topic: string; score: number; max: number; percent: number; questions: number };

export function byTopic(attempts: Attempt[]): TopicStat[] {
  const map = new Map<string, TopicStat>();
  for (const a of attempts) {
    if (a.subject === "custom") continue;
    const key = `${a.subject}/${a.topic}`;
    const t = map.get(key) ?? { subject: a.subject, topic: a.topic, score: 0, max: 0, percent: 0, questions: 0 };
    t.score += a.score;
    t.max += a.maxScore;
    t.questions += 1;
    t.percent = (t.score / t.max) * 100;
    map.set(key, t);
  }
  return [...map.values()].sort((a, b) => a.percent - b.percent);
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** Questions answered on each of the last `days` days, oldest first, in local time. */
export function perDay(attempts: Attempt[], days: number, today = new Date()) {
  const counts = new Map<string, number>();
  for (const a of attempts) { const k = dayKey(new Date(a.createdAt)); counts.set(k, (counts.get(k) ?? 0) + 1); }
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (days - 1 - i));
    return { date, count: counts.get(dayKey(date)) ?? 0 };
  });
}

/** Consecutive days with practice, counting back from today (or yesterday, so a streak isn't lost at midnight). */
export function streak(attempts: Attempt[], today = new Date()) {
  const days = new Set(attempts.map((a) => dayKey(new Date(a.createdAt))));
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(dayKey(d))) { n += 1; d.setDate(d.getDate() - 1); }
  return n;
}
