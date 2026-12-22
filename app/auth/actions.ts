"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { safeReturnPath } from "@/lib/auth-utils";
import { siteUrl, userClient } from "@/lib/supabase";

export type FormState = { error?: string; notice?: string; email?: string; exists?: boolean };

const Email = z.email("Enter a valid email address.");
const Password = z.string().min(8, "Use at least 8 characters for your password.").max(72, "Use 72 characters or fewer.");
const OFF = "Accounts aren't switched on yet. You can still practise without one.";
const field = (form: FormData, name: string) => String(form.get(name) ?? "");

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const email = field(form, "email").trim();
  const client = await userClient();
  if (!client) return { error: OFF, email };
  const { error } = await client.auth.signInWithPassword({ email, password: field(form, "password") });
  if (error) {
    if (error.code === "email_not_confirmed") return { error: "Confirm your email first. Check your inbox for the link.", email };
    if (error.status === 429) return { error: "Too many tries. Wait a minute, then try again.", email };
    return { error: "That email and password don't match an account.", email };
  }
  redirect(safeReturnPath(field(form, "next"), "/progress"));
}

export async function register(_: FormState, form: FormData): Promise<FormState> {
  const email = field(form, "email").trim();
  const checked = z.object({ email: Email, password: Password }).safeParse({ email, password: field(form, "password") });
  if (!checked.success) return { error: checked.error.issues[0].message, email };
  const client = await userClient();
  if (!client) return { error: OFF, email };
  const next = safeReturnPath(field(form, "next"), "/progress");
  const { data, error } = await client.auth.signUp({ ...checked.data, options: { emailRedirectTo: `${await siteUrl()}/auth/callback?next=${encodeURIComponent(next)}` } });
  if (error) {
    if (error.code === "user_already_exists" || error.code === "email_exists") return { exists: true, email };
    console.error("Sign-up failed:", error.code, error.message);
    if (error.code === "weak_password") return { error: "Choose a stronger password.", email };
    if (error.status === 429) return { error: "Too many sign-ups right now. Try again in a few minutes.", email };
    return { error: "Your account couldn't be created. Check your details and try again.", email };
  }
  if (data.session) redirect(next);
  // Supabase reports a repeat sign-up as a success with no identities, and sends no email.
  if (data.user && !data.user.identities?.length) return { exists: true, email };
  return { notice: `We've sent a link to ${email}. Open it in this browser to finish. If it isn't there in a few minutes, check your spam folder.` };
}

export async function requestReset(_: FormState, form: FormData): Promise<FormState> {
  const email = field(form, "email").trim();
  const checked = Email.safeParse(email);
  if (!checked.success) return { error: checked.error.issues[0].message, email };
  const client = await userClient();
  if (!client) return { error: OFF, email };
  const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: `${await siteUrl()}/auth/callback?next=/account` });
  if (error?.status === 429) return { error: "Too many requests. Wait a few minutes, then try again.", email };
  if (error) console.error("Password reset failed:", error.message);
  return { notice: "If that email has an account, a reset link is on its way. Open it in this browser." };
}

export async function changePassword(_: FormState, form: FormData): Promise<FormState> {
  const checked = Password.safeParse(field(form, "password"));
  if (!checked.success) return { error: checked.error.issues[0].message };
  const client = await userClient();
  if (!client) return { error: OFF };
  const { error } = await client.auth.updateUser({ password: checked.data });
  if (error?.code === "same_password") return { error: "That's already your password." };
  if (error) return { error: "Your password couldn't be changed. Sign in again, then retry." };
  return { notice: "Your password has been changed." };
}

export async function signOut() {
  const client = await userClient();
  await client?.auth.signOut();
  redirect("/");
}
