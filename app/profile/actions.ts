"use server";

import { createAuthClient } from "@/lib/supabase-auth";
import { upsertProfile } from "@/lib/profile";
import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import type { DailyGoal } from "@/lib/types";

export async function updateProfile(formData: FormData): Promise<{ error?: string }> {
  const supabase = await createAuthClient();
  if (!supabase) return { error: "Not authenticated" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const displayName = (formData.get("displayName") as string | null)?.trim() ?? "";
  const dailyGoal = (formData.get("dailyGoal") as DailyGoal | null) ?? "regular";

  if (displayName.length < 1 || displayName.length > 50) {
    return { error: "Display name must be 1–50 characters." };
  }
  if (!["casual", "regular", "serious"].includes(dailyGoal)) {
    return { error: "Invalid daily goal." };
  }

  await upsertProfile(user.id, { displayName, dailyGoal });
  revalidatePath("/profile");
  return {};
}

export async function addExamDate(formData: FormData): Promise<{ error?: string }> {
  const supabase = await createAuthClient();
  if (!supabase) return { error: "Not authenticated" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const subjectName = (formData.get("subjectName") as string | null)?.trim() ?? "";
  const paperName = (formData.get("paperName") as string | null)?.trim() || null;
  const examDate = formData.get("examDate") as string | null;

  if (!subjectName) return { error: "Subject name is required." };
  if (!examDate) return { error: "Exam date is required." };

  const service = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  await service.from("exam_dates").insert({
    user_id: user.id,
    subject_name: subjectName,
    paper_name: paperName,
    exam_date: examDate,
  });

  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return {};
}

export async function deleteExamDate(id: string): Promise<void> {
  const supabase = await createAuthClient();
  if (!supabase) return;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const service = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  await service.from("exam_dates").delete().eq("id", id).eq("user_id", user.id);
  revalidatePath("/profile");
  revalidatePath("/dashboard");
}
