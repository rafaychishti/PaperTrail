"use client";

import { useState } from "react";
import type { Flashcard } from "@/lib/study-content";

type CardState = "front" | "back";
type CardResult = "know" | "dont-know" | null;

export default function FlashcardSession({
  flashcards,
  chapterName,
}: {
  flashcards: Flashcard[];
  chapterName: string;
}) {
  const [index, setIndex] = useState(0);
  const [cardState, setCardState] = useState<CardState>("front");
  const [results, setResults] = useState<CardResult[]>(new Array(flashcards.length).fill(null));
  const [finished, setFinished] = useState(false);

  if (flashcards.length === 0) {
    return (
      <div className="rounded-2xl border border-rule bg-sheet p-8 text-center text-muted">
        No flashcards available for this chapter yet.
      </div>
    );
  }

  const card = flashcards[index];
  const known = results.filter((r) => r === "know").length;
  const dontKnow = results.filter((r) => r === "dont-know").length;

  const handleFlip = () => setCardState((s) => (s === "front" ? "back" : "front"));

  const handleResult = (result: "know" | "dont-know") => {
    const newResults = [...results];
    newResults[index] = result;
    setResults(newResults);
    if (index < flashcards.length - 1) {
      setIndex(index + 1);
      setCardState("front");
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setCardState("front");
    setResults(new Array(flashcards.length).fill(null));
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((known / flashcards.length) * 100);
    return (
      <div className="rounded-2xl border border-rule bg-sheet p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">Session complete</p>
        <p
          className={`mt-3 text-6xl font-extrabold tabular-nums ${
            pct >= 70 ? "text-ok" : pct >= 40 ? "text-warning" : "text-red"
          }`}
        >
          {pct}%
        </p>
        <p className="mt-2 text-muted">
          {known} of {flashcards.length} cards you knew
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <div className="rounded-xl border border-rule bg-ok-wash px-5 py-3 text-center">
            <p className="text-2xl font-extrabold text-ok">{known}</p>
            <p className="text-xs text-muted">Know</p>
          </div>
          <div className="rounded-xl border border-rule bg-red-wash px-5 py-3 text-center">
            <p className="text-2xl font-extrabold text-red">{dontKnow}</p>
            <p className="text-xs text-muted">Don&apos;t know</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {dontKnow > 0 && (
            <button
              onClick={handleRestart}
              className="rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white shadow-[0_6px_20px_rgba(100,85,245,.35)] transition-colors hover:bg-brand-dark"
            >
              Retry {dontKnow} missed cards
            </button>
          )}
          <button
            onClick={handleRestart}
            className="rounded-full border border-rule px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            Restart all
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Progress rail */}
      <div className="mb-4 flex items-center gap-3">
        <div className="flex-1 overflow-hidden rounded-full bg-rule h-2">
          <div
            className="h-full rounded-full bg-brand transition-all"
            style={{ width: `${((index) / flashcards.length) * 100}%` }}
          />
        </div>
        <span className="shrink-0 text-sm text-muted tabular-nums">
          {index + 1} / {flashcards.length}
        </span>
      </div>

      {/* Card */}
      <div
        className="cursor-pointer rounded-2xl border-2 border-rule bg-sheet p-8 shadow-sm transition-all hover:border-brand hover:shadow-md"
        onClick={handleFlip}
        role="button"
        aria-label={cardState === "front" ? "Card front. Click to flip." : "Card back. Click to flip."}
      >
        <div className="mb-3 flex items-center justify-between">
          <span
            className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
              cardState === "front"
                ? "bg-brand-wash text-brand"
                : "bg-ok-wash text-ok"
            }`}
          >
            {cardState === "front" ? "Question" : "Answer"}
          </span>
          <span className="text-xs text-muted">tap to flip</span>
        </div>
        <p className="mt-2 text-center text-lg font-semibold leading-relaxed text-ink">
          {cardState === "front" ? card.front : card.back}
        </p>
      </div>

      {/* Know / Don't know buttons */}
      {cardState === "back" && (
        <div className="mt-5 flex gap-4">
          <button
            onClick={() => handleResult("dont-know")}
            className="flex-1 rounded-xl border-2 border-red bg-red-wash py-3 text-sm font-bold text-red transition-colors hover:bg-red hover:text-white"
          >
            ✗ Don&apos;t know
          </button>
          <button
            onClick={() => handleResult("know")}
            className="flex-1 rounded-xl border-2 border-ok bg-ok-wash py-3 text-sm font-bold text-ok transition-colors hover:bg-ok hover:text-white"
          >
            ✓ Know it
          </button>
        </div>
      )}

      {cardState === "front" && (
        <button
          onClick={handleFlip}
          className="mt-5 w-full rounded-xl border border-rule bg-sheet py-3 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
        >
          Tap to reveal answer
        </button>
      )}

      {/* Chapter name */}
      <p className="mt-4 text-center text-xs text-muted">{chapterName} · Cambridge 9709</p>
    </div>
  );
}
