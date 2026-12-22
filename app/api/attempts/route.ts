import { NextResponse } from "next/server";
import { fail, readBody } from "@/lib/api";
import { AttemptsBody } from "@/lib/schemas";
import { userClient } from "@/lib/supabase";
import type { Attempt } from "@/lib/types";

async function session() {
  const client = await userClient();
  const user = client ? (await client.auth.getUser()).data.user : null;
  return client && user ? { client, user } : null;
}

export async function GET() {
  const s = await session();
  if (!s) return fail("Sign in to see saved progress.", 401);
  const { data, error } = await s.client.from("practice_attempts").select("id, question_id, subject, topic, kind, mode, score, max_score, created_at").order("created_at", { ascending: false }).limit(1000);
  if (error) {
    console.error("Loading attempts failed:", error.message);
    return fail("Your saved progress couldn't be loaded.", 502);
  }
  const attempts: Attempt[] = data.map((r) => ({
    id: r.id, questionId: r.question_id, subject: r.subject, topic: r.topic, kind: r.kind, mode: r.mode,
    score: r.score, maxScore: r.max_score, createdAt: new Date(r.created_at).toISOString(),
  }));
  return NextResponse.json({ attempts });
}

export async function POST(req: Request) {
  const { data, error } = await readBody(req, AttemptsBody, 300_000);
  if (error) return error;
  const s = await session();
  if (!s) return fail("Sign in to save progress to your account.", 401);
  const rows = data.attempts.map((a) => ({
    id: a.id, user_id: s.user.id, question_id: a.questionId, subject: a.subject, topic: a.topic, kind: a.kind, mode: a.mode,
    score: a.score, max_score: a.maxScore, created_at: a.createdAt,
  }));
  const res = await s.client.from("practice_attempts").upsert(rows, { onConflict: "id", ignoreDuplicates: true });
  if (res.error) {
    console.error("Saving attempts failed:", res.error.message);
    return fail("Your progress couldn't be saved to your account. It's still in this browser.", 502);
  }
  return NextResponse.json({ saved: rows.length });
}

export async function DELETE(req: Request) {
  if ((req.headers.get("sec-fetch-site") ?? "same-origin") !== "same-origin") return fail("This request came from another site.", 403);
  const s = await session();
  if (!s) return fail("Sign in first.", 401);
  const { error } = await s.client.from("practice_attempts").delete().eq("user_id", s.user.id);
  return error ? fail("Your progress couldn't be deleted. Try again.", 502) : NextResponse.json({ ok: true });
}
