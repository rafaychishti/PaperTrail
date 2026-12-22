import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PaperTile } from "@/components/ui";
import { COUNTS, SUBJECTS } from "@/lib/content";

export const metadata: Metadata = { title: "Notes and practice", description: `Free AS & A Level notes and practice questions across ${COUNTS.topics} topics.` };

export default function Study() {
  return (
    <div className="wrap page-top pb-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="h-band">Notes and practice</h1>
        <p className="mt-5 text-lg leading-8 text-muted">Short notes that get to the method, followed by questions that test it. {COUNTS.topics} topics and {COUNTS.questions} questions so far.</p>
      </div>
      <ul className="mt-14 grid gap-5 md:grid-cols-3">
        {SUBJECTS.map((s) => (
          <li key={s.slug}>
            <Link href={`/study/${s.slug}`} className="card group flex h-full flex-col p-7 transition-shadow hover:border-link hover:shadow-lift">
              <PaperTile name={s.icon} className="size-24" />
              <h2 className="mt-5 text-2xl font-bold">{s.name} {s.code}</h2>
              <p className="mt-1 text-sm text-muted">{s.paper} · {s.topics.length} topics · {s.topics.reduce((n, t) => n + t.questions.length, 0)} questions</p>
              <p className="mt-3 mb-6 leading-7 text-muted">{s.blurb}</p>
              <span className="mt-auto inline-flex items-center gap-2 font-semibold text-link">See the topics <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
