import { NextResponse } from "next/server";
import { getQuestion } from "@/lib/questions";
import { markAnswer, type MarkInput } from "@/lib/marker";
import { demoMark } from "@/lib/demo-marker";
import { isDemo } from "@/lib/mode";
import { db, isValidAnonId } from "@/lib/supabase";
import { readJsonObject } from "@/lib/request";
import { getAuthenticatedUser } from "@/lib/supabase-auth";

export const maxDuration = 60;

// In-process rate limiter: 20 requests per 60 s per IP.
// Works within a single process instance. For distributed enforcement,
// configure Vercel Firewall rules or add Upstash Redis.
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 20;
const rateLimiter = new Map<string, number[]>();

function isRateLimited(req: Request): boolean {
  const ip =
    (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() ||
    (req.headers.get("x-real-ip") ?? "") ||
    "unknown";
  const now = Date.now();
  const hits = (rateLimiter.get(ip) ?? []).filter((t) => t > now - RATE_WINDOW_MS);
  hits.push(now);
  rateLimiter.set(ip, hits);
  if (rateLimiter.size > 5_000) {
    for (const [k, v] of rateLimiter) {
      if (v.every((t) => t <= now - RATE_WINDOW_MS)) rateLimiter.delete(k);
    }
  }
  return hits.length > RATE_MAX;
}

const MAX_ANSWER = 6000;
const MAX_IMAGES = 2;
const MAX_IMAGE_B64 = 2_500_000; // ~1.8 MB per photo after browser resizing
const MAX_IMAGES_TOTAL_B64 = 3_800_000;
const MAX_REQUEST_BYTES = 4_200_000;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

export async function POST(req: Request) {
  if (isRateLimited(req)) {
    return NextResponse.json(
      { error: "Too many marking requests. Please wait a minute before trying again." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  const parsed = await readJsonObject(req, MAX_REQUEST_BYTES);
  if (parsed.error === "too_large") {
    return NextResponse.json({ error: "This request is too large. Try a smaller photo." }, { status: 413 });
  }
  if (parsed.error) return NextResponse.json({ error: "The request could not be read." }, { status: 400 });
  const { body } = parsed;

  const questionId = typeof body.questionId === "string" ? body.questionId : "";
  const question = questionId === "custom" ? null : getQuestion(questionId);
  if (questionId !== "custom" && !question) {
    return NextResponse.json({ error: "That question doesn't exist." }, { status: 404 });
  }

  const answerText = typeof body.answerText === "string" ? body.answerText : "";
  if (answerText.length > MAX_ANSWER) {
    return NextResponse.json({ error: "Your typed answer is too long. Keep it under 6,000 characters." }, { status: 400 });
  }

  if (body.images !== undefined && !Array.isArray(body.images)) {
    return NextResponse.json({ error: "Photos must be uploaded as a list." }, { status: 400 });
  }
  const rawImages = Array.isArray(body.images) ? body.images : [];
  if (rawImages.length > MAX_IMAGES) {
    return NextResponse.json({ error: "Add no more than 2 photos." }, { status: 400 });
  }
  const images: MarkInput["images"] = [];
  let totalImageB64 = 0;
  for (const img of rawImages) {
    if (!img || typeof img !== "object" || Array.isArray(img)) {
      return NextResponse.json({ error: "A photo could not be read." }, { status: 400 });
    }
    const image = img as Record<string, unknown>;
    const mediaType = IMAGE_TYPES.find((type) => type === image.mediaType);
    const data = typeof image.data === "string" ? image.data : "";
    if (
      !mediaType ||
      !data ||
      data.length > MAX_IMAGE_B64 ||
      data.length % 4 === 1 ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(data)
    ) {
      return NextResponse.json({ error: "Photos must be JPG, PNG or WebP and under 2 MB." }, { status: 400 });
    }
    totalImageB64 += data.length;
    if (totalImageB64 > MAX_IMAGES_TOTAL_B64) {
      return NextResponse.json({ error: "Your photos are too large. Try smaller images." }, { status: 413 });
    }
    images.push({ mediaType, data });
  }
  if (!answerText.trim() && images.length === 0) {
    return NextResponse.json({ error: "Type your answer or add a photo of your working first." }, { status: 400 });
  }

  const customQuestion = typeof body.customQuestion === "string" ? body.customQuestion : "";
  const customMarkScheme = typeof body.customMarkScheme === "string" ? body.customMarkScheme : "";
  if (customQuestion.length > 4000 || customMarkScheme.length > 6000) {
    return NextResponse.json({ error: "Your question or mark scheme is too long." }, { status: 400 });
  }
  if (!question && (!customQuestion.trim() || !customMarkScheme.trim())) {
    return NextResponse.json({ error: "Paste both the question and its mark scheme." }, { status: 400 });
  }

  const assignmentId =
    typeof body.assignmentId === "string" && /^[0-9a-f-]{36}$/.test(body.assignmentId)
      ? body.assignmentId
      : null;

  let user;
  try {
    user = await getAuthenticatedUser();
  } catch (error) {
    console.error("mark auth check failed", error);
    return NextResponse.json({ error: "Couldn't verify your sign-in. Please refresh and try again." }, { status: 503 });
  }

  let result;
  if (isDemo()) {
    if (!question) {
      return NextResponse.json(
        { error: "Marking your own question needs the AI, which is switched on once an API key is added. Try a built-in question for now." },
        { status: 400 },
      );
    }
    if (!answerText.trim()) {
      return NextResponse.json({ error: "Demo marking can't read photos. Type your working to try it." }, { status: 400 });
    }
    result = demoMark(question, answerText, images.length > 0);
  } else {
    try {
      result = await markAnswer({ question: question ?? null, customQuestion, customMarkScheme, answerText, images });
    } catch (err) {
      console.error("mark failed", err);
      const msg = (err as Error).message || "";
      if (msg.startsWith("The free AI model is busy")) return NextResponse.json({ error: msg }, { status: 429 });
      return NextResponse.json({ error: "Marking failed. Check your connection and try again." }, { status: 502 });
    }
  }

  // Log the attempt anonymously for the progress page and the impact study.
  // Photos are never stored.
  let attemptId: string | null = null;
  let saveWarning: string | null = null;
  const anonId = body.anonId;
  const supabase = db();
  if (supabase && (isValidAnonId(anonId) || user)) {
    const { data, error } = await supabase
      .from("attempts")
      .insert({
        anon_id: isValidAnonId(anonId) ? anonId : null,
        user_id: user?.id ?? null,
        question_id: result.questionId,
        topic: question?.topic ?? "Own question",
        score: result.score,
        max_score: result.maxScore,
        confidence: result.confidence,
        answer_text: answerText || null,
        had_photo: images.length > 0,
        result,
        ...(assignmentId ? { assignment_id: assignmentId } : {}),
      })
      .select("id")
      .single();
    if (error) {
      console.error("attempt log failed", error.message);
      saveWarning = "Your answer was marked, but progress could not be saved to the database. A copy was saved in this browser.";
    }
    attemptId = data?.id ?? null;
  } else {
    saveWarning = "Your answer was marked. Progress is saved in this browser on this device only.";
  }

  // Best-effort dual-write to ILAP submissions table for authenticated users.
  // Failures are non-fatal — they don't affect the response or the attempts write.
  if (supabase && user && attemptId) {
    (async () => {
      try {
        const { data: sub } = await supabase
          .from("submissions")
          .insert({
            student_id: user.id,
            source: assignmentId ? "assignment" : "practice",
            source_id: assignmentId ?? undefined,
            total_score: result.score,
            total_max_score: result.maxScore,
          })
          .select("id")
          .single();

        if (!sub) return;

        const { data: sa } = await supabase
          .from("submission_answers")
          .insert({
            submission_id: sub.id,
            question_index: 0,
            answer_text: answerText || null,
            had_photo: images.length > 0,
          })
          .select("id")
          .single();

        if (!sa) return;

        const { data: mr } = await supabase
          .from("mark_results")
          .insert({
            submission_answer_id: sa.id,
            score: result.score,
            max_score: result.maxScore,
            summary: result.summary,
            next_step: result.nextStep,
            confidence: result.confidence,
            reading_issues: result.readingIssues,
            rule_adjustments: result.ruleAdjustments,
            mode: result.mode,
          })
          .select("id")
          .single();

        if (!mr) return;

        await supabase.from("mark_point_results").insert(
          result.points.map((p) => ({
            mark_result_id: mr.id,
            point_id: p.id,
            type: p.type,
            max_marks: p.maxMarks,
            description: p.description,
            awarded: p.awarded,
            evidence: p.evidence,
            reason: p.reason,
            adjusted_by_rules: p.adjustedByRules ?? null,
          }))
        );
      } catch (err) {
        console.error("ILAP submissions dual-write failed", (err as Error).message);
      }
    })();
  }

  return NextResponse.json({
    result,
    attemptId,
    topic: question?.topic ?? "Own question",
    saved: !!attemptId,
    saveWarning,
  });
}
