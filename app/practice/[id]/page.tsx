import { notFound } from "next/navigation";
import { getQuestion, QUESTIONS } from "@/lib/questions";
import MarkingDesk from "@/components/MarkingDesk";
import { isDemo } from "@/lib/mode";

export function generateStaticParams() {
  return QUESTIONS.map((q) => ({ id: q.id }));
}

export default async function PracticePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const q = getQuestion(id);
  if (!q) notFound();

  return (
    <div className="max-w-3xl">
      {/* Overline breadcrumb */}
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">
        {q.subject} · {q.paper}
      </p>

      <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">{q.topic}</h1>

      {/* Info pills */}
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-brand-wash px-4 py-1 text-sm font-medium text-ink">
          {q.totalMarks} mark{q.totalMarks !== 1 ? "s" : ""}
        </span>
        <span className="rounded-full bg-brand-wash px-4 py-1 text-sm font-medium text-ink">
          AI marked
        </span>
      </div>

      {/* Question card */}
      <div className="mt-5 rounded-2xl border border-rule bg-sheet px-6 py-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="whitespace-pre-line text-[1.05rem] leading-relaxed text-ink">{q.prompt}</div>
          <span className="shrink-0 rounded-full bg-brand-wash px-3 py-1 text-sm font-semibold text-ink">
            [{q.totalMarks} mark{q.totalMarks !== 1 ? "s" : ""}]
          </span>
        </div>
      </div>

      <div className="mt-8">
        <MarkingDesk questionId={q.id} demo={isDemo()} />
      </div>
    </div>
  );
}
