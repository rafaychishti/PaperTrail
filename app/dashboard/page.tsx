import Link from "next/link";
import { redirect } from "next/navigation";
import { createAuthClient } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";

export default async function DashboardPage() {
  const supabase = await createAuthClient();
  if (!supabase) redirect("/login?next=/dashboard");

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dashboard");

  const profile = await getProfile(user.id);
  if (profile && !profile.onboardingComplete) redirect("/onboarding");

  const displayName = profile?.displayName || user.email?.split("@")[0] || "Student";
  const isTeacher = profile?.role === "teacher" || profile?.role === "admin";

  return (
    <section className="mx-auto max-w-2xl py-12">
      <h1 className="text-3xl font-bold">
        Hello, {displayName}
      </h1>
      <p className="mt-2 text-muted">Ready to practise?</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          href="/practice/setup"
          className="group flex flex-col gap-2 rounded-lg border border-rule bg-sheet p-6 hover:border-ink hover:shadow-sm"
        >
          <span className="text-lg font-bold group-hover:text-red">Start a session</span>
          <span className="text-sm text-muted">Pick a topic and work through questions with AI marking.</span>
        </Link>

        <Link
          href="/"
          className="group flex flex-col gap-2 rounded-lg border border-rule bg-sheet p-6 hover:border-ink hover:shadow-sm"
        >
          <span className="text-lg font-bold group-hover:text-red">Question bank</span>
          <span className="text-sm text-muted">Browse all available questions.</span>
        </Link>

        <Link
          href="/assignments"
          className="group flex flex-col gap-2 rounded-lg border border-rule bg-sheet p-6 hover:border-ink hover:shadow-sm"
        >
          <span className="text-lg font-bold group-hover:text-red">Assignments</span>
          <span className="text-sm text-muted">Complete homework set by your teacher.</span>
        </Link>

        <Link
          href="/progress"
          className="group flex flex-col gap-2 rounded-lg border border-rule bg-sheet p-6 hover:border-ink hover:shadow-sm"
        >
          <span className="text-lg font-bold group-hover:text-red">My progress</span>
          <span className="text-sm text-muted">Review your scores and history.</span>
        </Link>

        <Link
          href="/practice/custom"
          className="group flex flex-col gap-2 rounded-lg border border-rule bg-sheet p-6 hover:border-ink hover:shadow-sm"
        >
          <span className="text-lg font-bold group-hover:text-red">Custom practice</span>
          <span className="text-sm text-muted">Create a targeted session by topic or difficulty.</span>
        </Link>

        {isTeacher && (
          <Link
            href="/teacher/flags"
            className="group flex flex-col gap-2 rounded-lg border border-rule bg-sheet p-6 hover:border-ink hover:shadow-sm sm:col-span-2"
          >
            <span className="text-lg font-bold group-hover:text-red">Review flagged marks</span>
            <span className="text-sm text-muted">Students have challenged mark decisions. Review them here.</span>
          </Link>
        )}
      </div>
    </section>
  );
}
