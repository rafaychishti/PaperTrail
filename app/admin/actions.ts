"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";

const VALID_ROLES = ["student", "teacher", "admin"] as const;
type Role = (typeof VALID_ROLES)[number];

export async function setUserRole(formData: FormData): Promise<void> {
  const caller = await getAuthenticatedUser();
  if (!caller) return;

  const callerProfile = await getProfile(caller.id);
  if (callerProfile?.role !== "admin") return;

  const targetUserId = formData.get("userId");
  const role = formData.get("role");

  if (typeof targetUserId !== "string" || !targetUserId) return;
  if (!VALID_ROLES.includes(role as Role)) return;

  const supabase = db();
  if (!supabase) return;

  const { error } = await supabase
    .from("profiles")
    .update({ role, updated_at: new Date().toISOString() })
    .eq("user_id", targetUserId);

  if (error) console.error("setUserRole failed", error.message);

  revalidatePath("/admin");
}
