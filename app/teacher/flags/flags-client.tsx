"use client";

import { useTransition, useState } from "react";
import { resolveFlag } from "./actions";
import type { FlagWithContext } from "./page";

type ResolveState = "idle" | "pending" | "done" | "error";

function FlagCard({ flag }: { flag: FlagWithContext }) {
  const [state, setState] = useState<ResolveState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [isPending, startTransition] = useTransition();

  async function handleResolve(resolution: "upheld" | "overridden", overrideAwarded?: number) {
    setState("pending");
    setErrorMsg("");
    const formData = new FormData();
    formData.set("flagId", flag.flagId);
    formData.set("resolution", resolution);
    if (overrideAwarded !== undefined) {
      formData.set("overrideAwarded", String(overrideAwarded));
    }
    startTransition(async () => {
      const result = await resolveFlag(formData);
      if (result?.error) {
        setState("error");
        setErrorMsg(result.error);
      } else {
        setState("done");
      }
    });
  }

  if (state === "done") {
    return (
      <li className="rounded-lg border border-rule bg-wash p-4 text-sm text-muted">
        Flag <span className="font-mono">{flag.flagId.slice(0, 8)}</span> resolved.
      </li>
    );
  }

  const awardedText = flag.point
    ? `${flag.point.awarded}/${flag.point.maxMarks}`
    : "?/?";
  const isBusy = isPending || state === "pending";
  const maxMarks = flag.point?.maxMarks ?? 1;

  return (
    <li className="rounded-lg border border-rule bg-sheet p-5">
      {/* Header: topic + mark point */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
        <div>
          <span className="font-bold">{flag.topic}</span>
          <span className="ml-2 rounded bg-wash px-1.5 py-0.5 text-xs font-mono text-muted">{flag.pointId}</span>
          {flag.point && (
            <span className="ml-2 text-sm text-muted">
              [{flag.point.type}] {flag.point.description}
            </span>
          )}
        </div>
        <span className="text-xs text-muted">
          {new Date(flag.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
        </span>
      </div>

      {/* AI decision */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted">AI evidence</p>
          <p className="mt-1 text-sm">{flag.point?.evidence ?? <span className="text-muted italic">No evidence recorded</span>}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted">AI reason</p>
          <p className="mt-1 text-sm">{flag.point?.reason ?? <span className="text-muted italic">No reason recorded</span>}</p>
        </div>
      </div>

      {/* AI decision + student answer */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted">AI decision</p>
          <p className="mt-1">
            <span className="circled inline-block px-2 py-0.5 text-sm font-bold text-red">{awardedText}</span>
            <span className="ml-2 text-sm text-muted">marks awarded</span>
          </p>
        </div>
        {flag.answerText && (
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Student&apos;s answer</p>
            <p className="mt-1 max-h-24 overflow-y-auto rounded border border-rule bg-wash p-2 text-sm">{flag.answerText}</p>
          </div>
        )}
      </div>

      {/* Student's flag note */}
      {flag.note && (
        <div className="mt-4">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Student&apos;s note</p>
          <blockquote className="mt-1 border-l-4 border-margin pl-3 text-sm italic text-ink">{flag.note}</blockquote>
        </div>
      )}

      {/* Error */}
      {state === "error" && (
        <p className="mt-3 rounded bg-red-wash px-3 py-2 text-sm text-red" role="alert">{errorMsg}</p>
      )}

      {/* Action buttons */}
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          disabled={isBusy}
          onClick={() => handleResolve("upheld")}
          className="rounded-md bg-ink px-4 py-2 text-sm font-bold text-paper hover:opacity-90 disabled:opacity-50"
          aria-label={`Uphold AI decision for flag ${flag.flagId.slice(0, 8)}`}
        >
          Uphold (keep AI decision)
        </button>
        <button
          type="button"
          disabled={isBusy}
          onClick={() => handleResolve("overridden", 0)}
          className="rounded-md border border-ink/30 px-4 py-2 text-sm font-bold hover:border-red hover:text-red disabled:opacity-50"
          aria-label={`Override to 0 marks for flag ${flag.flagId.slice(0, 8)}`}
        >
          Override — 0 marks
        </button>
        <button
          type="button"
          disabled={isBusy}
          onClick={() => handleResolve("overridden", maxMarks)}
          className="rounded-md border border-ink/30 px-4 py-2 text-sm font-bold hover:border-ok hover:text-ok disabled:opacity-50"
          aria-label={`Override to full marks (${maxMarks}) for flag ${flag.flagId.slice(0, 8)}`}
        >
          Override — full marks ({maxMarks})
        </button>
      </div>
    </li>
  );
}

export default function FlagsClient({ flags }: { flags: FlagWithContext[] }) {
  return (
    <ul className="mt-6 flex flex-col gap-5" aria-label="Pending flags">
      {flags.map((flag) => (
        <FlagCard key={flag.flagId} flag={flag} />
      ))}
    </ul>
  );
}
