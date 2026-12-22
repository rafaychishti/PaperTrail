import type { Metadata, Viewport } from "next";
import "./globals.css";
import { isDemo } from "@/lib/mode";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import { getAuthenticatedUser } from "@/lib/supabase-auth";

export const metadata: Metadata = {
  title: "PaperTrail AI",
  description: "Mark your past-paper answers against the mark scheme, point by point.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let isAuthenticated = false;
  try {
    const user = await getAuthenticatedUser();
    isAuthenticated = !!user;
  } catch {
    // auth unavailable
  }

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;800&family=Kalam:wght@400;700&display=swap"
        />
      </head>
      <body className="min-h-screen">
        <Sidebar />

        <div className="flex min-h-screen flex-col lg:pl-60">
          {isDemo() && (
            <div className="bg-ink px-4 py-2 text-center text-sm text-paper">
              Demo mode — marking uses step checks, not AI. Add an Anthropic or OpenRouter key to
              enable AI marking.
            </div>
          )}
          <main className="flex-1 px-4 py-6 pb-24 lg:px-8 lg:pb-10">{children}</main>
          <footer className="mt-16 border-t border-rule bg-sheet px-4 py-10 text-sm text-muted lg:px-8">
            <div className="mx-auto max-w-5xl">
              <div className="grid gap-8 sm:grid-cols-[1fr_auto]">
                <div>
                  <p className="font-bold text-ink">PaperTrail AI</p>
                  <p className="mt-1 max-w-xs text-sm">Cambridge A-Level Maths exam practice with point-by-point AI marking.</p>
                  <p className="mt-3 text-xs text-muted/70">
                    AI marking can be wrong — treat it as a second opinion. Photos of your working are never stored.
                  </p>
                </div>
                <div className="flex flex-col gap-1 text-sm">
                  <p className="text-xs font-bold uppercase tracking-widest text-ink">Quick links</p>
                  <a href="/" className="hover:text-brand">Question bank</a>
                  <a href="/practice/setup" className="hover:text-brand">Practice session</a>
                  <a href="/practice/custom" className="hover:text-brand">Custom marking</a>
                  <a href="/register" className="hover:text-brand">Create account</a>
                </div>
              </div>
            </div>
          </footer>
        </div>

        <BottomNav isAuthenticated={isAuthenticated} />
      </body>
    </html>
  );
}
