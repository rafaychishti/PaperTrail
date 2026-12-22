import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect("/login?next=/teacher/flags");
  }

  const profile = await getProfile(user.id);
  const role = profile?.role ?? "student";

  if (role !== "teacher" && role !== "admin") {
    return (
      <div className="py-16 text-center">
        <p className="text-5xl font-bold text-muted" aria-hidden>403</p>
        <h1 className="mt-4 text-2xl font-bold">Not authorised</h1>
        <p className="mt-3 text-muted">
          This area is for teachers and admins only. If you think this is wrong,
          ask your school administrator to update your account role.
        </p>
      </div>
    );
  }

  return (
    <div>
      <nav className="flex flex-wrap items-center gap-4 border-b border-rule py-3 text-sm" aria-label="Teacher area navigation">
        <span className="font-bold text-muted">Teacher</span>
        <span className="text-rule" aria-hidden>/</span>
        <a href="/teacher/flags" className="hover:text-red">Flags queue</a>
        <a href="/teacher/assignments" className="hover:text-red">Assignments</a>
      </nav>
      {children}
    </div>
  );
}
