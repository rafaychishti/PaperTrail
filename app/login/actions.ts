"use server";

import { redirect } from "next/navigation";
import { createAuthClient } from "@/lib/supabase-auth";
import { safeReturnPath } from "@/lib/auth-utils";

export async function signInWithEmail(formData: FormData) {
  const email = (formData.get("email") as string | null)?.trim() ?? "";
  const password = (formData.get("password") as string | null) ?? "";
  const next = safeReturnPath(formData.get("next") as string | null);

  if (!email || !password) {
    redirect("/login?error=missing_fields");
  }

  const supabase = await createAuthClient();
  if (!supabase) redirect("/login?error=auth_unavailable");

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.message.toLowerCase().includes("invalid")) {
      redirect("/login?error=invalid_credentials");
    }
    console.error("sign in error", error.message);
    redirect("/login?error=sign_in_failed");
  }

  redirect(next);
}
