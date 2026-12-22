import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { db } from "@/lib/supabase";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { getQuestion } from "@/lib/questions";

type AssignmentStatus = "not_started" | "in_progress" | "completed";

function statusFor(questionIds: string[], covered: Set<string>): AssignmentStatus {
  if (covered.size === 0) return "not_started";
  if (questionIds.every((id) => covered.has(id))) return "completed";
  return "in_progress";
}

export default async function AssignmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const user = await getAuthenticatedUser();
  if (!user) redirect(`/login?next=/assignments/${id}`);

  const supabase = db();
  if (!supabase) notFound();

  const { data: a } = await supabase
    .from("assignments")
    .select("id, title, description, question_ids, due_date, is_active")
    .eq("id", id)
    .single();

  if (!a || !a.is_active) notFound();

  const qIds: string[] = a.question_ids ?? [];
  const questions = qIds
    .map((qid) => ({ id: qid, question: getQuestion(qid) }))
    .filter((q) => q.question !== undefined);

  // Derive this student's completion status for each question.
  const { data: attemptRows } = await supabase
    .from("attempts")
    .select("question_id")
    .eq("user_id", user.id)
    .eq("assignment_id", id);

  const covered = new Set(
    (attemptRows ?? []).map((r: { question_id: string }) => r.question_id)
  );
  const status = statusFor(qIds, covered);

  const dueStr = a.due_date
    ? new Date(a.due_date + "T00:00:00").toLocaleDateString(undefined, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;
  const isOverdue = a.due_date ? new Date(a.due_date + "T23:59:59") < new Date() : false;

  // For "resume", compute remaining question IDs (not yet covered in this assignment).
  const remaining = qIds.filter((qid) => !covered.has(qid));
  const sessionUrl =
    status === "in_progress" && remaining.length > 0
      ? `/practice/session?q=${remaining.join(",")}&assignment=${a.id}`
      : `/practice/session?q=${qIds.join(",")}&assignment=${a.id}`;

  const totalMarks = questions.reduce((s, q) => s + (q.question?.totalMarks ?? 0), 0);
  const buttonLabel =
    status === "completed"
      ? "Re-attempt →"
      : status === "in_progress"
        ? "Resume →"
        : "Start assignment →";

  return (
    <section className="mx-auto max-w-2xl py-12">
      <Link href="/assignments" className="text-sm text-muted hover:text-red">
        ← All assignments
      </Link>

      <h1 className="mt-4 text-3xl font-bold">{a.title}</h1>
      {a.description && <p className="mt-2 text-muted">{a.description}</p>}

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <span className="text-muted">{questions.length} question{questions.length !== 1 ? "s" : ""}</span>
        <span className="text-muted">·</span>
        <span className="text-muted">{totalMarks} marks</span>
        {dueStr && (
          <>
            <span className="text-muted">·</span>
            <span className={isOverdue ? "font-bold text-red" : "text-muted"}>
              Due {dueStr}{isOverdue ? " — overdue" : ""}
            </span>
          </>
        )}
        <span
          className={`rounded px-1.5 py-0.5 text-xs font-bold ${
            status === "completed"
              ? "bg-ok/10 text-ok"
              : status === "in_progress"
                ? "border border-ink/30 text-ink"
                : "bg-rule text-muted"
          }`}
        >
          {status === "completed" ? "Completed" : status === "in_progress" ? "In progress" : "Not started"}
        </span>
      </div>

      {status === "in_progress" && (
        <p className="mt-3 text-sm text-muted">
          You&apos;ve answered {covered.size} of {qIds.length} question{qIds.length !== 1 ? "s" : ""}.
          {remaining.length > 0 ? ` ${remaining.length} remaining.` : ""}
        </p>
      )}
      {status === "completed" && (
        <p className="mt-3 text-sm text-ok">
          You&apos;ve completed all questions. Re-attempt to practise again.
        </p>
      )}

      <Link
        href={sessionUrl}
        className="mt-6 inline-block rounded-md bg-red px-6 py-3 font-bold text-paper hover:opacity-90"
      >
        {buttonLabel}
      </Link>

      <div className="mt-10">
        <h2 className="text-lg font-bold">Questions</h2>
        <ol className="mt-4 flex flex-col gap-3">
          {questions.map((q, i) => {
            const done = covered.has(q.id);
            return (
              <li
                key={q.id}
                className={`rounded-lg border p-4 ${done ? "border-ok/30 bg-ok/5" : "border-rule bg-sheet"}`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="shrink-0 text-sm font-bold text-muted">{i + 1}.</span>
                    <span className="font-bold">{q.question!.topic}</span>
                    <span className="text-sm text-muted">{q.question!.paper}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-sm text-muted">[{q.question!.totalMarks} marks]</span>
                    {done && <span className="text-xs font-bold text-ok">✓ done</span>}
                  </div>
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-muted">{q.question!.prompt}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
