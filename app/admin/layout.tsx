import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login?next=/admin");

  const profile = await getProfile(user.id);
  if (profile?.role !== "admin") {
    return (
      <div className="py-16 text-center">
        <p className="text-5xl font-bold text-muted" aria-hidden>403</p>
        <h1 className="mt-4 text-2xl font-bold">Not authorised</h1>
        <p className="mt-3 text-muted">Admin access only.</p>
      </div>
    );
  }

  return (
    <div>
      <nav className="border-b border-rule py-3 text-sm text-muted" aria-label="Admin area">
        <span className="font-bold text-ink">Admin</span>
        <span className="mx-2 text-rule" aria-hidden>/</span>
        <span>Users</span>
      </nav>
      {children}
    </div>
  );
}
