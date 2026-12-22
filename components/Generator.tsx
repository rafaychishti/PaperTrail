"use client";

import { Sparkles } from "lucide-react";
import { useState } from "react";
import type { Question } from "@/lib/types";
import { QuestionCard, type Place } from "./QuestionCard";
import { useSession } from "./session";
import { Button, pill } from "./ui";

const KINDS = [["written", "Written"], ["mcq", "Multiple choice"]] as const;
const LEVELS = [["easier", "Easier"], ["standard", "Standard"], ["harder", "Harder"]] as const;

export function Generator({ place, topicTitle }: { place: Place; topicTitle: string }) {
  const { me } = useSession();
  const [level, setLevel] = useState<(typeof LEVELS)[number][0]>("standard");
  const [kind, setKind] = useState<(typeof KINDS)[number][0]>("written");
  const [made, setMade] = useState<Question[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (!me.ai) return null;

  const make = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...place, difficulty: level, kind }) });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body) throw new Error(body?.error);
      setMade((m) => [...m, body]);
    } catch (e) {
      setError((e instanceof Error && !(e instanceof TypeError) && e.message) || "We couldn't write a question just now. Try again.");
    }
    setBusy(false);
  };

  return (
    <div className="space-y-6">
      {made.map((q, i) => (
        <div key={q.id}>
          <QuestionCard q={q} label={`New question ${i + 1}`} place={place} />
          <p className="mt-2 px-2 text-sm leading-6 text-muted">Written by AI, then solved a second time by AI to check it. No teacher has seen it, so if the answer looks wrong, trust your working.</p>
        </div>
      ))}
      <section className="rounded-[20px] border border-line bg-brand-faint p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold"><Sparkles className="size-5 text-link" aria-hidden />{made.length ? "Another one?" : "Never run out of questions"}</h2>
        <p className="mt-1 leading-7 text-muted">Get a brand-new question on {topicTitle.toLowerCase()}, as many as you need up to your daily limit.</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <div role="group" aria-label="Question type" className="flex flex-wrap gap-2">{KINDS.map(([v, l]) => <button key={v} type="button" aria-pressed={kind === v} onClick={() => setKind(v)} className={pill(kind === v)}>{l}</button>)}</div>
          <div role="group" aria-label="Difficulty" className="flex flex-wrap gap-2">{LEVELS.map(([v, l]) => <button key={v} type="button" aria-pressed={level === v} onClick={() => setLevel(v)} className={pill(level === v)}>{l}</button>)}</div>
          <Button onClick={make} loading={busy}>{busy ? "Writing and checking it" : "Write me a question"}</Button>
        </div>
        {error && <p role="alert" className="mt-3 text-red">{error}</p>}
      </section>
    </div>
  );
}
