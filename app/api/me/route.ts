import { NextResponse } from "next/server";
import { aiProvider, serviceRoleKey, supabaseConfig } from "@/lib/env";
import { currentUser } from "@/lib/supabase";

/** What the browser needs to know: who is signed in and which features are on. */
export async function GET() {
  const user = await currentUser();
  const accounts = Boolean(supabaseConfig());
  return NextResponse.json(
    { user: user ? { email: user.email ?? "" } : null, accounts, ai: Boolean(aiProvider()), reports: accounts && Boolean(serviceRoleKey()) },
    { headers: { "cache-control": "private, no-store" } },
  );
}
