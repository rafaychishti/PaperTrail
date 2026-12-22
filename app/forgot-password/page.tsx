import type { Metadata } from "next";
import Link from "next/link";
import { requestReset } from "@/app/auth/actions";
import { AuthForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";

export const metadata: Metadata = { title: "Reset your password", robots: { index: false } };
export const dynamic = "force-dynamic";

export default function Forgot() {
  return <AuthShell title="Reset your password" lead="We’ll email you a link to choose a new one." foot={<Link href="/login" className="text-link underline">Back to sign in</Link>}><AuthForm action={requestReset} submit="Send the link" fields={["email"]} /></AuthShell>;
}
