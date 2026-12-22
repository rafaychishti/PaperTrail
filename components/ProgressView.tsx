"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { byTopic, perDay, streak } from "@/lib/stats";
import { useSession } from "./session";
import { Button, ButtonLink, PaperTile, cx } from "./ui";

export function ProgressView({ topics }: { topics: Record<string, { title: string; subject: string }> }) {
  const { ready, me, attempts, syncError, clearAttempts } = useSession();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");
  if (!ready) return <p role="status" className="py-24 text-center text-muted">Loading your progress…</p>;

  const account = me.user ? <p className="leading-7 text-muted">Saved to {me.user.email}.</p>
    : <p className="leading-7 text-muted">Saved in this browser only.{me.accounts && <> <Link href="/login" className="text-link underline">Sign in</Link> to keep it safe and see it on any device.</>}</p>;

  if (!attempts.length) {
    return (
      <>{syncError && <p role="alert" className="mt-6 rounded-2xl bg-partial-wash px-4 py-3 leading-7 text-partial">{syncError}</p>}
      <div className="card mx-auto mt-10 flex max-w-xl flex-col items-center p-10 text-center"><PaperTile name="quadratics" className="size-28" /><h2 className="mt-6 text-2xl font-bold">Nothing marked yet</h2><p className="mt-2 mb-7 leading-7 text-muted">Answer a few questions and your scores will show up here, topic by topic.</p><ButtonLink href="/practice" size="md">Build a practice set</ButtonLink></div></>
    );
  }

  const score = attempts.reduce((n, a) => n + a.score, 0);
  const max = attempts.reduce((n, a) => n + a.maxScore, 0);
  const days = perDay(attempts, 14);
  const peak = Math.max(...days.map((d) => d.count));
  const peakAt = days.findLastIndex((d) => d.count === peak);
  const stats = byTopic(attempts).filter((t) => topics[`${t.subject}/${t.topic}`]);
  const run = streak(attempts);
  const weakest = stats.find((t) => t.questions >= 3 && t.percent < 80);
  const label = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

  return (
    <div className="mt-3">
      {account}
      {syncError && <p role="alert" className="mt-4 rounded-2xl bg-partial-wash px-4 py-3 leading-7 text-partial">{syncError}</p>}
      <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[["Average", `${Math.round((score / max) * 100)}%`], ["Marks won", `${score} of ${max}`], ["Questions answered", String(attempts.length)], ["Day streak", String(run)]].map(([k, v]) => <div key={k} className="card flex flex-col-reverse justify-end p-5"><dt className="mt-1 text-sm text-muted">{k}</dt><dd className="text-2xl font-extrabold tracking-tight md:text-4xl">{v}</dd></div>)}
      </dl>

      {weakest && (
        <Link href={`/study/${weakest.subject}/${weakest.topic}`} className="mt-4 flex items-center justify-between gap-4 rounded-[20px] bg-brand p-6 text-white hover:bg-brand-dark">
          <span><span className="block text-sm font-semibold">Best place to start</span><span className="mt-1 block text-xl font-bold">{topics[`${weakest.subject}/${weakest.topic}`].title}: {weakest.max - weakest.score} mark{weakest.max - weakest.score === 1 ? "" : "s"} to win back</span></span><ArrowRight className="size-6 shrink-0" aria-hidden />
        </Link>
      )}

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-[1.5fr_1fr]">
        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold">Questions per day</h2>
          <p className="mt-1 text-sm text-muted">The last 14 days.</p>
          <ol className="mt-8 flex h-52 items-end gap-1 border-b border-line sm:gap-2">
            {days.map((d, i) => (
              <li key={i} title={`${label(d.date)}: ${d.count}`} className="flex h-full flex-1 flex-col items-center justify-end">
                <span className="sr-only">{label(d.date)}: {d.count}</span>
                {peak > 0 && i === peakAt && <span aria-hidden className="mb-1 text-sm font-bold">{d.count}</span>}
                <span aria-hidden className={cx("w-full max-w-9 rounded-t-md", peak > 0 && i === peakAt ? "bg-brand" : "bg-brand-wash")} style={{ height: d.count ? `${Math.max(3, (d.count / peak) * 86)}%` : 0 }} />
              </li>
            ))}
          </ol>
          <div aria-hidden className="mt-2 flex justify-between text-xs text-muted"><span>{label(days[0].date)}</span><span>{label(days[7].date)}</span><span>Today</span></div>
        </section>
        <section className="card p-6 sm:p-7">
          <h2 className="text-xl font-bold">Marks by topic</h2>
          <p className="mt-1 text-sm text-muted">Lowest first.</p>
          {stats.length ? <ul className="mt-5 space-y-4">
            {stats.map((t) => (
              <li key={`${t.subject}/${t.topic}`}>
                <Link href={`/study/${t.subject}/${t.topic}/practice`} className="block hover:text-link">
                  <span className="flex justify-between gap-3 text-sm"><span className="font-semibold">{topics[`${t.subject}/${t.topic}`].title}</span><span className="shrink-0 text-muted">{t.score} of {t.max}</span></span>
                  <span aria-hidden className="mt-1.5 block h-2.5 rounded-full bg-brand-faint"><span className="block h-full rounded-full bg-brand" style={{ width: `${t.percent}%` }} /></span>
                </Link>
              </li>
            ))}
          </ul> : <p className="mt-4 leading-7 text-muted">Topics appear when you answer built-in questions.</p>}
        </section>
      </div>

      <section className="card mt-4 p-6 sm:p-7">
        <h2 className="text-xl font-bold">Recent answers</h2>
        <ul className="mt-3 divide-y divide-line">
          {attempts.slice(0, 10).map((a) => {
            const t = topics[`${a.subject}/${a.topic}`];
            return <li key={a.id} className="flex items-center justify-between gap-4 py-3"><span><span className="block font-medium">{t?.title ?? "My own question"}</span><span className="text-sm text-muted">{label(new Date(a.createdAt))} · {a.kind === "mcq" ? "Multiple choice" : a.mode === "self" ? "Written, marked by you" : "Written, marked by AI"}</span></span><span className={cx("shrink-0 font-semibold", a.score === a.maxScore ? "text-ok" : a.score ? "text-partial" : "text-red")}>{a.score} / {a.maxScore}</span></li>;
          })}
        </ul>
      </section>

      <div className="mt-8">
        {confirming ? (
          <div className="flex flex-wrap items-center gap-3"><p>Delete all {attempts.length} results? This can’t be undone.</p><Button variant="danger" onClick={async () => { const e = await clearAttempts(); setError(e ?? ""); setConfirming(false); }}>Delete my results</Button><Button variant="outline" onClick={() => setConfirming(false)}>Keep them</Button></div>
        ) : <button type="button" onClick={() => setConfirming(true)} className="min-h-11 text-sm text-muted underline underline-offset-4 hover:text-red">Delete my results</button>}
        {error && <p role="alert" className="mt-2 text-red">{error}</p>}
      </div>
    </div>
  );
}
