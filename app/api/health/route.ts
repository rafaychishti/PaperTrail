import { NextResponse } from "next/server";
import { isDemo } from "@/lib/mode";
import { db } from "@/lib/supabase";

export const dynamic = "force-dynamic";

function configWarnings(): string[] {
  const w: string[] = [];
  if (!process.env.ANTHROPIC_API_KEY && !process.env.OPENROUTER_API_KEY) {
    w.push("No AI key configured. Running in demo mode.");
  }
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    w.push("Supabase not configured. Progress stored in browser only.");
  }
  return w;
}

export async function GET() {
  const warnings = configWarnings();
  if (warnings.length) console.error("PaperTrail config warnings:", warnings.join(" | "));

  const supabase = db();
  const mode = isDemo() ? "demo" : "ai";
  if (!supabase) {
    return NextResponse.json({ status: "ok", mode, storage: "off", warnings });
  }

  const { error } = await supabase.from("attempts").select("id, user_id").limit(1);
  if (error) {
    console.error("health check failed", error.message);
    return NextResponse.json({ status: "degraded", mode, storage: "unavailable", warnings }, { status: 503 });
  }
  return NextResponse.json({ status: "ok", mode, storage: "connected", warnings });
}
