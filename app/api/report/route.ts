import { NextResponse } from "next/server";
import { fail, readBody } from "@/lib/api";
import { checkLimit } from "@/lib/rate-limit";
import { ReportBody } from "@/lib/schemas";
import { adminClient, currentUser } from "@/lib/supabase";

export async function POST(req: Request) {
  const { data, error } = await readBody(req, ReportBody);
  if (error) return error;
  const admin = adminClient();
  if (!admin) return fail("Reports aren't switched on yet.", 503);
  const limited = await checkLimit(req, "report");
  if (limited) return fail(limited, 429);
  const user = await currentUser();
  const res = await admin.from("mark_reports").insert({
    user_id: user?.id ?? null, question_id: data.questionId, point_id: data.pointId, awarded: data.awarded,
    description: data.description, evidence: data.evidence, reason: data.reason, note: data.note,
  });
  if (res.error) {
    console.error("Saving a report failed:", res.error.message);
    return fail("The report couldn't be sent. Try again.", 502);
  }
  return NextResponse.json({ ok: true });
}
