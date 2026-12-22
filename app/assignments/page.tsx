import Link from "next/link";
import { redirect } from "next/navigation";
import { db } from "@/lib/supabase";
import { getAuthenticatedUser } from "@/lib/supabase-auth";

type Assignment = {
  id: string;
  title: string;
  description: string | null;
  question_ids: string[];
  due_date: string | null;
  created_at: string;
};

type AssignmentStatus = "not_started" | "in_progress" | "completed";

function statusFor(questionIds: string[], covered: Set<string>): AssignmentStatus {
  if (covered.size === 0) return "not_started";
  if (questionIds.every((id) => covered.has(id))) return "completed";
  return "in_progress";
}

function StatusBadge({ status }: { status: AssignmentStatus }) {
  const cls =
    status === "completed"
      ? "bg-ok-wash text-ok"
      : status === "in_progress"
        ? "bg-brand-wash text-brand"
        : "bg-rule text-muted";
  const label =
    status === "completed" ? "Completed" : status === "in_progress" ? "In progress" : "Not started";
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${cls}`}>{label}</span>;
}

export default async function AssignmentsPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login?next=/assignments");

  const supabase = db();
  const { data } = supabase
    ? await supabase
        .from("assignments")
        .select("id, title, description, question_ids, due_date, created_at")
        .eq("is_active", true)
        .order("due_date", { ascending: true, nullsFirst: false })
        .order("created_at", { ascending: false })
        .limit(50)
    : { data: null };

  const assignments = (data ?? []) as Assignment[];

  // Derive completion status from actual attempts — single batch query.
  const statusMap: Record<string, AssignmentStatus> = {};
  const assignmentIds = assignments.map((a) => a.id);

  if (supabase && assignmentIds.length > 0) {
    const { data: attemptRows } = await supabase
      .from("attempts")
      .select("assignment_id, question_id")
      .eq("user_id", user.id)
      .in("assignment_id", assignmentIds);

    const covered: Record<string, Set<string>> = {};
    for (const row of (attemptRows ?? []) as { assignment_id: string; question_id: string }[]) {
      if (!row.assignment_id) continue;
      if (!covered[row.assignment_id]) covered[row.assignment_id] = new Set();
      covered[row.assignment_id].add(row.question_id);
    }
    for (const a of assignments) {
      statusMap[a.id] = statusFor(a.question_ids, covered[a.id] ?? new Set());
    }
  } else {
    for (const a of assignments) statusMap[a.id] = "not_started";
  }

  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">Assignments</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">Your assignments</h1>
      <p className="mt-2 text-muted">
        Work through these sets and get instant AI feedback on each question.
      </p>

      {assignments.length === 0 ? (
        <div className="mt-10 rounded-xl border border-rule bg-sheet px-6 py-10 text-center">
          <p className="font-medium text-ink">No active assignments yet.</p>
          <p className="mt-1 text-sm text-muted">
            Check back later, or{" "}
            <Link
              href="/practice/setup"
              className="font-medium underline underline-offset-4 hover:text-brand"
            >
              start a free practice session
            </Link>
            .
          </p>
        </div>
      ) : (
        <ul className="mt-8 flex flex-col gap-3">
          {assignments.map((a) => {
            const status = statusMap[a.id] ?? "not_started";
            const dueStr = a.due_date
              ? new Date(a.due_date + "T00:00:00").toLocaleDateString(undefined, {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : null;
            const isOverdue = a.due_date ? new Date(a.due_date + "T23:59:59") < new Date() : false;
            return (
              <li key={a.id}>
                <Link
                  href={`/assignments/${a.id}`}
                  className="group flex flex-col gap-2 rounded-2xl border border-rule bg-sheet p-5 transition-all hover:border-brand hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-ink transition-colors group-hover:text-brand">
                      {a.title}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted">
                        {a.question_ids.length} question{a.question_ids.length !== 1 ? "s" : ""}
                      </span>
                      <StatusBadge status={status} />
                    </div>
                  </div>
                  {a.description && <p className="text-sm text-muted">{a.description}</p>}
                  {dueStr && (
                    <p className={`text-xs font-medium ${isOverdue ? "text-red" : "text-muted"}`}>
                      Due {dueStr}
                      {isOverdue ? " — overdue" : ""}
                    </p>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
