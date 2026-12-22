"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase";
import { getAuthenticatedUser } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";

type ResolveResult = { error: string } | null;

export async function resolveFlag(formData: FormData): Promise<ResolveResult> {
  // ── Auth + role check ───────────────────────────────────────────────────
  const user = await getAuthenticatedUser();
  if (!user) return { error: "You must be signed in to resolve flags." };

  const profile = await getProfile(user.id);
  const role = profile?.role ?? "student";
  if (role !== "teacher" && role !== "admin") {
    return { error: "Only teachers and admins can resolve flags." };
  }

  // ── Parse form fields ───────────────────────────────────────────────────
  const flagId = formData.get("flagId");
  const resolution = formData.get("resolution");
  const overrideAwardedRaw = formData.get("overrideAwarded");

  if (typeof flagId !== "string" || !flagId) return { error: "Missing flag ID." };
  if (resolution !== "upheld" && resolution !== "overridden") {
    return { error: "Resolution must be 'upheld' or 'overridden'." };
  }

  const overrideAwarded =
    resolution === "overridden" && overrideAwardedRaw !== null
      ? Number(overrideAwardedRaw)
      : undefined;

  if (resolution === "overridden" && overrideAwarded !== undefined && isNaN(overrideAwarded)) {
    return { error: "Override award must be a number." };
  }

  const supabase = db();
  if (!supabase) return { error: "Database is not configured." };

  // ── Fetch the flag row (we need submission_id for override chain) ────────
  const { data: flagRow, error: fetchError } = await supabase
    .from("flags")
    .select("id, submission_id, point_id, reviewed")
    .eq("id", flagId)
    .single();

  if (fetchError || !flagRow) {
    return { error: `Flag not found: ${fetchError?.message ?? "unknown error"}` };
  }

  if ((flagRow as { reviewed: boolean }).reviewed) {
    return { error: "This flag has already been reviewed." };
  }

  // ── Update the flags row ────────────────────────────────────────────────
  const { error: updateError } = await supabase
    .from("flags")
    .update({
      reviewed: true,
      reviewed_by: user.id,
      reviewed_at: new Date().toISOString(),
      resolution,
      teacher_agrees: resolution === "upheld",
    })
    .eq("id", flagId);

  if (updateError) {
    return { error: `Failed to update flag: ${updateError.message}` };
  }

  // ── Insert mark_override if overriding ──────────────────────────────────
  if (resolution === "overridden" && overrideAwarded !== undefined) {
    const submissionId = (flagRow as { submission_id: string | null }).submission_id;
    const pointId = (flagRow as { point_id: string }).point_id;

    if (submissionId) {
      // Find the mark_point_result linked via submission_id chain.
      // mark_point_results links back through mark_result_id which links to submission_id.
      // We look up mark_point_results where the parent mark_result has this submission_id
      // and the point_id matches.
      const { data: mprRows, error: mprError } = await supabase
        .from("mark_point_results")
        .select("id, awarded, mark_result_id")
        .eq("point_id", pointId);

      if (!mprError && mprRows && mprRows.length > 0) {
        // Filter to those whose parent mark_result belongs to this submission.
        const markResultIds = (mprRows as { id: string; awarded: number; mark_result_id: string }[]).map(
          (r) => r.mark_result_id
        );

        // mark_results links via submission_answers → submissions, not directly.
        const { data: saRows } = await supabase
          .from("submission_answers")
          .select("id")
          .eq("submission_id", submissionId);
        const saIds = (saRows ?? []).map((r: { id: string }) => r.id);

        const { data: mrRows } = saIds.length
          ? await supabase
              .from("mark_results")
              .select("id")
              .in("submission_answer_id", saIds)
              .in("id", markResultIds)
          : { data: [] };

        const validMarkResultIds = new Set((mrRows ?? []).map((r: { id: string }) => r.id));
        const targetMpr = (mprRows as { id: string; awarded: number; mark_result_id: string }[]).find(
          (r) => validMarkResultIds.has(r.mark_result_id)
        );

        if (targetMpr) {
          const { error: overrideError } = await supabase.from("mark_overrides").insert({
            mark_point_result_id: targetMpr.id,
            overridden_by: user.id,
            original_awarded: targetMpr.awarded,
            override_awarded: overrideAwarded,
            reason: `Teacher override via flags queue (flag ${flagId})`,
          });

          if (overrideError) {
            // Non-fatal: the flag is already updated; log and continue.
            console.error("mark_override insert failed", overrideError.message);
          }
        }
      }
    }
  }

  revalidatePath("/teacher/flags");
  return null;
}
