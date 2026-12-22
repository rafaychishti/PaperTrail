import Link from "next/link";
import { safeReturnPath } from "@/lib/auth-utils";
import { registerWithEmail } from "./actions";

const ERRORS: Record<string, string> = {
  auth_unavailable: "Sign-up is unavailable — Supabase is not configured.",
  missing_fields: "Please enter your email and a password.",
  password_too_short: "Password must be at least 8 characters.",
  already_registered: "An account with that email already exists. Try signing in.",
  register_failed: "Registration failed. Please try again.",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string; pending?: string; email?: string }>;
}) {
  const params = await searchParams;
  const next = safeReturnPath(params.next ?? null, "/onboarding");
  const error = params.error ? (ERRORS[params.error] ?? ERRORS.register_failed) : null;

  if (params.pending === "1") {
    const sentTo = params.email ? decodeURIComponent(params.email) : "your email address";
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <section className="w-full max-w-md rounded-2xl border border-rule bg-sheet px-8 py-10 shadow-sm text-center">
          <div className="mb-6 flex items-baseline justify-center gap-2">
            <span className="text-lg font-bold">PaperTrail</span>
            <span className="hand text-xl text-red" aria-hidden>✓</span>
          </div>
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ok-wash text-ok">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold">Check your inbox</h1>
          <p className="mt-3 text-muted">
            We&apos;ve sent a confirmation link to{" "}
            <strong className="font-semibold text-ink">{sentTo}</strong>. Click the link to activate
            your account.
          </p>
          <p className="mt-3 text-sm text-muted">
            No email? Check your spam folder. The link expires after one hour.
          </p>
          <Link
            href={`/login?next=${encodeURIComponent(next)}`}
            className="mt-6 inline-block font-semibold text-muted underline underline-offset-4 hover:text-brand"
          >
            Back to sign in
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <section className="w-full max-w-md rounded-2xl border border-rule bg-sheet px-8 py-10 shadow-sm">
        <div className="mb-6 flex items-baseline gap-2">
          <span className="text-lg font-bold">PaperTrail</span>
          <span className="hand text-xl text-red" aria-hidden>✓</span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight">Create your account</h1>
        <p className="mt-2 text-sm text-muted">
          Track your progress, review past attempts, and study smarter.
        </p>

        {error && (
          <p role="alert" className="mt-5 rounded-lg bg-red-wash px-4 py-3 text-sm text-red">
            {error}
          </p>
        )}

        <form action={registerWithEmail} className="mt-6 flex flex-col gap-4">
          <input type="hidden" name="next" value={next} />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-semibold">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="rounded-lg border border-rule bg-paper px-3.5 py-2.5 text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              placeholder="you@example.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-semibold">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="new-password"
              minLength={8}
              className="rounded-lg border border-rule bg-paper px-3.5 py-2.5 text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              placeholder="8 characters minimum"
            />
          </div>

          <button
            type="submit"
            className="mt-1 rounded-full bg-brand px-5 py-3 font-bold text-white shadow-[0_10px_30px_rgba(100,85,245,.35)] transition-colors hover:bg-brand-dark"
          >
            Create account
          </button>
        </form>

        <p className="mt-5 text-sm text-muted">
          Already have an account?{" "}
          <Link
            href={`/login?next=${encodeURIComponent(next)}`}
            className="font-semibold text-ink underline underline-offset-4 hover:text-brand"
          >
            Sign in
          </Link>
        </p>
        <Link
          href={next}
          className="mt-2 inline-block text-sm font-semibold text-muted underline underline-offset-4 hover:text-brand"
        >
          Continue without an account
        </Link>
      </section>
    </div>
  );
}
