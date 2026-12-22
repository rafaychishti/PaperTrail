import Link from "next/link";
import { redirect } from "next/navigation";
import { createAuthClient } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";
import { createClient } from "@supabase/supabase-js";

type Attempt = { score: number; max_score: number; created_at: string; topic: string };
type ExamDate = { id: string; subject_name: string; paper_name: string | null; exam_date: string };

function computeStreak(attempts: Attempt[]): number {
  if (!attempts.length) return 0;
  const days = new Set(attempts.map((a) => a.created_at.slice(0, 10)));
  const today = new Date().toISOString().slice(0, 10);
  if (!days.has(today)) return 0;
  let streak = 0;
  const cursor = new Date(today);
  while (days.has(cursor.toISOString().slice(0, 10))) { streak++; cursor.setDate(cursor.getDate() - 1); }
  return streak;
}

function computeXP(attempts: Attempt[]): number {
  let xp = 0;
  for (const a of attempts) {
    xp += 2;
    const p = a.max_score ? a.score / a.max_score : 0;
    if (p >= 0.9) xp += 20;
    else if (p >= 0.7) xp += 10;
  }
  return xp;
}

function getDailyGoalXP(goal: string): number {
  if (goal === "casual") return 30;
  if (goal === "serious") return 100;
  return 60;
}

function getLevel(xp: number): { level: number; name: string } {
  if (xp >= 1200) return { level: 6, name: "Master" };
  if (xp >= 700) return { level: 5, name: "Champion" };
  if (xp >= 350) return { level: 4, name: "Expert" };
  if (xp >= 150) return { level: 3, name: "Scholar" };
  if (xp >= 50) return { level: 2, name: "Practiser" };
  return { level: 1, name: "Beginner" };
}

type NavCardProps = {
  href: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
  badge?: string;
  span2?: boolean;
};

function NavCard({ href, icon, iconBg, iconColor, title, description, badge, span2 }: NavCardProps) {
  return (
    <Link
      href={href}
      className={`group flex flex-col gap-3 rounded-xl border border-rule bg-sheet p-5 transition-all hover:border-brand hover:shadow-md ${span2 ? "sm:col-span-2" : ""}`}
    >
      <div className="flex items-start justify-between">
        <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}>{icon}</span>
        {badge && (
          <span className="rounded-full bg-brand-wash px-2 py-0.5 text-xs font-semibold text-brand">{badge}</span>
        )}
      </div>
      <div>
        <p className="font-bold text-ink transition-colors group-hover:text-brand">{title}</p>
        <p className="mt-0.5 text-sm text-muted">{description}</p>
      </div>
    </Link>
  );
}

