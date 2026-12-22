import { db } from "./supabase";
import type { Profile, DailyGoal, UserRole } from "./types";

function rowToProfile(row: Record<string, unknown>): Profile {
  return {
    userId: row.user_id as string,
    displayName: (row.display_name as string) || "",
    avatarUrl: (row.avatar_url as string) || null,
    role: (row.role as UserRole) || "student",
    onboardingComplete: Boolean(row.onboarding_complete),
    dailyGoal: (row.daily_goal as DailyGoal) || "regular",
    schoolId: (row.school_id as string) || null,
  };
}

export async function getProfile(userId: string): Promise<Profile | null> {
  const supabase = db();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", userId)
    .single();
  if (error || !data) return null;
  return rowToProfile(data as Record<string, unknown>);
}

export async function upsertProfile(
  userId: string,
  patch: Partial<Omit<Profile, "userId">>
): Promise<Profile | null> {
  const supabase = db();
  if (!supabase) return null;
  const payload: Record<string, unknown> = { user_id: userId };
  if (patch.displayName !== undefined) payload.display_name = patch.displayName;
  if (patch.avatarUrl !== undefined) payload.avatar_url = patch.avatarUrl;
  if (patch.role !== undefined) payload.role = patch.role;
  if (patch.onboardingComplete !== undefined) payload.onboarding_complete = patch.onboardingComplete;
  if (patch.dailyGoal !== undefined) payload.daily_goal = patch.dailyGoal;
  if (patch.schoolId !== undefined) payload.school_id = patch.schoolId;
  const { data, error } = await supabase
    .from("profiles")
    .upsert(payload, { onConflict: "user_id" })
    .select("*")
    .single();
  if (error || !data) return null;
  return rowToProfile(data as Record<string, unknown>);
}
