import Link from "next/link";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";
import { signOut } from "@/app/auth/actions";

export default async function TopHeader() {
  let isAuthenticated = false;
  let displayName = "";
  let initials = "?";
  let isTeacher = false;

  try {
    const user = await getAuthenticatedUser();
    if (user) {
      isAuthenticated = true;
      const profile = await getProfile(user.id);
      displayName = profile?.displayName ?? user.email?.split("@")[0] ?? "";
      isTeacher = profile?.role === "teacher" || profile?.role === "admin";
      initials = displayName
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0]?.toUpperCase() ?? "")
        .join("") || "?";
    }
  } catch {
    // auth unavailable
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-16 border-b border-rule bg-paper/90 backdrop-blur-[12px]">
      <div className="mx-auto flex h-full max-w-[1280px] items-center gap-6 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href={isAuthenticated ? "/dashboard" : "/"}
          className="flex shrink-0 items-baseline gap-1.5 text-[15px] font-extrabold tracking-tight text-ink"
        >
          PaperTrail
          <span className="hand text-base text-red" aria-hidden>✓</span>
        </Link>

        {/* Nav links */}
        <nav className="hidden flex-1 items-center gap-1 lg:flex" aria-label="Main navigation">
          <NavLink href="/study" matchPrefix="/study">Study Resources</NavLink>
          <NavLink href="/practice/setup" matchPrefix="/practice">Practice</NavLink>
          <NavLink href="/tutor" matchPrefix="/tutor">AI Tutor</NavLink>
          <NavLink href="/practice/custom">Custom Marking</NavLink>
          {isAuthenticated && (
            <>
              <NavLink href="/history" matchPrefix="/history">History</NavLink>
              <NavLink href="/progress" matchPrefix="/progress">Progress</NavLink>
              {isTeacher && <NavLink href="/teacher/assignments" matchPrefix="/teacher">Teacher</NavLink>}
            </>
          )}
        </nav>

        {/* Right actions */}
        <div className="ml-auto flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                href="/practice/setup"
                className="hidden rounded-full bg-brand px-5 py-2 text-[14px] font-bold text-white shadow-[0_10px_30px_rgba(100,85,245,.5)] transition-colors hover:bg-brand-dark lg:flex lg:h-9 lg:items-center"
              >
                Start Practising
              </Link>
              <Link
                href="/profile"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white hover:bg-brand-dark"
                title={displayName}
              >
                {initials}
              </Link>
              <form action={signOut} className="hidden lg:block">
                <button type="submit" className="text-xs text-muted hover:text-ink">Sign out</button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden text-sm font-medium text-ink transition-colors hover:text-brand lg:block"
              >
                Sign in
              </Link>
              <Link
                href="/practice/setup"
                className="flex h-9 items-center rounded-full bg-brand px-5 text-[14px] font-bold text-white shadow-[0_10px_30px_rgba(100,85,245,.5)] transition-colors hover:bg-brand-dark"
              >
                Start Practising
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button (placeholder — BottomNav handles mobile) */}
      </div>
    </header>
  );
}

function NavLink({
  href,
  matchPrefix,
  children,
}: {
  href: string;
  matchPrefix?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="rounded-lg px-3 py-1.5 text-[14px] font-medium text-ink/70 transition-colors hover:bg-wash hover:text-brand"
    >
      {children}
    </Link>
  );
}