export default async function DashboardPage() {
  const supabase = await createAuthClient();
  if (!supabase) redirect("/login?next=/dashboard");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dashboard");

  const profile = await getProfile(user.id);
  if (profile && !profile.onboardingComplete) redirect("/onboarding");

  const displayName = profile?.displayName || user.email?.split("@")[0] || "Student";
  const isTeacher = profile?.role === "teacher" || profile?.role === "admin";
  const dailyGoal = profile?.dailyGoal ?? "regular";

  // Fetch recent attempts for gamification + exam dates
  const serviceClient = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
  const [{ data: attempts }, { data: exams }] = await Promise.all([
    serviceClient
      .from("attempts")
      .select("score, max_score, created_at, topic")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(100),
    serviceClient
      .from("exam_dates")
      .select("id, subject_name, paper_name, exam_date")
      .eq("user_id", user.id)
      .gte("exam_date", new Date().toISOString().slice(0, 10))
      .order("exam_date", { ascending: true })
      .limit(5),
  ]);

  const rows = (attempts ?? []) as Attempt[];
  const upcomingExams = (exams ?? []) as ExamDate[];
  const totalXP = computeXP(rows);
  const streak = computeStreak(rows);
  const { level, name: levelName } = getLevel(totalXP);
  const dailyGoalXP = getDailyGoalXP(dailyGoal);

  // XP earned today
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayAttempts = rows.filter((a) => a.created_at.slice(0, 10) === todayStr);
  const todayXP = Math.min(computeXP(todayAttempts), 300);
  const goalPct = Math.min(Math.round((todayXP / dailyGoalXP) * 100), 100);

  // Suggested practice (weakest topics)
  const byTopic = new Map<string, number[]>();
  for (const a of rows) {
    const p = a.max_score ? (a.score / a.max_score) * 100 : 0;
    if (!byTopic.has(a.topic)) byTopic.set(a.topic, []);
    byTopic.get(a.topic)!.push(p);
  }
  const weakTopics = [...byTopic.entries()]
    .map(([topic, scores]) => ({ topic, avg: scores.reduce((s, v) => s + v, 0) / scores.length }))
    .filter((t) => t.avg < 70)
    .sort((a, b) => a.avg - b.avg)
    .slice(0, 2);

  return (
    <div className="max-w-4xl">
      {/* Welcome */}
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">Dashboard</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">
          Hello, {displayName} 👋
        </h1>
      </div>

      {/* Gamification strip */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Streak tile */}
        <div className="rounded-2xl border border-rule bg-sheet px-5 py-4 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🔥</span>
            <div>
              <p className="text-2xl font-extrabold tabular-nums text-gold">{streak}</p>
              <p className="text-xs text-muted">day streak</p>
            </div>
          </div>
        </div>

        {/* XP / level tile */}
        <div className="rounded-2xl border border-rule bg-sheet px-5 py-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-xs font-semibold text-muted">Level {level}</p>
              <p className="font-bold text-ink">{levelName}</p>
            </div>
            <span className="text-lg font-extrabold text-brand">{totalXP} XP</span>
          </div>
        </div>

        {/* Daily goal tile */}
        <div className="rounded-2xl border border-rule bg-sheet px-5 py-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-muted">Daily goal</p>
            <span className={`text-sm font-bold ${goalPct >= 100 ? "text-ok" : "text-ink"}`}>
              {todayXP}/{dailyGoalXP} XP {goalPct >= 100 ? "✓" : ""}
            </span>
          </div>
          <div className="overflow-hidden rounded-full bg-rule h-2">
            <div
              className={`h-full rounded-full transition-all ${goalPct >= 100 ? "bg-ok" : "bg-brand"}`}
              style={{ width: `${goalPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Primary CTA — navy hero card */}
      <div className="mb-6 overflow-hidden rounded-2xl bg-navy px-6 py-7 text-white">
        <p className="text-xs font-semibold uppercase tracking-widest text-navy-accent">Practice session</p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Start practising now</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          Choose topics, work through questions, get instant AI feedback on every mark point.
        </p>
        <Link
          href="/practice/setup"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(100,85,245,.4)] transition-colors hover:bg-brand-dark"
        >
          Choose topics
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>

      {/* Weak topics suggested practice */}
      {weakTopics.length > 0 && (
        <div className="mb-6 rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-widest text-warning mb-3">Needs work</p>
          <div className="flex flex-col gap-2">
            {weakTopics.map((t) => (
              <div key={t.topic} className="flex items-center gap-4">
                <div className="flex-1">
                  <p className="font-bold text-ink">{t.topic}</p>
                  <div className="mt-1 overflow-hidden rounded-full bg-rule h-1.5">
                    <div className="h-full rounded-full bg-warning" style={{ width: `${t.avg}%` }} />
                  </div>
                </div>
                <span className="text-sm font-bold text-warning">{Math.round(t.avg)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming exams */}
      {upcomingExams.length > 0 && (
        <div className="mb-6 rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">Upcoming exams</p>
          <div className="flex flex-col gap-2">
            {upcomingExams.map((e) => {
              const daysLeft = Math.round((new Date(e.exam_date).getTime() - Date.now()) / 86_400_000);
              return (
                <div key={e.id} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-ink">{e.subject_name}</p>
                    {e.paper_name && <p className="text-xs text-muted">{e.paper_name}</p>}
                  </div>
                  <div className="text-right shrink-0">
                    <p className={`text-sm font-extrabold tabular-nums ${daysLeft <= 7 ? "text-red" : daysLeft <= 30 ? "text-warning" : "text-ok"}`}>
                      {daysLeft === 0 ? "Today" : daysLeft === 1 ? "Tomorrow" : `${daysLeft}d`}
                    </p>
                    <p className="text-xs text-muted">{new Date(e.exam_date + "T00:00:00").toLocaleDateString(undefined, { day: "numeric", month: "short" })}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Nav cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NavCard
          href="/study"
          icon={
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
          }
          iconBg="bg-brand-wash"
          iconColor="text-brand"
          title="Study Notes"
          description="Notes, summaries and flashcards for every chapter."
        />
        <NavCard
          href="/tutor"
          icon={
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
            </svg>
          }
          iconBg="bg-step-blue/15"
          iconColor="text-step-blue"
          title="AI Tutor"
          description="Ask anything about Cambridge Maths. Get instant help."
          badge="New"
        />
        <NavCard
          href="/assignments"
          icon={
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          }
          iconBg="bg-ok-wash"
          iconColor="text-ok"
          title="Assignments"
          description="Complete homework set by your teacher."
        />
        <NavCard
          href="/history"
          icon={
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          }
          iconBg="bg-warning-wash"
          iconColor="text-warning"
          title="History"
          description="Review all your past attempts by date."
        />
        <NavCard
          href="/progress"
          icon={
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
            </svg>
          }
          iconBg="bg-red-wash"
          iconColor="text-red"
          title="Reports"
          description="Score trends, topic breakdowns, and performance analytics."
        />
        <NavCard
          href="/practice/custom"
          icon={
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          }
          iconBg="bg-brand-wash/60"
          iconColor="text-brand"
          title="Custom marking"
          description="Paste any question and mark scheme for instant AI feedback."
        />

        {isTeacher && (
          <NavCard
            href="/teacher/flags"
            icon={
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18m0-14.343c3.44-1.953 6.56.953 10-1.343v7.843c-3.44 2.296-6.56-.61-10 1.343" />
              </svg>
            }
            iconBg="bg-warning-wash"
            iconColor="text-warning"
            title="Review flags"
            description="Students have challenged mark decisions. Review them here."
            span2
          />
        )}
      </div>
    </div>
  );
}
