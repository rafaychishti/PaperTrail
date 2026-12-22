import Link from "next/link";
import { STUDY_SUBJECTS } from "@/lib/study-content";

function SubjectIcon({ code }: { code: string }) {
  if (code === "9709") {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="h-14 w-14">
        <rect width="48" height="48" rx="12" fill="#dcd8f3" />
        <text x="24" y="31" textAnchor="middle" fontSize="22" fill="#6455f5" fontFamily="Georgia,serif" fontWeight="bold">∑</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-14 w-14">
      <rect width="48" height="48" rx="12" fill="#dcd8f3" />
      <text x="24" y="30" textAnchor="middle" fontSize="20" fill="#6455f5" fontFamily="sans-serif" fontWeight="bold">?</text>
    </svg>
  );
}

export default function StudyPage() {
  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">Study Library</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">Revision Notes &amp; Practice</h1>
        <p className="mt-2 text-muted">
          Free study notes, chapter summaries, and flashcards. All aligned to official syllabuses.
        </p>
      </div>

      {/* Quick-pick curriculum badge */}
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-wash px-4 py-2 text-sm font-medium text-brand">
        <svg fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
        </svg>
        Cambridge AS &amp; A Level
      </div>

      {/* Subject cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STUDY_SUBJECTS.map((subject) => (
          <Link
            key={subject.code}
            href={`/study/${subject.slug}`}
            className="group flex flex-col gap-4 rounded-2xl border border-rule bg-sheet p-6 transition-all hover:border-brand hover:shadow-lg"
          >
            <SubjectIcon code={subject.code} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                {subject.examBoard.replace("Cambridge International AS & A Level", "Cambridge A Level")}
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-ink transition-colors group-hover:text-brand">
                {subject.name} {subject.code}
              </h2>
              <p className="mt-1 text-sm text-muted">{subject.chapters.length} chapters available</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-brand-wash px-3 py-0.5 text-xs font-medium text-brand">Notes</span>
              <span className="rounded-full bg-ok-wash px-3 py-0.5 text-xs font-medium text-ok">Summaries</span>
              <span className="rounded-full bg-warning-wash px-3 py-0.5 text-xs font-medium text-warning">Flashcards</span>
            </div>
          </Link>
        ))}
      </div>

      {/* More subjects coming */}
      <div className="mt-8 rounded-2xl border border-dashed border-rule bg-sheet/50 p-8 text-center">
        <p className="font-bold text-ink">More subjects coming soon</p>
        <p className="mt-1 text-sm text-muted">
          Physics, Chemistry, Biology and Economics for Cambridge A Level are in development.
        </p>
      </div>
    </div>
  );
}
