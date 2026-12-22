"use client";

import { Check, CircleAlert, Minus, X } from "lucide-react";
import { useState } from "react";
import type { MarkResult, PointResult } from "@/lib/types";
import { Md } from "./Md";
import { useSession } from "./session";
import { Button, cx } from "./ui";

const TYPE_NAME = { M: "Method", A: "Accuracy", B: "Independent" };
const state = (p: PointResult) => (p.awarded >= p.maxMarks ? "earned" : p.awarded > 0 ? "part" : "lost");
const LOOK = {
  earned: { word: "Earned", icon: Check, cls: "bg-ok-wash text-ok" },
  part: { word: "Part earned", icon: Minus, cls: "bg-partial-wash text-partial" },
  lost: { word: "Not earned", icon: X, cls: "bg-red-wash text-red" },
};

export function ScoreCircle({ score, max, className }: { score: number; max: number; className?: string }) {
  return (
    <span role="img" aria-label={`${score} out of ${max} marks`} className={cx("hand relative inline-grid h-20 w-24 shrink-0 -rotate-3 place-items-center text-4xl leading-none text-red", className)}>
      <svg viewBox="0 0 100 80" className="absolute inset-0 size-full" aria-hidden><path d="M70 8C40 0 8 12 5 40c-3 26 26 36 50 34 26-2 42-17 40-38C93 16 68 4 38 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
      <span aria-hidden>{score}/{max}</span>
    </span>
  );
}

export function MarkedResult({ result, questionId }: { result: MarkResult; questionId: string }) {
  const { score, maxScore } = result;
  const lost = maxScore - score;
  return (
    <section aria-label="Your marked answer" className="overflow-hidden rounded-[20px] border border-line">
      <div className="flex items-center gap-5 border-b border-line bg-sheet p-5 sm:p-6">
        <ScoreCircle score={score} max={maxScore} />
        <div>
          <h3 className="text-xl font-bold">{lost === 0 ? "Full marks" : score === 0 ? "No marks this time" : `${lost} mark${lost > 1 ? "s" : ""} to find`}</h3>
          {result.summary && <p className="mt-1 leading-7 text-muted">{result.summary}</p>}
        </div>
      </div>

      {result.readingIssues && (
        <p className="flex gap-3 border-b border-line bg-partial-wash px-5 py-4 leading-7 text-partial sm:px-6"><CircleAlert className="mt-1 size-5 shrink-0" aria-hidden /><span><strong>Hard to read:</strong> {result.readingIssues} Try a sharper photo, or type that part.</span></p>
      )}

      <ol className="margin-line">
        {result.points.map((p) => <Point key={p.id} p={p} questionId={questionId} ai={result.mode === "ai"} />)}
      </ol>

      {result.mode === "ai" && (
        <div className="border-t border-line bg-sheet p-5 sm:p-6">
          {result.nextStep && <p className="leading-7"><strong>Practise next:</strong> {result.nextStep}</p>}
          <p className="mt-2 text-sm leading-6 text-muted">
            {{ high: "The marker was confident about this answer.", medium: "The marker was fairly confident. Check anything that looks off.", low: "The marker wasn't sure about this answer. Check it against the worked solution." }[result.confidence]}
            {" "}AI marking can be wrong, so treat this as a guide.
          </p>
        </div>
      )}
    </section>
  );
}

function Point({ p, questionId, ai }: { p: PointResult; questionId: string; ai: boolean }) {
  const { word, icon: Icon, cls } = LOOK[state(p)];
  return (
    <li className="relative border-b border-line py-4 pr-5 pl-[4.25rem] last:border-0">
      <span className="hand absolute top-4 left-0 w-[3.25rem] text-center text-[1.65rem] text-red" aria-hidden>{p.awarded ? p.id : p.id.replace(/^[A-Z](\d*).*/, `${p.type}0`)}</span>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className={cx("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm leading-5 font-semibold", cls)}><Icon className="size-4" aria-hidden />{word}</span>
        <span className="text-sm leading-6 text-muted">{p.id} · {TYPE_NAME[p.type]} · {p.awarded} of {p.maxMarks}</span>
      </div>
      <p className="mt-1.5 leading-7 font-medium"><Md asInline>{p.description}</Md></p>
      {p.evidence && <p className="mt-1 w-fit border-b border-[var(--rule)] pr-4 leading-8"><span className="sr-only">You wrote: </span><span className="hand text-2xl text-link">{p.evidence}</span></p>}
      {p.reason && <p className="mt-1 leading-7 text-muted">{p.reason}</p>}
      {p.adjustedByRules && <p className="mt-1 text-sm leading-6 text-red">Rule check: {p.adjustedByRules}</p>}
      {ai && <Report p={p} questionId={questionId} />}
    </li>
  );
}

function Report({ p, questionId }: { p: PointResult; questionId: string }) {
  const { me } = useSession();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | string>("idle");
  if (!me.reports) return null;
  if (status === "sent") return <p role="status" className="mt-1 text-sm text-ok">Thanks. We'll check this mark.</p>;

  const send = async () => {
    setStatus("sending");
    const res = await fetch("/api/report", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ questionId, pointId: p.id.slice(0, 8), awarded: p.awarded, description: p.description.slice(0, 600), evidence: p.evidence.slice(0, 1000), reason: p.reason.slice(0, 1000), note }),
    }).catch(() => null);
    setStatus(res?.ok ? "sent" : "The report didn't send. Try again.");
  };

  if (!open) return <button type="button" onClick={() => setOpen(true)} className="min-h-10 text-sm text-muted underline decoration-dotted underline-offset-4 hover:text-red">I think this mark is wrong</button>;
  return (
    <div className="mt-2 rounded-2xl border border-line bg-sheet p-4">
      <label className="block text-sm font-semibold" htmlFor={`note-${questionId}-${p.id}`}>What did the marker miss?</label>
      <textarea id={`note-${questionId}-${p.id}`} value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} rows={2} className="field mt-1" />
      <p className="mt-1 text-sm leading-6 text-muted">Sends this mark, the working quoted above and your note. Leave out your name.</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Button onClick={send} loading={status === "sending"}>Send report</Button>
        <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
        {status !== "idle" && status !== "sending" && <span role="alert" className="text-sm text-red">{status}</span>}
      </div>
    </div>
  );
}
