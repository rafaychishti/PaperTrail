"use client";

import { ChevronDown, CircleCheck, CircleX, MessageCircle, PencilLine, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { MarkResult, McqQuestion, Question, WrittenQuestion } from "@/lib/types";
import { speak } from "@/lib/speak";
import { setTutorContext } from "@/lib/tutor-context";
import { AnswerBox, type Photo } from "./AnswerBox";
import { MarkedResult } from "./MarkedResult";
import { Md } from "./Md";
import { useSession } from "./session";
import { Button, Chip, cx } from "./ui";

export type Place = { subject: string; topic: string };
type Props<Q> = { q: Q; label: string; place: Place; tutorInNewTab?: boolean; onDone?: (score: number, max: number) => void };

export function QuestionCard({ q, label, place, onDone, tutorInNewTab }: Props<Question>) {
  return (
    <article id={q.id} aria-label={label} className="card scroll-mt-24 p-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold text-muted">{label}</h2>
        <Chip>{q.marks} mark{q.marks > 1 ? "s" : ""}</Chip>
      </div>
      <div className="prose-sm-pt mt-4 text-[1.05rem]"><Md>{q.prompt}</Md></div>
      {q.kind === "mcq" ? <Mcq q={q} label={label} place={place} onDone={onDone} /> : <Written q={q} label={label} place={place} onDone={onDone} tutorInNewTab={tutorInNewTab} />}
    </article>
  );
}

function Solution({ q, open = false }: { q: Question; open?: boolean }) {
  return (
    <details open={open} className="group mt-5 border-t border-line pt-5">
      <summary className="flex min-h-12 items-center gap-3 rounded-2xl bg-paper px-4 font-semibold hover:text-link">
        <CircleCheck className="size-5 text-link" aria-hidden /><span className="group-open:hidden">Show worked solution</span><span className="hidden group-open:inline">Hide worked solution</span>
        <ChevronDown className="ml-auto size-5 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="prose-sm-pt mt-3 rounded-2xl bg-paper p-5"><Md>{q.solution}</Md></div>
    </details>
  );
}

function Mcq({ q, place, onDone }: Props<McqQuestion>) {
  const { record } = useSession();
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const right = picked === q.answer;
  const pick = (i: number) => {
    if (done) return;
    setPicked(i);
    const score = i === q.answer ? 1 : 0;
    record({ questionId: q.id, ...place, kind: "mcq", mode: "auto", score, maxScore: 1 });
    onDone?.(score, 1);
  };
  return (
    <>
      <div role="group" aria-label="Choose one answer" className="mt-5 grid gap-2 sm:grid-cols-2">
        {q.options.map((o, i) => {
          const correct = done && i === q.answer;
          const wrong = done && i === picked && !right;
          return (
            <button key={i} type="button" onClick={() => pick(i)} aria-disabled={done} aria-pressed={i === picked}
              className={cx("flex min-h-[52px] items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors", correct ? "border-ok-line bg-ok-wash" : wrong ? "border-red-line bg-red-wash" : "border-line bg-paper", done ? "cursor-default" : "hover:border-link hover:bg-brand-faint", done && !correct && !wrong && "opacity-60")}>
              <span className="font-bold text-link">{"ABCD"[i]}.</span>
              <span className="sr-only">{speak(o)}</span>
              <span className="flex-1" aria-hidden><Md asInline>{o}</Md></span>
              {correct && <CircleCheck className="size-5 shrink-0 text-ok" aria-label="Correct answer" />}
              {wrong && <CircleX className="size-5 shrink-0 text-red" aria-label="Your answer, incorrect" />}
            </button>
          );
        })}
      </div>
      <div role="status">
        {done && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className={cx("flex items-center gap-2 font-semibold", right ? "text-ok" : "text-red")}>
              {right ? <CircleCheck className="size-5" aria-hidden /> : <CircleX className="size-5" aria-hidden />}
              {right ? "Correct." : `Not this one. The answer is ${"ABCD"[q.answer]}.`}
            </p>
          </div>
        )}
      </div>
      {done && <Solution q={q} open={!right} />}
    </>
  );
}

