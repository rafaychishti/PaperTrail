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
  const totalChapters = STUDY_SUBJECTS.reduce((n, s) => n + s.chapters.length, 0);

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-2 text-sm text-muted">
        <span className="font-medium text-ink">Revision Notes &amp; Practice</span>
      </nav>

      {/* Header */}
      <h1 className="text-[1.875rem] font-bold tracking-tight text-ink">
        Cambridge AS &amp; A Level
      </h1>
      <p className="mt-1 text-muted">{STUDY_SUBJECTS.length} subject{STUDY_SUBJECTS.length !== 1 ? "s" : ""} available</p>
      <p className="mt-3 max-w-2xl text-[15px] text-muted">
        Browse free Cambridge A Level revision notes by subject. Every subject links into chapter-level notes you can
        use alongside PaperTrail&apos;s AI practice questions.
      </p>

      {/* Subject grid — 4 columns like Thinka board page */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STUDY_SUBJECTS.map((subject) => (
          <Link
            key={subject.code}
            href={`/study/${subject.slug}`}
            className="group flex flex-col items-center rounded-[20px] border border-rule bg-sheet p-6 text-center transition-all hover:border-brand hover:shadow-[0_4px_24px_rgba(100,85,245,.12)]"
          >
            <SubjectIcon code={subject.code} />
            <h2 className="mt-4 text-[15px] font-bold text-ink transition-colors group-hover:text-brand">
              {subject.name} {subject.code}
            </h2>
            <p className="mt-1 text-xs text-muted">{subject.chapters.length} chapters available</p>
          </Link>
        ))}

        {/* Coming-soon placeholder tiles */}
        {["Physics 9702", "Chemistry 9701", "Biology 9700"].map((name) => (
          <div
            key={name}
            className="flex flex-col items-center rounded-[20px] border border-dashed border-rule bg-sheet/50 p-6 text-center opacity-50"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-wash">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7 text-muted">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            <p className="mt-4 text-[15px] font-bold text-muted">{name}</p>
            <p className="mt-1 text-xs text-muted">Coming soon</p>
          </div>
        ))}
      </div>
    </div>
  );
}
