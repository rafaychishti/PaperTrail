"use client";

import { ArrowRight, Check } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button, cx, pill } from "./ui";

type Item = { slug: string; name: string; code: string; topics: { slug: string; title: string; mcq: number; written: number }[] };
const KINDS = [["all", "Both types"], ["mcq", "Multiple choice"], ["written", "Written"]] as const;
const LENGTHS = [5, 10, 20];
const TIMES = [[0, "No limit"], [15, "15 min"], [30, "30 min"], [60, "60 min"]] as const;

export function PracticeSetup({ subjects }: { subjects: Item[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const wanted = subjects.find((s) => s.slug === params.get("s")) ?? subjects[0];
  const [slug, setSlug] = useState(wanted.slug);
  const subject = subjects.find((s) => s.slug === slug)!;
  const preset = wanted.topics.filter((t) => t.slug === params.get("t")).map((t) => t.slug);
  const [topics, setTopics] = useState<string[]>(preset.length ? preset : wanted.topics.map((t) => t.slug));
  const [kind, setKind] = useState<(typeof KINDS)[number][0]>("all");
  const [length, setLength] = useState(10);
  const [minutes, setMinutes] = useState(0);

  const available = subject.topics.filter((t) => topics.includes(t.slug)).reduce((n, t) => n + (kind === "written" ? 0 : t.mcq) + (kind === "mcq" ? 0 : t.written), 0);
  const count = Math.min(length, available);
  const choose = (s: Item) => { setSlug(s.slug); setTopics(s.topics.map((t) => t.slug)); };
  const start = () => {
    const q = new URLSearchParams({ s: slug, t: topics.join(","), k: kind, n: String(length), m: String(minutes), seed: String(Math.floor(Math.random() * 1e9)) });
    router.push(`/practice/session?${q}`);
  };
  const all = topics.length === subject.topics.length;

  return (
    <div className="card relative grid overflow-hidden shadow-lift lg:grid-cols-[1fr_320px]">
      <div className="space-y-8 p-6 sm:p-9">
        <fieldset><legend className="font-bold">Subject</legend><div className="mt-3 flex flex-wrap gap-2">{subjects.map((s) => <button key={s.slug} type="button" aria-pressed={s.slug === slug} onClick={() => choose(s)} className={pill(s.slug === slug)}>{s.name} {s.code}</button>)}</div></fieldset>
        <fieldset>
          <legend className="font-bold">Topics</legend>
          <button type="button" onClick={() => setTopics(all ? [] : subject.topics.map((t) => t.slug))} className="mt-1 min-h-10 text-sm font-semibold text-link hover:underline">{all ? "Clear all" : "Select all"}</button>
          <div className="mt-1 grid gap-2 sm:grid-cols-2">
            {subject.topics.map((t) => {
              const on = topics.includes(t.slug);
              return (
                <label key={t.slug} className={cx("flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 font-medium has-focus-visible:outline-3 has-focus-visible:outline-link", on ? "border-link bg-brand-faint" : "border-line hover:border-link")}>
                  <input type="checkbox" checked={on} onChange={() => setTopics(on ? topics.filter((x) => x !== t.slug) : [...topics, t.slug])} className="sr-only" />
                  {t.title}<span aria-hidden className={cx("grid size-5 shrink-0 place-items-center rounded-md border", on ? "border-brand bg-brand text-white" : "border-line-strong")}>{on && <Check className="size-3.5" />}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <fieldset><legend className="font-bold">Question type</legend><div className="mt-3 flex flex-wrap gap-2">{KINDS.map(([v, l]) => <button key={v} type="button" aria-pressed={kind === v} onClick={() => setKind(v)} className={pill(kind === v)}>{l}</button>)}</div></fieldset>
        <div className="grid gap-8 sm:grid-cols-2">
          <fieldset><legend className="font-bold">Length</legend><div className="mt-3 flex flex-wrap gap-2">{LENGTHS.map((n) => <button key={n} type="button" aria-pressed={length === n} aria-label={`${n} questions`} onClick={() => setLength(n)} className={pill(length === n)}>{n}</button>)}</div></fieldset>
          <fieldset><legend className="font-bold">Time limit</legend><div className="mt-3 flex flex-wrap gap-2">{TIMES.map(([v, l]) => <button key={v} type="button" aria-pressed={minutes === v} onClick={() => setMinutes(v)} className={cx(pill(minutes === v), "!px-4")}>{l}</button>)}</div></fieldset>
        </div>
      </div>
      <div className="sticky bottom-16 border-t border-line bg-brand-faint p-5 sm:p-8 lg:static lg:border-t-0 lg:border-l">
        <h2 className="hidden text-xl font-bold lg:block">Your set</h2>
        <p aria-live="polite" className="leading-7 lg:mt-3"><strong>{count} question{count === 1 ? "" : "s"}</strong>{minutes ? `, ${minutes} minutes` : ", no time limit"}</p>
        <p className="hidden leading-7 text-muted lg:block">{topics.length} of {subject.topics.length} topics in {subject.name}</p>
        {count > 0 && count < length && <p className="text-sm leading-6 text-muted">That’s every question that fits. Add topics for a longer set.</p>}
        {!count && <p className="text-sm leading-6 text-red">Choose at least one topic.</p>}
        <Button size="md" className="mt-3 w-full lg:mt-6" onClick={start} disabled={!count}>Start the set <ArrowRight className="size-5" aria-hidden /></Button>
      </div>
    </div>
  );
}
