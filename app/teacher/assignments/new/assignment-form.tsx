"use client";

import { useState, useTransition } from "react";
import { createAssignment } from "../actions";
import { QUESTIONS } from "@/lib/questions";

export default function AssignmentForm() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!title.trim()) { setError("Title is required."); return; }
    if (selected.size === 0) { setError("Select at least one question."); return; }

    const formData = new FormData();
    formData.set("title", title);
    formData.set("description", description);
    formData.set("questionIds", Array.from(selected).join(","));
    formData.set("dueDate", dueDate);

    startTransition(async () => {
      const result = await createAssignment(formData);
      if (result?.error) setError(result.error);
    });
  }

  const topicGroups = QUESTIONS.reduce<Record<string, typeof QUESTIONS>>((acc, q) => {
    if (!acc[q.topic]) acc[q.topic] = [];
    acc[q.topic].push(q);
    return acc;
  }, {});

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-6">
      <div>
        <label htmlFor="title" className="font-bold">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Chapter 1 homework"
          maxLength={200}
          className="mt-1 block w-full max-w-lg rounded border border-rule bg-sheet px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="desc" className="font-bold">Description <span className="font-normal text-muted">(optional)</span></label>
        <textarea
          id="desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          maxLength={500}
          className="mt-1 block w-full max-w-lg rounded border border-rule bg-sheet px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="due" className="font-bold">Due date <span className="font-normal text-muted">(optional)</span></label>
        <input
          id="due"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="mt-1 block rounded border border-rule bg-sheet px-3 py-2 text-sm"
        />
      </div>

      <fieldset>
        <legend className="font-bold">Questions</legend>
        <p className="text-sm text-muted">{selected.size} selected</p>
        <div className="mt-3 space-y-5">
          {Object.entries(topicGroups).map(([topic, qs]) => (
            <div key={topic}>
              <p className="text-xs font-bold uppercase tracking-wide text-muted">{topic}</p>
              <ul className="mt-2 space-y-2">
                {qs.map((q) => (
                  <li key={q.id}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-md border border-rule bg-sheet p-3 hover:border-ink">
                      <input
                        type="checkbox"
                        checked={selected.has(q.id)}
                        onChange={() => toggle(q.id)}
                        className="mt-0.5 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold">{q.topic} — {q.paper}</p>
                        <p className="mt-0.5 truncate text-xs text-muted">{q.prompt.slice(0, 100)}{q.prompt.length > 100 ? "…" : ""}</p>
                        <p className="mt-0.5 text-xs text-muted">[{q.totalMarks} marks]</p>
                      </div>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="rounded bg-red-wash px-3 py-2 text-sm text-red">{error}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-ink px-6 py-3 font-bold text-paper hover:opacity-90 disabled:opacity-50"
      >
        {isPending ? "Creating…" : "Create assignment"}
      </button>
    </form>
  );
}
