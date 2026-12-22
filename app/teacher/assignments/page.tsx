import Link from "next/link";
import { db } from "@/lib/supabase";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { redirect } from "next/navigation";
import { toggleAssignment } from "./actions";

type Assignment = {
  id: string;
  title: string;
  description: string | null;
  question_ids: string[];
  due_date: string | null;
  is_active: boolean;
  created_at: string;
};

type CompletionStats = { started: number; completed: number };

export default async function TeacherAssignmentsPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login?next=/teacher/assignments");

  const supabase = db();
  const { data } = supabase
    ? await supabase
        .from("assignments")
        .select("id, title, description, question_ids, due_date, is_active, created_at")
        .eq("created_by", user.id)
        .order("created_at", { ascending: false })
    : { data: null };

  const assignments = (data ?? []) as Assignment[];

  // Batch-query completion analytics for all assignments in one round-trip.
  const completionMap: Record<string, CompletionStats> = {};
  const assignmentIds = assignments.map((a) => a.id);

  if (supabase && assignmentIds.length > 0) {
    const { data: attemptRows } = await supabase
      .from("attempts")
      .select("assignment_id, user_id, question_id")
      .in("assignment_id", assignmentIds)
      .not("user_id", "is", null);

    // Build assignment_id → { userId → Set<questionId> }
    const byAssignment: Record<string, Record<string, Set<string>>> = {};
    for (const row of (attemptRows ?? []) as {
      assignment_id: string;
      user_id: string;
      question_id: string;
    }[]) {
      if (!row.assignment_id || !row.user_id) continue;
      if (!byAssignment[row.assignment_id]) byAssignment[row.assignment_id] = {};
      if (!byAssignment[row.assignment_id][row.user_id])
        byAssignment[row.assignment_id][row.user_id] = new Set();
      byAssignment[row.assignment_id][row.user_id].add(row.question_id);
    }

    for (const a of assignments) {
      const userMap = byAssignment[a.id] ?? {};
      const started = Object.keys(userMap).length;
      const completed = Object.values(userMap).filter((s) =>
        a.question_ids.every((qid) => s.has(qid))
      ).length;
      completionMap[a.id] = { started, completed };
    }
  }

  return (
    <section className="max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Teacher</p>
          <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight">Assignments</h1>
          <p className="mt-1 text-sm text-muted">
            {assignments.length} assignment{assignments.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/teacher/assignments/new"
          className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white shadow-[0_6px_20px_rgba(100,85,245,.35)] transition-colors hover:bg-brand-dark"
        >
          + New assignment
        </Link>
      </div>

      {assignments.length === 0 ? (
        <div className="mt-10 text-muted">
          <p>No assignments yet.</p>
          <Link
            href="/teacher/assignments/new"
            className="mt-2 inline-block font-bold underline underline-offset-4 hover:text-brand"
          >
            Create your first assignment →
          </Link>
        </div>
      ) : (
        <ul className="mt-6 flex flex-col gap-4">
          {assignments.map((a) => {
            const dueStr = a.due_date
              ? new Date(a.due_date + "T00:00:00").toLocaleDateString(undefined, {
                  day: "numeric",
                  month: "short",
                })
              : null;
            const stats = completionMap[a.id] ?? { started: 0, completed: 0 };
            const inProgress = stats.started - stats.completed;
            return (
              <li key={a.id} className="rounded-lg border border-rule bg-sheet p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <Link
                      href={`/teacher/assignments/${a.id}`}
                      className="font-bold hover:text-brand"
                    >
                      {a.title}
                    </Link>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        a.is_active ? "bg-ok-wash text-ok" : "bg-rule text-muted"
                      }`}
                    >
                      {a.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <span className="text-xs text-muted">
                    {a.question_ids.length} question{a.question_ids.length !== 1 ? "s" : ""}
                    {dueStr ? ` · Due ${dueStr}` : ""}
                  </span>
                </div>
                {a.description && <p className="mt-1 text-sm text-muted">{a.description}</p>}

                {/* Completion stats */}
                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                  {stats.started === 0 ? (
                    <span className="text-muted">No submissions yet</span>
                  ) : (
                    <>
                      <span className="text-ok font-bold">{stats.completed} completed</span>
                      {inProgress > 0 && (
                        <span className="text-muted">{inProgress} in progress</span>
                      )}
                      <span className="text-muted">{stats.started} started total</span>
                    </>
                  )}
                  <Link
                    href={`/teacher/assignments/${a.id}`}
                    className="ml-auto text-xs text-muted underline underline-offset-4 hover:text-brand"
                  >
                    View details →
                  </Link>
                </div>

                <div className="mt-2 flex flex-wrap gap-3 border-t border-rule/50 pt-2">
                  <form action={toggleAssignment}>
                    <input type="hidden" name="id" value={a.id} />
                    <input type="hidden" name="isActive" value={String(a.is_active)} />
                    <button
                      type="submit"
                      className="text-xs text-muted underline underline-offset-4 hover:text-brand"
                    >
                      {a.is_active ? "Deactivate" : "Activate"}
                    </button>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
