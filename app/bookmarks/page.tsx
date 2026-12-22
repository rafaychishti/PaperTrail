import { redirect } from "next/navigation";
import Link from "next/link";
import { createAuthClient } from "@/lib/supabase-auth";
import { createClient } from "@supabase/supabase-js";
import { getQuestion } from "@/lib/questions";

type Bookmark = {
  id: string;
  item_type: "question" | "note" | "flashcard";
  item_id: string;
  item_label: string | null;
  created_at: string;
};

function typeIcon(type: Bookmark["item_type"]) {
  if (type === "question") return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z" />
    </svg>
  );
  if (type === "note") return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
    </svg>
  );
  return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9 3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5 5.25 5.25" />
    </svg>
  );
}

function typeLabel(type: Bookmark["item_type"]) {
  if (type === "question") return "Question";
  if (type === "note") return "Study note";
  return "Flashcard";
}

function typeColor(type: Bookmark["item_type"]) {
  if (type === "question") return { bg: "bg-brand-wash", text: "text-brand" };
  if (type === "note") return { bg: "bg-step-blue/15", text: "text-step-blue" };
  return { bg: "bg-ok-wash", text: "text-ok" };
}

function getBookmarkHref(bm: Bookmark): string {
  if (bm.item_type === "question") return `/practice/${bm.item_id}`;
  if (bm.item_type === "note") {
    const [subjectSlug, chapterSlug] = bm.item_id.split("/");
    return `/study/${subjectSlug}/${chapterSlug}`;
  }
  const [subjectSlug, chapterSlug] = bm.item_id.split("/");
  return `/study/${subjectSlug}/${chapterSlug}?tab=flashcards`;
}

function getBookmarkTitle(bm: Bookmark): string {
  if (bm.item_label) return bm.item_label;
  if (bm.item_type === "question") {
    const q = getQuestion(bm.item_id);
    return q ? `${q.topic} [${q.totalMarks}m]` : bm.item_id;
  }
  return bm.item_id.split("/").pop() ?? bm.item_id;
}

export default async function BookmarksPage() {
  const supabase = await createAuthClient();
  if (!supabase) redirect("/login?next=/bookmarks");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/bookmarks");

  const serviceClient = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
  const { data } = await serviceClient
    .from("bookmarks")
    .select("id, item_type, item_id, item_label, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(200);

  const bookmarks = (data ?? []) as Bookmark[];

  const byType = {
    question: bookmarks.filter((b) => b.item_type === "question"),
    note: bookmarks.filter((b) => b.item_type === "note"),
    flashcard: bookmarks.filter((b) => b.item_type === "flashcard"),
  };

  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">Saved</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">Bookmarks</h1>
      <p className="mt-1 text-sm text-muted">Your saved questions, notes, and flashcard sets.</p>

      {bookmarks.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-rule bg-sheet p-10 text-center">
          <p className="text-3xl">🔖</p>
          <p className="mt-3 font-bold text-ink">No bookmarks yet</p>
          <p className="mt-1 text-sm text-muted">
            Bookmark questions from the practice session, or chapters from Study Notes.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/practice/setup" className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark">
              Practice questions
            </Link>
            <Link href="/study" className="rounded-full border border-rule px-5 py-2.5 text-sm font-bold text-ink hover:border-brand hover:text-brand">
              Study notes
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-6">
          {(["question", "note", "flashcard"] as const).map((type) => {
            const items = byType[type];
            if (!items.length) return null;
            const { bg, text } = typeColor(type);
            return (
              <section key={type}>
                <div className="mb-3 flex items-center gap-2">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${bg} ${text}`}>
                    {typeIcon(type)}
                  </span>
                  <h2 className="font-bold text-ink">{typeLabel(type)}s</h2>
                  <span className="ml-auto text-xs text-muted">{items.length}</span>
                </div>
                <div className="rounded-2xl border border-rule bg-sheet shadow-sm overflow-hidden divide-y divide-rule">
                  {items.map((bm) => (
                    <Link
                      key={bm.id}
                      href={getBookmarkHref(bm)}
                      className="flex items-center gap-4 px-5 py-4 hover:bg-brand-wash/30 transition-colors"
                    >
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${bg} ${text}`}>
                        {typeIcon(type)}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-ink truncate">{getBookmarkTitle(bm)}</p>
                        <p className="text-xs text-muted">
                          Saved {new Date(bm.created_at).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
                        </p>
                      </div>
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="h-4 w-4 shrink-0 text-muted">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                      </svg>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
