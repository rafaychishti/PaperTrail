import { NextResponse, type NextRequest } from "next/server";
import { safeReturnPath } from "@/lib/auth-utils";
import { siteUrl, userClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const base = await siteUrl();
  const next = safeReturnPath(request.nextUrl.searchParams.get("next"), "/progress");
  const code = request.nextUrl.searchParams.get("code");
  const client = await userClient();
  if (!client || !code) return NextResponse.redirect(new URL("/login?error=link", base));
  const { error } = await client.auth.exchangeCodeForSession(code);
  if (error) {
    console.error("Auth callback failed:", error.message);
    return NextResponse.redirect(new URL("/login?error=link", base));
  }
  return NextResponse.redirect(new URL(next, base));
}
