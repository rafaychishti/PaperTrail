"use client";

import { useEffect, useRef, useState } from "react";
import type { MarkResult } from "@/lib/types";
import { AnswerBox, type Photo } from "./AnswerBox";
import { MarkedResult } from "./MarkedResult";
import { useSession } from "./session";
import { Button } from "./ui";

export function CustomMark() {
  const { me, ready, record } = useSession();
  const [prompt, setPrompt] = useState("");
  const [schemeText, setScheme] = useState("");
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<MarkResult | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (result) ref.current?.focus(); }, [result]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !schemeText.trim()) return setError("Paste both the question and its mark scheme.");
    if (!text.trim() && !photos.length) return setError("Type your answer or add a photo of your working first.");
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/mark", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ source: { type: "custom", prompt, schemeText }, answerText: text, images: photos.map(({ mediaType, data }) => ({ mediaType, data })) }) });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body) throw new Error(body?.error);
      setResult(body);
      record({ questionId: "custom", subject: "custom", topic: "custom", kind: "written", mode: "ai", score: body.score, maxScore: body.maxScore });
    } catch (e) {
      setError((e instanceof Error && !(e instanceof TypeError) && e.message) || "We couldn't reach the marker. Your work is still here, so try again.");
    }
    setBusy(false);
  };

  return (
    <>
      <form onSubmit={submit} className="card space-y-6 p-6 sm:p-8">
        {ready && !me.ai && <p className="rounded-2xl bg-partial-wash px-4 py-3 leading-7 text-partial">AI marking isn’t switched on here yet, so this page can’t mark your answer. The built-in questions still work.</p>}
        <div><label htmlFor="q" className="font-semibold">Question</label><p id="q-help" className="text-sm leading-6 text-muted">Include any numbers or tables the answer depends on.</p><textarea id="q" aria-describedby="q-help" value={prompt} onChange={(e) => setPrompt(e.target.value)} maxLength={4000} rows={4} className="field mt-2" /></div>
        <div><label htmlFor="s" className="font-semibold">Mark scheme</label><p id="s-help" className="text-sm leading-6 text-muted">One mark point per line works best, such as “M1 Uses the chain rule”.</p><textarea id="s" aria-describedby="s-help" value={schemeText} onChange={(e) => setScheme(e.target.value)} maxLength={6000} rows={5} className="field mt-2" /></div>
        <AnswerBox text={text} onText={setText} photos={photos} onPhotos={setPhotos} disabled={busy} photosOn={me.ai} />
        {error && <p role="alert" className="rounded-2xl bg-red-wash px-4 py-3 leading-7 text-red">{error}</p>}
        <Button type="submit" size="md" loading={busy} disabled={!me.ai}>{busy ? "Marking your answer" : "Mark my answer"}</Button>
        <p className="text-sm leading-6 text-muted">What you paste is sent for marking and isn’t saved or published. Only paste material you’re allowed to use.</p>
      </form>
      {result && <div ref={ref} tabIndex={-1} className="mt-8 scroll-mt-24 outline-none"><MarkedResult result={result} questionId="custom" /></div>}
    </>
  );
}
