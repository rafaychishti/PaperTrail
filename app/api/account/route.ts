import { NextResponse } from "next/server";
import { fail } from "@/lib/api";
import { adminClient, userClient } from "@/lib/supabase";

/** Deletes the signed-in student's account. Their attempts go with it (on delete cascade). */
export async function DELETE(req: Request) {
  if ((req.headers.get("sec-fetch-site") ?? "same-origin") !== "same-origin") return fail("This request came from another site.", 403);
  const client = await userClient();
  const user = client ? (await client.auth.getUser()).data.user : null;
  if (!client || !user) return fail("Sign in first.", 401);
  const admin = adminClient();
  if (!admin) return fail("Accounts can't be deleted here yet. Contact the site owner.", 503);
  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) {
    console.error("Account deletion failed:", error.message);
    return fail("Your account couldn't be deleted. Try again.", 502);
  }
  await client.auth.signOut({ scope: "local" });
  return NextResponse.json({ ok: true });
}
