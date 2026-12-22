"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";

async function requireTeacher() {
  const user = await getAuthenticatedUser();
  if (!user) return { user: null, error: "Not signed in." };
  const profile = await getProfile(user.id);
  const role = profile?.role ?? "student";
  if (role !== "teacher" && role !== "admin") return { user: null, error: "Teachers only." };
  return { user, error: null };
}

export async function createAssignment(formData: FormData): Promise<{ error: string } | null> {
  const { user, error: authError } = await requireTeacher();
  if (authError || !user) return { error: authError ?? "Not authorised." };

  const title = formData.get("title");
  const description = formData.get("description");
  const questionIdsRaw = formData.get("questionIds");
  const dueDateRaw = formData.get("dueDate");

  if (typeof title !== "string" || !title.trim()) return { error: "Title is required." };
  if (typeof questionIdsRaw !== "string" || !questionIdsRaw) return { error: "Select at least one question." };

  const questionIds = questionIdsRaw.split(",").filter(Boolean);
  if (questionIds.length === 0) return { error: "Select at least one question." };

  const supabase = db();
  if (!supabase) return { error: "Database not configured." };

  const { error } = await supabase.from("assignments").insert({
    created_by: user.id,
    title: title.trim(),
    description: typeof description === "string" && description.trim() ? description.trim() : null,
    question_ids: questionIds,
    due_date: typeof dueDateRaw === "string" && dueDateRaw ? dueDateRaw : null,
  });

  if (error) return { error: `Could not create assignment: ${error.message}` };

  redirect("/teacher/assignments");
}

export async function toggleAssignment(formData: FormData): Promise<void> {
  const { user, error: authError } = await requireTeacher();
  if (authError || !user) return;

  const id = formData.get("id");
  const isActiveRaw = formData.get("isActive");

  if (typeof id !== "string" || !id) return;

  const supabase = db();
  if (!supabase) return;

  const { error } = await supabase
    .from("assignments")
    .update({ is_active: isActiveRaw !== "true", updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("created_by", user.id);

  if (error) console.error("toggleAssignment failed", error.message);

  revalidatePath("/teacher/assignments");
}
