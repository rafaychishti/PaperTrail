import { redirect } from "next/navigation";
import Link from "next/link";
import { createAuthClient } from "@/lib/supabase-auth";
import { createClient } from "@supabase/supabase-js";

type Attempt = {
  id: string;
  question_id: string;
  topic: string;
  score: number;
  max_score: number;
  confidence: string | null;
  created_at: string;
  assignment_id: string | null;
};

function pct(a: Attempt) {
  return a.max_score ? Math.round((100 * a.score) / a.max_score) : 0;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

function ScoreBadge({ attempt }: { attempt: Attempt }) {
  const p = pct(attempt);
  const color = p >= 70 ? "bg-ok-wash text-ok" : p >= 40 ? "bg-warning-wash text-warning" : "bg-red-wash text-red";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${color}`}>
      {attempt.score}/{attempt.max_score} ({p}%)
    </span>
  );
}

export default async function HistoryPage() {
  const supabase = await createAuthClient();
  if (!supabase) redirect("/login?next=/history");

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/history");

  const serviceClient = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data: attempts } = await serviceClient
    .from("attempts")
    .select("id, question_id, topic, score, max_score, confidence, created_at, assignment_id")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(200);

  const rows = (attempts ?? []) as Attempt[];

  if (rows.length === 0) {
    return (
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">History</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">Attempt History</h1>
        <div className="mt-10 rounded-2xl border border-rule bg-sheet p-10 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-wash">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7 text-brand">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <p className="font-bold text-ink">No attempts yet</p>
          <p className="mt-1 text-sm text-muted">Your practice history will appear here after you answer questions.</p>
          <Link
            href="/practice/setup"
            className="mt-5 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white shadow-[0_6px_20px_rgba(100,85,245,.3)] transition-colors hover:bg-brand-dark"
          >
            Start practising
          </Link>
        </div>
      </div>
    );
  }

  // Group by date
  const grouped = new Map<string, Attempt[]>();
  for (const attempt of rows) {
    const date = attempt.created_at.slice(0, 10);
    if (!grouped.has(date)) grouped.set(date, []);
    grouped.get(date)!.push(attempt);
  }

  const totalAttempts = rows.length;
  const avgScore = Math.round(rows.reduce((sum, a) => sum + pct(a), 0) / totalAttempts);

  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">History</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">Attempt History</h1>

      {/* Summary stats */}
      <div className="mt-6 flex flex-wrap gap-4">
        <div className="rounded-2xl border border-rule bg-sheet px-5 py-4 text-center shadow-sm">
          <p className="text-2xl font-extrabold tabular-nums text-ink">{totalAttempts}</p>
          <p className="text-xs text-muted">total attempts</p>
        </div>
        <div className="rounded-2xl border border-rule bg-sheet px-5 py-4 text-center shadow-sm">
          <p className="text-2xl font-extrabold tabular-nums text-brand">{avgScore}%</p>
          <p className="text-xs text-muted">average score</p>
        </div>
        <div className="rounded-2xl border border-rule bg-sheet px-5 py-4 text-center shadow-sm">
          <p className="text-2xl font-extrabold tabular-nums text-ink">{grouped.size}</p>
          <p className="text-xs text-muted">study days</p>
        </div>
      </div>

      {/* Grouped list */}
      <div className="mt-8 space-y-6">
        {[...grouped.entries()].map(([date, dayAttempts]) => (
          <div key={date}>
            <h2 className="mb-3 text-sm font-bold text-muted">{formatDate(dayAttempts[0].created_at)}</h2>
            <div className="overflow-hidden rounded-2xl border border-rule bg-sheet">
              {dayAttempts.map((attempt, i) => (
                <div
                  key={attempt.id}
                  className={`flex items-center gap-4 px-5 py-4 ${i < dayAttempts.length - 1 ? "border-b border-rule" : ""}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-ink truncate">{attempt.topic}</p>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-muted">
                      <span>{formatTime(attempt.created_at)}</span>
                      {attempt.assignment_id && (
                        <>
                          <span>·</span>
                          <span className="rounded-full bg-ok-wash px-2 py-0.5 text-ok">Assignment</span>
                        </>
                      )}
                      {attempt.confidence && (
                        <>
                          <span>·</span>
                          <span>{attempt.confidence} confidence</span>
                        </>
                      )}
                    </div>
                  </div>
                  <ScoreBadge attempt={attempt} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
