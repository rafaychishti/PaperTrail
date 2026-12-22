import { NextResponse, type NextRequest } from "next/server";
import { safeReturnPath } from "@/lib/auth-utils";
import { googleEnabled } from "@/lib/env";
import { siteUrl, userClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const base = await siteUrl();
  const client = await userClient();
  if (!client || !googleEnabled()) return NextResponse.redirect(new URL("/login?error=google", base));
  const callback = new URL("/auth/callback", base);
  callback.searchParams.set("next", safeReturnPath(request.nextUrl.searchParams.get("next"), "/progress"));
  const { data, error } = await client.auth.signInWithOAuth({ provider: "google", options: { redirectTo: callback.toString() } });
  if (error || !data.url) return NextResponse.redirect(new URL("/login?error=google", base));
  return NextResponse.redirect(data.url);
}
