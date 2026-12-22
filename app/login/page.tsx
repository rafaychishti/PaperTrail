import type { Metadata } from "next";
import Link from "next/link";
import { signIn } from "@/app/auth/actions";
import { AuthForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";
import { safeReturnPath } from "@/lib/auth-utils";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };
const ERRORS: Record<string, string> = {
  link: "That link has expired or was opened in a different browser. Sign in, or ask for a new one.",
  google: "Google sign-in isn't available right now. Use your email instead.",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string | string[]; error?: string | string[] }> }) {
  const p = await searchParams;
  const next = safeReturnPath(typeof p.next === "string" ? p.next : null, "/progress");
  return (
    <AuthShell title="Welcome back" lead="Sign in to see your progress on any device." next={next} google foot={<>New here? <Link href="/register" className="text-link underline">Create an account</Link></>}>
      <AuthForm action={signIn} submit="Sign in" fields={["email", "password"]} next={next} initialError={typeof p.error === "string" ? ERRORS[p.error] : undefined} />
      <p className="mt-4 text-center"><Link href="/forgot-password" className="inline-flex min-h-11 items-center text-sm text-link underline">Forgot your password?</Link></p>
    </AuthShell>
  );
}
