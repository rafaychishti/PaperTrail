import { redirect } from "next/navigation";
import { createAuthClient } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";
import { createClient } from "@supabase/supabase-js";
import ProfileClient from "./profile-client";

type Attempt = { score: number; max_score: number; created_at: string; topic: string };

function computeStreak(attempts: Attempt[]): number {
  if (attempts.length === 0) return 0;
  const days = new Set(attempts.map((a) => a.created_at.slice(0, 10)));
  const today = new Date().toISOString().slice(0, 10);
  if (!days.has(today)) return 0;
  let streak = 0;
  const cursor = new Date(today);
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function computeXP(attempts: Attempt[]): number {
  let xp = 0;
  for (const a of attempts) {
    xp += 2; // base per answer
    const p = a.max_score ? a.score / a.max_score : 0;
    if (p >= 0.9) xp += 20;
    else if (p >= 0.7) xp += 10;
  }
  return Math.min(xp, attempts.length * 25); // soft cap
}

type Badge = { id: string; name: string; description: string; earned: boolean; icon: string };

function computeBadges(attempts: Attempt[]): Badge[] {
  const count = attempts.length;
  const days = new Set(attempts.map((a) => a.created_at.slice(0, 10))).size;
  const streak = computeStreak(attempts);
  const topics = new Set(attempts.map((a) => a.topic)).size;
  const perfectCount = attempts.filter((a) => a.max_score > 0 && a.score === a.max_score).length;

  return [
    { id: "first-answer", name: "First Step", description: "Answered your first question", earned: count >= 1, icon: "✦" },
    { id: "ten-answers", name: "Getting Started", description: "Answered 10 questions", earned: count >= 10, icon: "⭐" },
    { id: "fifty-answers", name: "Dedicated", description: "Answered 50 questions", earned: count >= 50, icon: "🏆" },
    { id: "streak-3", name: "On a Roll", description: "3-day study streak", earned: streak >= 3, icon: "🔥" },
    { id: "streak-7", name: "Week Warrior", description: "7-day study streak", earned: streak >= 7, icon: "🔥" },
    { id: "five-topics", name: "Broad Learner", description: "Practised 5 different topics", earned: topics >= 5, icon: "📚" },
    { id: "study-5-days", name: "Regular", description: "Studied on 5 different days", earned: days >= 5, icon: "📅" },
    { id: "perfect-mark", name: "Full Marks", description: "Got a perfect score on a question", earned: perfectCount >= 1, icon: "💯" },
    { id: "five-perfect", name: "Sharp Mind", description: "5 perfect scores", earned: perfectCount >= 5, icon: "🎯" },
  ];
}

type ExamDate = { id: string; subject_name: string; paper_name: string | null; exam_date: string };

export default async function ProfilePage() {
  const supabase = await createAuthClient();
  if (!supabase) redirect("/login?next=/profile");

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/profile");

  const profile = await getProfile(user.id);

  const serviceClient = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const [{ data: attempts }, { data: examDates }] = await Promise.all([
    serviceClient
      .from("attempts")
      .select("score, max_score, created_at, topic")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true }),
    serviceClient
      .from("exam_dates")
      .select("id, subject_name, paper_name, exam_date")
      .eq("user_id", user.id)
      .order("exam_date", { ascending: true }),
  ]);

  const rows = (attempts ?? []) as Attempt[];
  const totalXP = computeXP(rows);
  const streak = computeStreak(rows);
  const badges = computeBadges(rows);
  const studyDays = new Set(rows.map((a) => a.created_at.slice(0, 10))).size;
  const upcomingExams = (examDates ?? []) as ExamDate[];

  return (
    <ProfileClient
      displayName={profile?.displayName ?? user.email?.split("@")[0] ?? "Student"}
      email={user.email ?? ""}
      role={profile?.role ?? "student"}
      dailyGoal={profile?.dailyGoal ?? "regular"}
      totalXP={totalXP}
      streak={streak}
      studyDays={studyDays}
      totalAttempts={rows.length}
      badges={badges}
      userId={user.id}
      examDates={upcomingExams}
    />
  );
}
