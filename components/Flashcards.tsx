"use client";

import { RotateCw } from "lucide-react";
import { useState } from "react";
import { speak } from "@/lib/speak";
import { Md } from "./Md";

export function Flashcards({ cards }: { cards: [string, string][] }) {
  const [all, setAll] = useState(false);
  const shown = all ? cards : cards.slice(0, 6);
  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{shown.map(([f, b]) => <li key={f}><Card front={f} back={b} /></li>)}</ul>
      {cards.length > 6 && <button type="button" onClick={() => setAll(!all)} className="mt-4 min-h-11 font-semibold text-link hover:underline">{all ? "Show fewer" : `Show all ${cards.length} cards`}</button>}
    </>
  );
}
function Card({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button type="button" aria-pressed={flipped} onClick={() => setFlipped(!flipped)} className={`flex size-full min-h-44 flex-col rounded-[20px] border p-5 text-left leading-7 transition-colors ${flipped ? "border-link bg-brand-faint" : "border-line bg-sheet hover:border-link"}`}>
      <span className="text-sm font-semibold text-muted">{flipped ? "Answer" : "Recall"}</span>
      <span aria-live="polite" className="sr-only">{speak(flipped ? back : front)}</span>
      <span aria-hidden className="mt-2 font-medium"><Md asInline>{flipped ? back : front}</Md></span>
      <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm text-link"><RotateCw className="size-3.5" aria-hidden />{flipped ? "Show the question" : "Show the answer"}</span>
    </button>
  );
}
