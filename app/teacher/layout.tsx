import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";
import Link from "next/link";

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect("/login?next=/teacher/flags");
  }

  const profile = await getProfile(user.id);
  const role = profile?.role ?? "student";

  if (role !== "teacher" && role !== "admin") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <p className="text-5xl font-bold text-muted" aria-hidden>
          403
        </p>
        <h1 className="mt-4 text-2xl font-bold">Not authorised</h1>
        <p className="mt-3 max-w-sm text-muted">
          This area is for teachers and admins only. Ask your school administrator to update your
          account role.
        </p>
        <Link href="/dashboard" className="mt-6 font-semibold text-brand underline underline-offset-4">
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div>
      <nav
        className="mb-6 flex flex-wrap items-center gap-1 rounded-lg border border-rule bg-sheet px-3 py-2 text-sm"
        aria-label="Teacher area navigation"
      >
        <span className="mr-2 text-xs font-bold uppercase tracking-wider text-muted">Teacher</span>
        <Link
          href="/teacher/flags"
          className="rounded-md px-3 py-1.5 font-medium text-ink hover:bg-brand-wash hover:text-brand"
        >
          Flags queue
        </Link>
        <Link
          href="/teacher/assignments"
          className="rounded-md px-3 py-1.5 font-medium text-ink hover:bg-brand-wash hover:text-brand"
        >
          Assignments
        </Link>
        <Link
          href="/teacher/students"
          className="rounded-md px-3 py-1.5 font-medium text-ink hover:bg-brand-wash hover:text-brand"
        >
          Students
        </Link>
      </nav>
      {children}
    </div>
  );
}
