"use server";

import { createAuthClient } from "@/lib/supabase-auth";
import { createClient } from "@supabase/supabase-js";

export async function toggleBookmark(
  itemType: "question" | "note" | "flashcard",
  itemId: string,
  itemLabel?: string
): Promise<{ bookmarked: boolean }> {
  const supabase = await createAuthClient();
  if (!supabase) return { bookmarked: false };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { bookmarked: false };

  const service = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data: existing } = await service
    .from("bookmarks")
    .select("id")
    .eq("user_id", user.id)
    .eq("item_type", itemType)
    .eq("item_id", itemId)
    .maybeSingle();

  if (existing) {
    await service.from("bookmarks").delete().eq("id", existing.id);
    return { bookmarked: false };
  } else {
    await service.from("bookmarks").insert({
      user_id: user.id,
      item_type: itemType,
      item_id: itemId,
      item_label: itemLabel ?? null,
    });
    return { bookmarked: true };
  }
}

export async function isBookmarked(
  itemType: "question" | "note" | "flashcard",
  itemId: string
): Promise<boolean> {
  const supabase = await createAuthClient();
  if (!supabase) return false;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;

  const service = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data } = await service
    .from("bookmarks")
    .select("id")
    .eq("user_id", user.id)
    .eq("item_type", itemType)
    .eq("item_id", itemId)
    .maybeSingle();

  return !!data;
}