function Written({ q, label, place, onDone, tutorInNewTab }: Props<WrittenQuestion>) {
  const { me, ready, record } = useSession();
  const router = useRouter();
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [phase, setPhase] = useState<"answer" | "marking" | "self" | "done">("answer");
  const [error, setError] = useState("");
  const [result, setResult] = useState<MarkResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const generated = q.id.startsWith("gen-");

  useEffect(() => { if (phase === "done") resultRef.current?.focus({ preventScroll: false }); }, [phase]);

  const finish = (r: MarkResult) => {
    setResult(r);
    setPhase("done");
    record({ questionId: q.id, ...place, kind: "written", mode: r.mode, score: r.score, maxScore: r.maxScore });
    onDone?.(r.score, r.maxScore);
  };

  const mark = async () => {
    if (!text.trim() && !photos.length) return setError("Type your answer or add a photo of your working first.");
    setError("");
    setPhase("marking");
    try {
      const res = await fetch("/api/mark", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({
          source: generated ? { type: "generated", prompt: q.prompt, scheme: q.scheme } : { type: "bank", questionId: q.id },
          answerText: text, images: photos.map(({ mediaType, data }) => ({ mediaType, data })),
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body) throw new Error(body?.error);
      finish(body);
    } catch (e) {
      setError((e instanceof Error && !(e instanceof TypeError) && e.message) || "We couldn't reach the marker. Your answer is still here, so check your connection and try again.");
      setPhase("answer");
    }
  };

  const askTutor = () => {
    const marks = result?.points.map((p) => `${p.id} (${p.awarded}/${p.maxMarks}) ${p.description}. Marker said: ${p.reason || "no comment"}`).join("\n");
    setTutorContext({
      label: `${label}${result ? `, ${result.score}/${result.maxScore}` : ""}`,
      text: `Question:\n${q.prompt}\n\nMark scheme:\n${q.scheme.map((p) => `${p.id}: ${p.description}`).join("\n")}\n\nWorked solution:\n${q.solution}\n\nStudent's answer:\n${text.trim() || "(photo, not shown here)"}${marks ? `\n\nMarks given:\n${marks}` : ""}`.slice(0, 9000),
      starter: result && result.score < result.maxScore ? "Why did I lose marks on this question?" : "Can you talk me through this question?",
    });
    // A new tab gets a copy of this tab's session storage, and the practice set stays open.
    if (tutorInNewTab) window.open("/tutor", "_blank");
    else router.push("/tutor");
  };

  const busy = phase === "marking";
  return (
    <>
      <div className="mt-5"><AnswerBox text={text} onText={setText} photos={photos} onPhotos={setPhotos} disabled={phase !== "answer"} photosOn={me.ai} /></div>
      {(phase === "answer" || busy) && (
        <>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            {me.ai && <Button onClick={mark} loading={busy}><PencilLine className={cx("size-4", busy && "hidden")} aria-hidden />{busy ? "Marking your answer" : "Mark my answer"}</Button>}
            <Button variant={me.ai ? "outline" : "primary"} disabled={busy || !ready} onClick={() => { setError(""); setPhase("self"); }}>Mark it myself</Button>
          </div>
          <p role="status" className="mt-3 text-sm leading-6 text-muted">
            {busy ? "Checking each mark point against your working. This usually takes under 30 seconds." : ready && !me.ai ? "AI marking isn't switched on here yet, so compare your answer with the mark scheme." : ""}
          </p>
        </>
      )}
      {error && <p role="alert" className="mt-3 rounded-2xl bg-red-wash px-4 py-3 leading-7 text-red">{error}</p>}
      {phase === "self" && <SelfMark q={q} onFinish={finish} onCancel={() => setPhase("answer")} />}
      {phase === "done" && result && (
        <div ref={resultRef} tabIndex={-1} className="mt-6 scroll-mt-24 outline-none">
          <MarkedResult result={result} questionId={q.id} />
          <Solution q={q} open={result.score < result.maxScore} />
          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => { setResult(null); setPhase("answer"); }}><RotateCcw className="size-4" aria-hidden />Try again</Button>
            {me.ai && <Button onClick={askTutor}><MessageCircle className="size-4" aria-hidden />Ask the tutor about this</Button>}
          </div>
        </div>
      )}
    </>
  );
}

function SelfMark({ q, onFinish, onCancel }: { q: WrittenQuestion; onFinish: (r: MarkResult) => void; onCancel: () => void }) {
  const [got, setGot] = useState<Record<string, boolean>>({});
  const submit = () => {
    const points = q.scheme.map((p) => ({ id: p.id, type: p.type, maxMarks: p.marks, description: p.description, awarded: got[p.id] ? p.marks : 0, evidence: "", reason: "" }));
    onFinish({
      points, score: points.reduce((n, p) => n + p.awarded, 0), maxScore: q.marks, summary: "You marked this one yourself.",
      nextStep: "", confidence: "high", readingIssues: "", ruleAdjustments: 0, mode: "self",
    });
  };
  return (
    <div className="mt-5 rounded-[20px] border border-line bg-paper p-5">
      <h3 className="font-bold">Tick each point your working shows</h3>
      <p className="mt-1 text-sm leading-6 text-muted">Be strict: only tick a point if you can put your finger on the line that earns it.</p>
      <ul className="mt-3 divide-y divide-line">
        {q.scheme.map((p) => (
          <li key={p.id}>
            <label className="flex min-h-12 cursor-pointer items-start gap-3 py-3 leading-7">
              <input type="checkbox" checked={Boolean(got[p.id])} onChange={(e) => setGot({ ...got, [p.id]: e.target.checked })} className="mt-1 size-5 shrink-0 accent-[var(--brand)]" />
              <span className="hand w-9 shrink-0 text-2xl leading-7 text-red">{p.id}</span>
              <span><Md asInline>{p.description}</Md></span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-3"><Button onClick={submit}>Save my mark</Button><Button variant="outline" onClick={onCancel}>Back to my answer</Button></div>
    </div>
  );
}
