import Link from "next/link";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";
import { signOut } from "@/app/auth/actions";
import { SideNavItem } from "./SideNavItem";

function HomeIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" /></svg>;
}
function PracticeIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" /></svg>;
}
function StudyIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" /></svg>;
}
function TutorIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" /></svg>;
}
function AssignmentsIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>;
}
function HistoryIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>;
}
function ReportsIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>;
}
function ProfileIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>;
}
function FlagIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18m0-14.343c3.44-1.953 6.56.953 10-1.343v7.843c-3.44 2.296-6.56-.61-10 1.343" /></svg>;
}
function TeacherAssignmentsIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" /></svg>;
}
function CustomIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>;
}
function BookmarkIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" /></svg>;
}
function StudentsIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" /></svg>;
}

export default async function Sidebar() {
  let isAuthenticated = false;
  let displayName = "";
  let email = "";
  let isTeacher = false;

  try {
    const user = await getAuthenticatedUser();
    if (user) {
      isAuthenticated = true;
      email = user.email ?? "";
      const profile = await getProfile(user.id);
      displayName = profile?.displayName ?? email.split("@")[0] ?? "";
      isTeacher = profile?.role === "teacher" || profile?.role === "admin";
    }
  } catch {
    // auth unavailable
  }

  const initials = displayName
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("") || "?";

  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-full w-60 flex-col bg-navy lg:flex">
      {/* Logo */}
      <div className="border-b border-white/10 px-5 py-5">
        <Link
          href={isAuthenticated ? "/dashboard" : "/"}
          className="flex items-baseline gap-2 text-lg font-extrabold text-white"
        >
          PaperTrail{" "}
          <span className="hand text-xl text-red" aria-hidden>✓</span>
        </Link>
        <p className="mt-0.5 text-xs text-navy-accent/70">Cambridge A-Level Maths</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5" aria-label="Main navigation">
        {/* Always visible */}
        {isAuthenticated && <SideNavItem href="/dashboard" icon={<HomeIcon />} label="Home" dark />}
        <SideNavItem href="/practice/setup" icon={<PracticeIcon />} label="Practice" matchPrefix="/practice" dark />
        <SideNavItem href="/study" icon={<StudyIcon />} label="Study" matchPrefix="/study" dark />
        <SideNavItem href="/tutor" icon={<TutorIcon />} label="AI Tutor" matchPrefix="/tutor" dark />

        {/* Authenticated only */}
        {isAuthenticated && (
          <>
            <SideNavItem href="/assignments" icon={<AssignmentsIcon />} label="Assignments" dark />
            <SideNavItem href="/history" icon={<HistoryIcon />} label="History" matchPrefix="/history" dark />
            <SideNavItem href="/progress" icon={<ReportsIcon />} label="Reports" matchPrefix="/progress" dark />
            <SideNavItem href="/bookmarks" icon={<BookmarkIcon />} label="Bookmarks" matchPrefix="/bookmarks" dark />
          </>
        )}
        <SideNavItem href="/practice/custom" icon={<CustomIcon />} label="Custom marking" dark />

        {/* Teacher section */}
        {isTeacher && (
          <>
            <div className="pt-4 pb-1">
              <p className="px-3 text-xs font-bold uppercase tracking-wider text-white/40">Teacher</p>
            </div>
            <SideNavItem href="/teacher/flags" icon={<FlagIcon />} label="Flags queue" matchPrefix="/teacher/flags" dark />
            <SideNavItem href="/teacher/assignments" icon={<TeacherAssignmentsIcon />} label="Assignments" matchPrefix="/teacher/assignments" dark />
            <SideNavItem href="/teacher/students" icon={<StudentsIcon />} label="Students" matchPrefix="/teacher/students" dark />
          </>
        )}
      </nav>

      {/* Profile */}
      <div className="border-t border-white/10 p-3">
        {isAuthenticated ? (
          <div className="rounded-xl bg-white/5 px-3 py-3">
            <Link href="/profile" className="flex items-center gap-2.5 hover:opacity-90">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                {initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{displayName}</p>
                <p className="truncate text-xs text-white/50">{email}</p>
              </div>
            </Link>
            <form action={signOut} className="mt-2.5">
              <button
                type="submit"
                className="text-xs text-white/40 underline underline-offset-2 hover:text-white/80"
              >
                Sign out
              </button>
            </form>
          </div>
        ) : (
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 rounded-xl bg-brand px-3 py-2.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(100,85,245,.4)] transition-colors hover:bg-brand-dark"
          >
            Sign in
          </Link>
        )}
      </div>
    </aside>
  );
}
