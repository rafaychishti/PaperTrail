"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createAuthClient } from "@/lib/supabase-auth";
import { safeReturnPath } from "@/lib/auth-utils";

export async function registerWithEmail(formData: FormData) {
  const email = (formData.get("email") as string | null)?.trim() ?? "";
  const password = (formData.get("password") as string | null) ?? "";
  const next = safeReturnPath(formData.get("next") as string | null, "/onboarding");

  if (!email || !password) {
    redirect("/register?error=missing_fields");
  }
  if (password.length < 8) {
    redirect("/register?error=password_too_short");
  }

  const supabase = await createAuthClient();
  if (!supabase) redirect("/register?error=auth_unavailable");

  // Build the absolute URL for the email confirmation link.
  // After clicking, Supabase redirects here → callback exchanges code → session created.
  const headersList = await headers();
  const origin = headersList.get("origin") ?? headersList.get("x-forwarded-proto")
    ? `${headersList.get("x-forwarded-proto")}://${headersList.get("x-forwarded-host") ?? headersList.get("host")}`
    : "http://localhost:3000";
  const emailRedirectTo = `${origin}/auth/callback?next=${encodeURIComponent(next)}`;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo },
  });

  if (error) {
    if (error.message.toLowerCase().includes("already registered")) {
      redirect("/register?error=already_registered");
    }
    console.error("register error", error.message);
    redirect("/register?error=register_failed");
  }

  // Session is null when email confirmation is required.
  // Redirect to a "check your inbox" state rather than the protected onboarding route.
  if (!data.session) {
    redirect(`/register?pending=1&email=${encodeURIComponent(email)}`);
  }

  // Auto-confirmed (e.g. dev mode with confirm disabled) — go straight to onboarding.
  redirect(next);
}
