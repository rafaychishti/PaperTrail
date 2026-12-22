"use client";

import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Question } from "@/lib/types";
import { Generator } from "./Generator";
import { ScoreCircle } from "./MarkedResult";
import { QuestionCard } from "./QuestionCard";
import { Button, ButtonLink, cx } from "./ui";

type Item = { question: Question; topic: string; topicTitle: string };

function Timer({ minutes }: { minutes: number }) {
  const [left, setLeft] = useState(minutes * 60);
  useEffect(() => {
    const end = Date.now() + minutes * 60_000;
    const id = setInterval(() => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); setLeft(s); if (!s) clearInterval(id); }, 1000);
    return () => clearInterval(id);
  }, [minutes]);
  return (
    <span className={cx("flex items-center gap-1.5 font-semibold tabular-nums", left <= 60 && "text-red")}>
      <Clock className="size-4" aria-hidden />
      {left ? <span role="timer" aria-label="Time left">{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</span> : <span role="alert">Time’s up. Finish when you’re ready.</span>}
    </span>
  );
}

export function PracticeSession({ subject, subjectName, items, minutes }: { subject: string; subjectName: string; items: Item[]; minutes: number }) {
  const [at, setAt] = useState(0);
  const [finished, setFinished] = useState(false);
  const [scores, setScores] = useState<Record<string, { score: number; max: number }>>({});
  const top = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo({ top: 0, behavior: "instant" });
    top.current?.focus({ preventScroll: true });
  }, [at, finished]);

  const answered = Object.keys(scores).length;
  const score = Object.values(scores).reduce((n, s) => n + s.score, 0);
  const max = items.reduce((n, i) => n + i.question.marks, 0);
  const item = items[at];
  // The topic with the lowest share of marks in this set, for "keep going".
  const share = (topic: string) => { const mine = items.filter((i) => i.topic === topic); return mine.reduce((n, i) => n + (scores[i.question.id]?.score ?? 0), 0) / mine.reduce((n, i) => n + i.question.marks, 0); };
  const weakest = items.reduce((a, b) => (share(b.topic) < share(a.topic) ? b : a));
  const last = at === items.length - 1;

  return (
    <div className="narrow page-top pb-24">
      <div className="sticky top-16 z-10 -mx-4 bg-paper px-4 py-3">
        <div className="flex min-h-8 items-center justify-between gap-4 text-sm"><span className="text-muted">{subjectName}</span>{minutes > 0 && !finished && <Timer minutes={minutes} />}<span className="font-semibold">{finished ? "Finished" : `${at + 1} of ${items.length}`}</span></div>
        <div className="mt-2 h-1.5 rounded-full bg-line" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={answered}><div className="h-full rounded-full bg-ok-line transition-[width]" style={{ width: `${(answered / items.length) * 100}%` }} /></div>
      </div>

      <h1 ref={top} tabIndex={-1} className="mt-5 text-2xl font-bold outline-none">{finished ? "How it went" : item.topicTitle}</h1>

      {/* Every question stays mounted, so going back keeps your answer and marks. */}
      <div className="mt-5" hidden={finished}>
        {items.map((i, n) => (
          <div key={i.question.id} hidden={n !== at}>
            <QuestionCard q={i.question} label={`Question ${n + 1}`} place={{ subject, topic: i.topic }} tutorInNewTab onDone={(s, m) => setScores((all) => ({ ...all, [i.question.id]: { score: s, max: m } }))} />
          </div>
        ))}
        <div className="mt-6 flex justify-between gap-3">
          <Button variant="outline" disabled={at === 0} onClick={() => setAt(at - 1)}><ArrowLeft className="size-4" aria-hidden />Back</Button>
          <Button onClick={() => (last ? setFinished(true) : setAt(at + 1))}>{last ? "Finish the set" : scores[item.question.id] ? "Next question" : "Skip for now"}<ArrowRight className="size-4" aria-hidden /></Button>
        </div>
      </div>

      {finished && (
        <div className="mt-5">
          <div className="card flex items-center gap-6 p-6"><ScoreCircle score={score} max={max} className="scale-110" /><div><p className="text-xl font-bold">{Math.round((score / max) * 100)}% of the marks</p><p className="mt-1 leading-7 text-muted">{answered === items.length ? "You answered every question." : `You answered ${answered} of ${items.length}. Unanswered questions count as 0 here, but not in your progress.`}</p></div></div>
          <ol className="card mt-4 divide-y divide-line px-5">
            {items.map((i, n) => {
              const s = scores[i.question.id];
              return (
                <li key={i.question.id} className="flex items-center justify-between gap-4 py-3">
                  <button type="button" onClick={() => { setAt(n); setFinished(false); }} className="min-h-11 text-left font-medium hover:text-link hover:underline">{n + 1}. {i.topicTitle}</button>
                  <span className={cx("shrink-0 text-sm font-semibold", !s ? "text-muted" : s.score === s.max ? "text-ok" : s.score ? "text-partial" : "text-red")}>{s ? `${s.score} / ${s.max}` : "Not answered"}</span>
                </li>
              );
            })}
          </ol>
          <div className="mt-6"><Generator place={{ subject, topic: weakest.topic }} topicTitle={weakest.topicTitle} /></div>
          <div className="mt-6 flex flex-wrap gap-3"><ButtonLink href="/practice">Build another set</ButtonLink><ButtonLink href="/progress" variant="outline">See my progress</ButtonLink></div>
        </div>
      )}
    </div>
  );
}
