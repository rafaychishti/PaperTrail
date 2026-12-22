import { notFound } from "next/navigation";
import Link from "next/link";
import { getSubject } from "@/lib/study-content";

export function generateStaticParams() {
  return [{ subjectSlug: "mathematics-9709" }];
}

export default async function SubjectPage({ params }: { params: Promise<{ subjectSlug: string }> }) {
  const { subjectSlug } = await params;
  const subject = getSubject(subjectSlug);
  if (!subject) notFound();

  return (
    <div className="max-w-3xl">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted">
        <Link href="/study" className="hover:text-brand">Study Library</Link>
        <span>›</span>
        <span className="text-ink font-medium">{subject.name} {subject.code}</span>
      </nav>

      {/* Header */}
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">
        {subject.examBoard}
      </p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">
        {subject.name} {subject.code}
      </h1>
      <p className="mt-2 text-muted">{subject.description}</p>

      <div className="mt-3 flex gap-3 text-sm text-muted">
        <span>{subject.chapters.length} chapters</span>
        <span>·</span>
        <span>Notes, summaries &amp; flashcards</span>
      </div>

      {/* Chapter list */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-rule bg-sheet">
        {subject.chapters.map((chapter, i) => (
          <div
            key={chapter.slug}
            className={i < subject.chapters.length - 1 ? "border-b border-rule" : ""}
          >
            <div className="flex items-center gap-4 px-5 py-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-wash text-sm font-bold text-brand">
                {chapter.number}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-ink">{chapter.name}</p>
                <p className="mt-0.5 truncate text-sm text-muted">{chapter.description}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={`/study/${subjectSlug}/${chapter.slug}?tab=notes`}
                  className="rounded-full border border-rule bg-sheet px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  Notes
                </Link>
                <Link
                  href={`/study/${subjectSlug}/${chapter.slug}?tab=practice`}
                  className="rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  Practice
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
