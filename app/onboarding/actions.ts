"use server";

import { redirect } from "next/navigation";
import { createAuthClient } from "@/lib/supabase-auth";
import { upsertProfile } from "@/lib/profile";
import type { DailyGoal } from "@/lib/types";

export async function completeOnboarding(formData: FormData) {
  const supabase = await createAuthClient();
  if (!supabase) redirect("/login?error=auth_unavailable");

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/onboarding");

  const displayName = (formData.get("display_name") as string | null)?.trim() ?? "";
  const dailyGoal = (formData.get("daily_goal") as DailyGoal | null) ?? "regular";

  await upsertProfile(user.id, {
    displayName: displayName || user.email?.split("@")[0] || "Student",
    dailyGoal,
    onboardingComplete: true,
  });

  redirect("/dashboard");
}
