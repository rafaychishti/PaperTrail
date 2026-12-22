import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { db } from "@/lib/supabase";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";
import { getQuestion } from "@/lib/questions";

type AttemptRow = {
  user_id: string;
  question_id: string;
  score: number;
  max_score: number;
  created_at: string;
};

type ProfileRow = {
  user_id: string;
  display_name: string;
};

type StudentSummary = {
  userId: string;
  displayName: string;
  // question_id → { score, maxScore } (latest attempt)
  byQuestion: Record<string, { score: number; maxScore: number }>;
  status: "completed" | "in_progress";
};

export default async function TeacherAssignmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await getAuthenticatedUser();
  if (!user) redirect(`/login?next=/teacher/assignments/${id}`);

  // Role check (layout handles it, but double-check here too)
  const profile = await getProfile(user.id);
  const role = profile?.role ?? "student";
  if (role !== "teacher" && role !== "admin") notFound();

  const supabase = db();
  if (!supabase) notFound();

  // Fetch assignment — must be owned by this teacher
  const { data: a } = await supabase
    .from("assignments")
    .select("id, title, description, question_ids, due_date, is_active, created_at")
    .eq("id", id)
    .eq("created_by", user.id)
    .single();

  if (!a) notFound();

  const qIds: string[] = a.question_ids ?? [];
  const questions = qIds
    .map((qid) => ({ id: qid, question: getQuestion(qid) }))
    .filter((q) => q.question !== undefined);

  // Fetch all attempts for this assignment (all students)
  const { data: rawAttempts } = await supabase
    .from("attempts")
    .select("user_id, question_id, score, max_score, created_at")
    .eq("assignment_id", id)
    .not("user_id", "is", null)
    .order("created_at", { ascending: false });

  const attempts = (rawAttempts ?? []) as AttemptRow[];

  // Build per-student, per-question latest attempt (since ordered DESC, first occurrence wins)
  const studentMap: Record<string, Record<string, { score: number; maxScore: number }>> = {};
  for (const row of attempts) {
    if (!row.user_id) continue;
    if (!studentMap[row.user_id]) studentMap[row.user_id] = {};
    if (!studentMap[row.user_id][row.question_id]) {
      studentMap[row.user_id][row.question_id] = { score: row.score, maxScore: row.max_score };
    }
  }

  const distinctUserIds = Object.keys(studentMap);

  // Fetch display names for all participating students
  const profileMap: Record<string, string> = {};
  if (distinctUserIds.length > 0) {
    const { data: profileRows } = await supabase
      .from("profiles")
      .select("user_id, display_name")
      .in("user_id", distinctUserIds);

    for (const p of (profileRows ?? []) as ProfileRow[]) {
      profileMap[p.user_id] = p.display_name || `User …${p.user_id.slice(-6)}`;
    }
  }

  // Build student summaries
  const students: StudentSummary[] = distinctUserIds.map((uid) => {
    const byQuestion = studentMap[uid];
    const coveredQIds = new Set(Object.keys(byQuestion));
    const isComplete = qIds.every((qid) => coveredQIds.has(qid));
    return {
      userId: uid,
      displayName: profileMap[uid] ?? `User …${uid.slice(-6)}`,
      byQuestion,
      status: isComplete ? "completed" : "in_progress",
    };
  });

  // Sort: completed first, then in_progress; within each group alphabetically
  students.sort((a, b) => {
    if (a.status !== b.status) return a.status === "completed" ? -1 : 1;
    return a.displayName.localeCompare(b.displayName);
  });

  const completedCount = students.filter((s) => s.status === "completed").length;
  const inProgressCount = students.filter((s) => s.status === "in_progress").length;

  const dueStr = a.due_date
    ? new Date(a.due_date + "T00:00:00").toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;
  const isOverdue = a.due_date ? new Date(a.due_date + "T23:59:59") < new Date() : false;

  const totalMarks = questions.reduce((s, q) => s + (q.question?.totalMarks ?? 0), 0);

  return (
    <section className="py-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/teacher/assignments" className="text-sm text-muted hover:text-red">
          ← Assignments
        </Link>
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{a.title}</h1>
          {a.description && <p className="mt-1 text-sm text-muted">{a.description}</p>}
          <div className="mt-2 flex flex-wrap gap-3 text-sm text-muted">
            <span>{questions.length} question{questions.length !== 1 ? "s" : ""}</span>
            <span>·</span>
            <span>{totalMarks} marks</span>
            {dueStr && (
              <>
                <span>·</span>
                <span className={isOverdue ? "font-bold text-red" : ""}>
                  Due {dueStr}
                  {isOverdue ? " — overdue" : ""}
                </span>
              </>
            )}
            <span>·</span>
            <span
              className={`rounded px-1.5 py-0.5 text-xs font-bold ${
                a.is_active ? "bg-ok/10 text-ok" : "bg-rule text-muted"
              }`}
            >
              {a.is_active ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </div>

      {/* Completion analytics */}
      <div className="mt-8 grid grid-cols-3 gap-4 rounded-lg border border-rule bg-wash p-4">
        <div className="text-center">
          <p className="text-2xl font-bold tabular-nums">{students.length}</p>
          <p className="mt-0.5 text-sm text-muted">started</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold tabular-nums text-ok">{completedCount}</p>
          <p className="mt-0.5 text-sm text-muted">completed</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold tabular-nums">{inProgressCount}</p>
          <p className="mt-0.5 text-sm text-muted">in progress</p>
        </div>
      </div>
      {students.length === 0 && (
        <p className="mt-2 text-center text-xs text-muted">
          No submissions yet. Students are shown here as they complete questions.
        </p>
      )}

      {/* Per-question column headers */}
      {questions.length > 0 && students.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-4 font-bold">Student results</h2>
          <p className="mb-3 text-xs text-muted">
            Scores show the most recent attempt per question. Only students who have submitted at
            least one answer are listed.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-rule text-left text-xs uppercase tracking-wide text-muted">
                  <th className="pb-2 pr-4 font-bold">Student</th>
                  {questions.map((q, i) => (
                    <th key={q.id} className="pb-2 pr-3 font-bold tabular-nums" title={q.question!.prompt}>
                      Q{i + 1}
                      <span className="ml-1 font-normal">/{q.question!.totalMarks}</span>
                    </th>
                  ))}
                  <th className="pb-2 pr-3 font-bold">Total</th>
                  <th className="pb-2 font-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => {
                  const earnedTotal = Object.values(s.byQuestion).reduce(
                    (sum, r) => sum + r.score,
                    0
                  );
                  const maxAttempted = Object.values(s.byQuestion).reduce(
                    (sum, r) => sum + r.maxScore,
                    0
                  );
                  const pct = maxAttempted > 0 ? Math.round((100 * earnedTotal) / maxAttempted) : 0;
                  return (
                    <tr key={s.userId} className="border-b border-rule/50">
                      <td className="py-3 pr-4">
                        <span className="font-bold">{s.displayName}</span>
                        <span className="ml-1.5 font-mono text-xs text-muted">
                          …{s.userId.slice(-6)}
                        </span>
                      </td>
                      {questions.map((q) => {
                        const r = s.byQuestion[q.id];
                        if (!r) return <td key={q.id} className="py-3 pr-3 text-muted">—</td>;
                        const qPct = r.maxScore > 0 ? Math.round((100 * r.score) / r.maxScore) : 0;
                        return (
                          <td
                            key={q.id}
                            className={`py-3 pr-3 tabular-nums font-bold ${
                              qPct >= 70 ? "text-ok" : qPct < 40 ? "text-red" : "text-ink"
                            }`}
                          >
                            {r.score}/{r.maxScore}
                          </td>
                        );
                      })}
                      <td className="py-3 pr-3 tabular-nums font-bold">
                        {earnedTotal}/{maxAttempted}
                        <span className="ml-1 text-xs font-normal text-muted">({pct}%)</span>
                      </td>
                      <td className="py-3">
                        <span
                          className={`rounded px-1.5 py-0.5 text-xs font-bold ${
                            s.status === "completed"
                              ? "bg-ok/10 text-ok"
                              : "border border-ink/30 text-ink"
                          }`}
                        >
                          {s.status === "completed" ? "Completed" : "In progress"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Assignment questions reference */}
      <div className="mt-10">
        <h2 className="font-bold">Questions in this assignment</h2>
        <ol className="mt-3 flex flex-col gap-2">
          {questions.map((q, i) => (
            <li
              key={q.id}
              className="flex items-baseline justify-between rounded border border-rule bg-sheet px-4 py-3"
            >
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-bold text-muted">{i + 1}.</span>
                <span className="font-bold">{q.question!.topic}</span>
                <span className="text-sm text-muted">{q.question!.paper}</span>
              </div>
              <span className="shrink-0 text-sm text-muted">[{q.question!.totalMarks} marks]</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
