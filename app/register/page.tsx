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

  // Email confirmation pending — show inbox check message instead of form.
  if (params.pending === "1") {
    const sentTo = params.email ? decodeURIComponent(params.email) : "your email address";
    return (
      <section className="mx-auto max-w-lg py-16">
        <p className="hand text-lg text-red">PaperTrail</p>
        <h1 className="mt-2 text-3xl font-bold">Check your inbox</h1>
        <p className="mt-4 text-muted">
          We&apos;ve sent a confirmation link to <strong className="text-ink">{sentTo}</strong>.
          Click the link in that email to activate your account and continue.
        </p>
        <p className="mt-4 text-sm text-muted">
          No email? Check your spam folder. The link expires after one hour.
        </p>
        <Link
          href={`/login?next=${encodeURIComponent(next)}`}
          className="mt-8 inline-block font-bold underline underline-offset-4 hover:text-red"
        >
          Back to sign in
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-lg py-16">
      <p className="hand text-lg text-red">PaperTrail</p>
      <h1 className="mt-2 text-3xl font-bold">Create your account</h1>
      <p className="mt-3 text-muted">
        Track your progress, review past attempts, and study smarter.
      </p>

      {error && (
        <p role="alert" className="mt-6 rounded-sm bg-red-wash px-4 py-3 text-red">
          {error}
        </p>
      )}

      <form action={registerWithEmail} className="mt-8 flex flex-col gap-4">
        <input type="hidden" name="next" value={next} />

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-bold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="rounded-md border border-rule bg-sheet px-3 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-ink"
            placeholder="you@example.com"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm font-bold">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="new-password"
            minLength={8}
            className="rounded-md border border-rule bg-sheet px-3 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-ink"
            placeholder="8 characters minimum"
          />
        </div>

        <button
          type="submit"
          className="mt-2 rounded-md bg-ink px-5 py-3 font-bold text-paper hover:opacity-90"
        >
          Create account
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        Already have an account?{" "}
        <Link
          href={`/login?next=${encodeURIComponent(next)}`}
          className="font-bold underline underline-offset-4 hover:text-red"
        >
          Sign in
        </Link>
      </p>

      <Link
        href={next}
        className="mt-4 inline-block text-sm font-bold underline underline-offset-4 hover:text-red"
      >
        Continue without an account
      </Link>
    </section>
  );
}
