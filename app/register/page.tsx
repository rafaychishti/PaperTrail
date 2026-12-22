import type { Metadata } from "next";
import Link from "next/link";
import { register } from "@/app/auth/actions";
import { AuthForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";

export const metadata: Metadata = { title: "Create an account", robots: { index: false } };
export const dynamic = "force-dynamic";

export default function Register() {
  return (
    <AuthShell title="Create an account" lead="Keep your progress safe and pick up on any device. Anything you’ve already done in this browser comes with you." google foot={<>Already have one? <Link href="/login" className="text-link underline">Sign in</Link></>}>
      <AuthForm action={register} submit="Create account" fields={["email", "new-password"]} />
      <p className="mt-4 text-sm leading-6 text-muted">By creating an account you agree to the <Link href="/terms" className="text-link underline">terms</Link> and <Link href="/privacy" className="text-link underline">privacy policy</Link>.</p>
    </AuthShell>
  );
}
