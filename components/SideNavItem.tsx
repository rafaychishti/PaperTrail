"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SideNavItem({
  href,
  icon,
  label,
  matchPrefix,
  dark = false,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  matchPrefix?: string;
  dark?: boolean;
}) {
  const pathname = usePathname();
  const check = matchPrefix ?? href;
  const isActive =
    check === "/" ? pathname === "/" : pathname === check || pathname.startsWith(check + "/");

  if (dark) {
    return (
      <Link
        href={href}
        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors ${
          isActive
            ? "bg-brand font-semibold text-white"
            : "text-white/70 hover:bg-white/10 hover:text-white"
        }`}
      >
        <span className={`shrink-0 ${isActive ? "text-white" : "text-white/50"}`}>{icon}</span>
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] transition-colors ${
        isActive
          ? "bg-brand-wash font-semibold text-brand"
          : "font-medium text-ink hover:bg-wash"
      }`}
    >
      <span className={`shrink-0 ${isActive ? "text-brand" : "text-muted"}`}>{icon}</span>
      <span>{label}</span>
    </Link>
  );
}

export function BottomNavItem({
  href,
  icon,
  label,
  matchPrefix,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  matchPrefix?: string;
}) {
  const pathname = usePathname();
  const check = matchPrefix ?? href;
  const isActive =
    check === "/" ? pathname === "/" : pathname === check || pathname.startsWith(check + "/");

  return (
    <Link
      href={href}
      className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium transition-colors ${
        isActive ? "text-brand" : "text-muted"
      }`}
    >
      <span className="h-5 w-5">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}
