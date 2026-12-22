import { notFound } from "next/navigation";
import Link from "next/link";
import { getSubject, getChapter } from "@/lib/study-content";
import FlashcardSession from "./flashcard-client";
import BookmarkButton from "@/components/BookmarkButton";
import { isBookmarked } from "@/app/bookmarks/actions";

type Props = { params: Promise<{ subjectSlug: string; chapterSlug: string }>; searchParams: Promise<{ tab?: string }> };

export async function generateStaticParams() {
  const { STUDY_SUBJECTS } = await import("@/lib/study-content");
  return STUDY_SUBJECTS.flatMap((s) =>
    s.chapters.map((c) => ({ subjectSlug: s.slug, chapterSlug: c.slug }))
  );
}

function MarkdownNote({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;
  let inTable = false;
  let tableRows: string[][] = [];

  const flushTable = () => {
    if (tableRows.length < 2) { tableRows = []; inTable = false; return; }
    const headers = tableRows[0];
    const body = tableRows.slice(2);
    elements.push(
      <div key={key++} className="my-4 overflow-x-auto rounded-xl border border-rule">
        <table className="w-full text-sm">
          <thead className="bg-wash">
            <tr>{headers.map((h, i) => <th key={i} className="px-4 py-2 text-left font-semibold">{renderInline(h)}</th>)}</tr>
          </thead>
          <tbody>
            {body.map((row, ri) => (
              <tr key={ri} className="border-t border-rule">
                {row.map((cell, ci) => <td key={ci} className="px-4 py-2">{renderInline(cell)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableRows = [];
    inTable = false;
  };

  const renderInline = (text: string) => {
    // Bold
    text = text.replace(/\*\*(.+?)\*\*/g, (_, m) => `<strong>${m}</strong>`);
    // Code
    text = text.replace(/`(.+?)`/g, (_, m) => `<code class="rounded bg-wash px-1 font-mono text-xs">${m}</code>`);
    // Math (we'll just render as-is since we don't have KaTeX)
    return <span dangerouslySetInnerHTML={{ __html: text }} />;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Table detection
    if (line.trim().startsWith("|")) {
      if (!inTable) inTable = true;
      tableRows.push(line.split("|").slice(1, -1).map((c) => c.trim()));
      continue;
    } else if (inTable) {
      flushTable();
    }

    if (line.startsWith("### ")) {
      elements.push(<h3 key={key++} className="mb-2 mt-6 text-lg font-bold text-ink">{line.slice(4)}</h3>);
    } else if (line.startsWith("## ")) {
      elements.push(<h2 key={key++} className="mb-3 mt-8 text-2xl font-extrabold text-ink">{line.slice(3)}</h2>);
    } else if (line.startsWith("**") && line.endsWith("**")) {
      elements.push(<p key={key++} className="mt-3 font-bold text-ink">{renderInline(line.slice(2, -2))}</p>);
    } else if (line.startsWith("- ")) {
      elements.push(<li key={key++} className="ml-4 mt-1 list-disc text-[15px] text-ink">{renderInline(line.slice(2))}</li>);
    } else if (line.startsWith("$$") && line.endsWith("$$") && line.length > 4) {
      elements.push(
        <div key={key++} className="my-3 overflow-x-auto rounded-lg bg-brand-wash/50 px-4 py-3 text-center font-mono text-sm text-ink">
          {line.slice(2, -2)}
        </div>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={key++} className="mt-2" />);
    } else if (line.trim()) {
      elements.push(<p key={key++} className="mt-2 text-[15px] leading-relaxed text-ink">{renderInline(line)}</p>);
    }
  }
  if (inTable) flushTable();
  return <div className="prose-custom">{elements}</div>;
}

export default async function ChapterPage({ params, searchParams }: Props) {
  const { subjectSlug, chapterSlug } = await params;
  const { tab = "notes" } = await searchParams;

  const subject = getSubject(subjectSlug);
  const chapter = getChapter(subjectSlug, chapterSlug);
  if (!subject || !chapter) notFound();

  const noteBookmarked = await isBookmarked("note", `${subjectSlug}/${chapterSlug}`);

  const tabs = [
    { id: "notes", label: "Notes" },
    { id: "summary", label: "Summary" },
    { id: "flashcards", label: `Flashcards (${chapter.flashcards.length})` },
  ];

  // Extract h2/h3 headings from notes markdown for the right-column TOC
  const tocHeadings = chapter.notes
    .split("\n")
    .filter((l) => l.startsWith("## ") || l.startsWith("### "))
    .slice(0, 8)
    .map((l) => ({ level: l.startsWith("### ") ? 3 : 2, text: l.replace(/^#{2,3} /, "") }));

  return (
    <>
      {/* Three-column layout: left chapter nav | article | right TOC */}
      <div className="relative -mx-4 lg:-mx-8">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8">

          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-1 py-5 text-sm text-muted">
            <Link href="/study" className="hover:text-brand">Revision Notes &amp; Practice</Link>
            <span>›</span>
            <Link href={`/study/${subjectSlug}`} className="hover:text-brand">{subject.name} {subject.code}</Link>
            <span>›</span>
            <span className="font-medium text-ink">{chapter.name}</span>
          </nav>

          <div className="flex gap-8">
            {/* LEFT: Chapter nav — 14rem, sticky, hidden below 1024px */}
            <aside className="hidden w-56 shrink-0 lg:block">
              <div className="sticky top-20">
                <p className="mb-3 text-sm font-bold text-ink">{subject.name} {subject.code}</p>
                <nav className="space-y-0.5">
                  {subject.chapters.map((ch) => (
                    <Link
                      key={ch.slug}
                      href={`/study/${subjectSlug}/${ch.slug}?tab=${tab}`}
                      className={`block rounded-lg px-3 py-1.5 text-[13px] transition-colors ${
                        ch.slug === chapterSlug
                          ? "border-l-2 border-brand bg-brand-wash/60 pl-2.5 font-semibold text-brand"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {ch.name}
                    </Link>
                  ))}
                </nav>
              </div>
            </aside>

            {/* CENTER: Article */}
            <main className="min-w-0 flex-1">
              {/* Chapter header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                    {subject.name} {subject.code} · Cambridge A Level · {chapter.readingTime} read
                  </p>
                  <h1 className="mt-1 text-[1.875rem] font-bold tracking-tight text-ink">{chapter.name}</h1>
                </div>
                <Link
                  href={`/practice/setup?topic=${encodeURIComponent(chapter.name)}`}
                  className="mt-1 hidden shrink-0 items-center gap-2 rounded-full bg-brand px-5 py-2 text-sm font-bold text-white shadow-[0_6px_20px_rgba(100,85,245,.35)] transition-colors hover:bg-brand-dark lg:flex"
                >
                  <svg fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z" />
                  </svg>
                  Practice
                </Link>
              </div>

              {/* Mobile practice + bookmark row */}
              <div className="mt-4 flex items-center gap-3 lg:hidden">
                <Link
                  href={`/practice/setup?topic=${encodeURIComponent(chapter.name)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
                >
                  Practice this chapter
                </Link>
                <BookmarkButton
                  itemType="note"
                  itemId={`${subjectSlug}/${chapterSlug}`}
                  itemLabel={chapter.name}
                  initialBookmarked={noteBookmarked}
                />
              </div>

              {/* Tabs */}
              <div className="mt-6 border-b border-rule">
                <div className="flex gap-1">
                  {tabs.map((t) => (
                    <Link
                      key={t.id}
                      href={`/study/${subjectSlug}/${chapterSlug}?tab=${t.id}`}
                      className={`px-5 py-3 text-sm font-semibold transition-colors ${
                        tab === t.id
                          ? "border-b-2 border-brand text-brand"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {t.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Tab content */}
              <div className="mt-6 pb-32">
                {tab === "notes" && (
                  <div className="rounded-2xl border border-rule bg-sheet p-6 lg:p-8">
                    <MarkdownNote content={chapter.notes} />
                  </div>
                )}

                {tab === "summary" && (
                  <div className="rounded-2xl border border-rule bg-sheet p-6 lg:p-8">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-ok-wash px-3 py-1 text-xs font-semibold text-ok">
                      Condensed revision
                    </div>
                    <MarkdownNote content={chapter.summary} />
                  </div>
                )}

                {tab === "flashcards" && (
                  <FlashcardSession flashcards={chapter.flashcards} chapterName={chapter.name} />
                )}

                {/* Chapter navigation */}
                <div className="mt-8 flex items-center justify-between">
                  {chapter.number > 1 ? (
                    <Link
                      href={`/study/${subjectSlug}/${subject.chapters[chapter.number - 2].slug}?tab=${tab}`}
                      className="flex items-center gap-2 rounded-full border border-rule px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
                    >
                      ← {subject.chapters[chapter.number - 2].name}
                    </Link>
                  ) : <div />}
                  {chapter.number < subject.chapters.length ? (
                    <Link
                      href={`/study/${subjectSlug}/${subject.chapters[chapter.number].slug}?tab=${tab}`}
                      className="flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                    >
                      {subject.chapters[chapter.number].name} →
                    </Link>
                  ) : <div />}
                </div>
              </div>
            </main>

            {/* RIGHT: "On this page" TOC — 13rem, sticky, hidden below 1280px */}
            {tab === "notes" && tocHeadings.length > 0 && (
              <aside className="hidden w-52 shrink-0 xl:block">
                <div className="sticky top-20">
                  <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted">On this page</p>
                  <nav className="space-y-1">
                    {tocHeadings.map((h, i) => (
                      <p
                        key={i}
                        className={`text-[13px] leading-snug text-muted hover:text-brand ${h.level === 3 ? "pl-3" : ""}`}
                      >
                        {i + 1}. {h.text}
                      </p>
                    ))}
                  </nav>
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>

      {/* Sticky bottom CTA — Thinka-style violet bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 hidden items-center justify-between border-t border-rule bg-brand px-6 py-3 lg:flex">
        <p className="text-sm font-medium text-white">
          Done reading? Test yourself with AI practice questions
        </p>
        <Link
          href={`/practice/setup?topic=${encodeURIComponent(chapter.name)}`}
          className="rounded-full border border-white/40 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10"
        >
          Practise This Chapter Now
        </Link>
      </div>
    </>
  );
}
