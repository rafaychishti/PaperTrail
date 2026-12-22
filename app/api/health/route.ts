import { NextResponse } from "next/server";
import { aiProvider, supabaseConfig } from "@/lib/env";
import { adminClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

/** Setup check. Says what is connected without exposing keys or error details. */
export async function GET() {
  let database = "off";
  if (supabaseConfig()) {
    const admin = adminClient();
    if (!admin) database = "missing service role key";
    else database = (await admin.from("practice_attempts").select("id").limit(1)).error ? "connected, but run supabase/schema.sql" : "ready";
  }
  return NextResponse.json({ ok: true, ai: aiProvider() ?? "off", database });
}
