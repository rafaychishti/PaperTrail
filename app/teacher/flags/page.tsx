import { db } from "@/lib/supabase";
import FlagsClient from "./flags-client";
import type { PointResult } from "@/lib/types";

// ── Shapes returned from Supabase join ──────────────────────────────────────

type AttemptJoin = {
  topic: string;
  question_id: string;
  answer_text: string | null;
  score: number;
  max_score: number;
  result: { points: PointResult[] } | null;
};

type FlagRow = {
  id: string;
  attempt_id: string;
  anon_id: string | null;
  point_id: string;
  note: string | null;
  reviewed: boolean;
  teacher_agrees: boolean | null;
  resolution: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  submission_id: string | null;
  created_at: string;
  attempts: AttemptJoin;
};

// ── Shape passed to the client component ────────────────────────────────────

export type FlagWithContext = {
  flagId: string;
  attemptId: string;
  pointId: string;
  note: string | null;
  resolution: string | null;
  submissionId: string | null;
  createdAt: string;
  topic: string;
  questionId: string;
  answerText: string | null;
  score: number;
  maxScore: number;
  point: PointResult | null;
};

export default async function TeacherFlagsPage() {
  const supabase = db();

  if (!supabase) {
    return (
      <div className="py-10">
        <h1 className="text-2xl font-bold">Flags queue</h1>
        <p className="mt-4 text-muted">Database is not configured. Set SUPABASE_SERVICE_ROLE_KEY to use this page.</p>
      </div>
    );
  }

  const { data, error } = await supabase
    .from("flags")
    .select("*, attempts!inner(topic, question_id, answer_text, score, max_score, result)")
    .or("reviewed.eq.false,resolution.eq.pending,resolution.is.null")
    .order("created_at", { ascending: true })
    .limit(100);

  if (error) {
    console.error("flags query failed", error.message);
    return (
      <div className="py-10">
        <h1 className="text-2xl font-bold">Flags queue</h1>
        <p className="mt-4 text-red">Could not load flags: {error.message}</p>
      </div>
    );
  }

  const rows = (data ?? []) as FlagRow[];

  const flags: FlagWithContext[] = rows.map((row) => {
    const attempt = row.attempts;
    const points = attempt.result?.points ?? [];
    const point = points.find((p) => p.id === row.point_id) ?? null;

    return {
      flagId: row.id,
      attemptId: row.attempt_id,
      pointId: row.point_id,
      note: row.note,
      resolution: row.resolution,
      submissionId: row.submission_id,
      createdAt: row.created_at,
      topic: attempt.topic,
      questionId: attempt.question_id,
      answerText: attempt.answer_text,
      score: attempt.score,
      maxScore: attempt.max_score,
      point,
    };
  });

  return (
    <div className="py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-2xl font-bold">Flags queue</h1>
        <p className="text-sm text-muted">
          {flags.length === 0
            ? "No pending flags."
            : `${flags.length} flag${flags.length > 1 ? "s" : ""} awaiting review`}
        </p>
      </div>

      {flags.length === 0 ? (
        <div className="mt-8 rounded-lg border border-rule bg-wash p-8 text-center text-muted">
          All flags have been reviewed. Check back later.
        </div>
      ) : (
        <FlagsClient flags={flags} />
      )}
    </div>
  );
}
