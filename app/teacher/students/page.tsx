import { createClient } from "@supabase/supabase-js";
import { createAuthClient } from "@/lib/supabase-auth";
import { redirect } from "next/navigation";

type StudentRow = {
  user_id: string;
  display_name: string | null;
  daily_goal: string | null;
  onboarding_complete: boolean;
  total_xp: number;
  current_streak: number;
};

type AttemptStats = {
  user_id: string;
  count: number;
  avg_pct: number;
  last_seen: string;
};

function levelName(xp: number): string {
  if (xp >= 1200) return "Master";
  if (xp >= 700) return "Champion";
  if (xp >= 350) return "Expert";
  if (xp >= 150) return "Scholar";
  if (xp >= 50) return "Practiser";
  return "Beginner";
}

export default async function TeacherStudentsPage() {
  const supabase = await createAuthClient();
  if (!supabase) redirect("/login?next=/teacher/students");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/teacher/students");

  const service = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  // Fetch all student profiles
  const { data: profiles } = await service
    .from("profiles")
    .select("user_id, display_name, daily_goal, onboarding_complete, total_xp, current_streak")
    .eq("role", "student")
    .order("display_name", { ascending: true })
    .limit(200);

  const students = (profiles ?? []) as StudentRow[];

  // Fetch attempt stats per student
  const userIds = students.map((s) => s.user_id);
  let statsMap = new Map<string, AttemptStats>();

  if (userIds.length > 0) {
    const { data: attempts } = await service
      .from("attempts")
      .select("user_id, score, max_score, created_at")
      .in("user_id", userIds);

    if (attempts) {
      const grouped = new Map<string, { scores: number[]; last: string }>();
      for (const a of attempts as { user_id: string; score: number; max_score: number; created_at: string }[]) {
        if (!grouped.has(a.user_id)) grouped.set(a.user_id, { scores: [], last: a.created_at });
        const g = grouped.get(a.user_id)!;
        g.scores.push(a.max_score > 0 ? Math.round((100 * a.score) / a.max_score) : 0);
        if (a.created_at > g.last) g.last = a.created_at;
      }
      for (const [uid, { scores, last }] of grouped.entries()) {
        statsMap.set(uid, {
          user_id: uid,
          count: scores.length,
          avg_pct: Math.round(scores.reduce((s, v) => s + v, 0) / scores.length),
          last_seen: last,
        });
      }
    }
  }

  function relDays(iso: string): string {
    const diff = Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000);
    if (diff === 0) return "today";
    if (diff === 1) return "yesterday";
    if (diff <= 30) return `${diff}d ago`;
    return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  }

  return (
    <div className="max-w-5xl">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">Teacher</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">Students</h1>
        <p className="mt-1 text-sm text-muted">{students.length} student{students.length !== 1 ? "s" : ""} registered</p>
      </div>

      {students.length === 0 ? (
        <div className="rounded-2xl border border-rule bg-sheet p-10 text-center">
          <p className="text-3xl">👥</p>
          <p className="mt-3 font-bold text-ink">No students yet</p>
          <p className="mt-1 text-sm text-muted">
            Students who sign up will appear here once they complete onboarding.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-rule bg-sheet shadow-sm overflow-hidden">
          {/* Table header */}
          <div className="hidden border-b border-rule px-5 py-3 sm:grid sm:grid-cols-[1fr_6rem_6rem_6rem_7rem_6rem] sm:gap-4">
            {["Student", "Level", "XP", "Answers", "Avg score", "Last seen"].map((h) => (
              <span key={h} className="text-xs font-semibold text-muted uppercase tracking-wider">{h}</span>
            ))}
          </div>

          <div className="divide-y divide-rule">
            {students.map((s) => {
              const stats = statsMap.get(s.user_id);
              const name = s.display_name || "Unnamed student";
              const initials = name.split(" ").slice(0, 2).map((n) => n[0]?.toUpperCase() ?? "").join("") || "?";
              const xp = s.total_xp ?? 0;
              const scoreColor = stats
                ? stats.avg_pct >= 70 ? "text-ok" : stats.avg_pct >= 40 ? "text-warning" : "text-red"
                : "text-muted";

              return (
                <div
                  key={s.user_id}
                  className="grid grid-cols-[1fr_auto] gap-4 px-5 py-4 sm:grid-cols-[1fr_6rem_6rem_6rem_7rem_6rem] sm:items-center"
                >
                  {/* Name + avatar */}
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                      {initials}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{name}</p>
                      <p className="text-xs text-muted">
                        {s.onboarding_complete ? "Active" : "Not onboarded"} · {s.daily_goal ?? "regular"} goal
                      </p>
                    </div>
                  </div>

                  {/* Level */}
                  <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-ink">{levelName(xp)}</p>
                  </div>

                  {/* XP */}
                  <div className="hidden sm:block">
                    <p className="text-sm font-bold text-brand tabular-nums">{xp} XP</p>
                    {s.current_streak > 0 && (
                      <p className="text-xs text-muted">🔥 {s.current_streak}d</p>
                    )}
                  </div>

                  {/* Attempts */}
                  <div className="hidden sm:block">
                    <p className="text-sm tabular-nums font-semibold text-ink">{stats?.count ?? 0}</p>
                  </div>

                  {/* Avg score */}
                  <div className="hidden sm:block">
                    <p className={`text-sm font-bold tabular-nums ${scoreColor}`}>
                      {stats ? `${stats.avg_pct}%` : "—"}
                    </p>
                  </div>

                  {/* Last seen */}
                  <div className="hidden sm:block">
                    <p className="text-sm text-muted">
                      {stats ? relDays(stats.last_seen) : "Never"}
                    </p>
                  </div>

                  {/* Mobile compact summary */}
                  <div className="sm:hidden text-right">
                    <p className="text-sm font-bold text-brand">{xp} XP</p>
                    <p className={`text-xs font-semibold ${scoreColor}`}>
                      {stats ? `${stats.avg_pct}% avg` : "No attempts"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
