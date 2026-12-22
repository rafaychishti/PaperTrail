import Link from "next/link";
import type { ReactNode } from "react";
import { googleEnabled, supabaseConfig } from "@/lib/env";
import { cx } from "./ui";

export function AuthShell({ title, lead, next, google = false, children, foot }: { title: string; lead: string; next?: string; google?: boolean; children: ReactNode; foot: ReactNode }) {
  const on = Boolean(supabaseConfig());
  return (
    <div className="page-top mx-auto w-full max-w-md px-4 pb-24">
      <h1 className="h-page text-center">{title}</h1>
      <p className="mt-3 text-center leading-7 text-muted">{lead}</p>
      <div className="card mt-8 p-6 sm:p-8">
        {on ? (
          <>
            {google && googleEnabled() && (
              <>
                {/* A plain link: the route redirects to Google. */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href={`/auth/google${next ? `?next=${encodeURIComponent(next)}` : ""}`} className={cx("flex min-h-12 items-center justify-center rounded-full border border-line-strong font-bold hover:border-link hover:text-link")}>Continue with Google</a>
                <p className="my-5 text-center text-sm text-muted">or use your email</p>
              </>
            )}
            {children}
          </>
        ) : <p className="leading-7">Accounts aren’t switched on here yet. You don’t need one to practise: your progress is saved in this browser. <Link href="/practice" className="text-link underline">Start practising</Link></p>}
      </div>
      <p className="mt-6 text-center leading-7 text-muted">{foot}</p>
    </div>
  );
}
