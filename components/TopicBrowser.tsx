"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PaperTile, pill } from "./ui";

type Item = { slug: string; label: string; topics: { slug: string; title: string; questions: number }[] };

export function TopicBrowser({ subjects }: { subjects: Item[] }) {
  const [current, setCurrent] = useState(subjects[0].slug);
  return (
    <>
      <div role="group" aria-label="Choose a subject" className="no-bar -mx-4 mt-7 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {subjects.map((s) => <button key={s.slug} type="button" aria-pressed={s.slug === current} onClick={() => setCurrent(s.slug)} className={pill(s.slug === current)}>{s.label}<span className="text-sm opacity-75">{s.topics.length}</span></button>)}
      </div>
      {subjects.map((s) => (
        <div key={s.slug} hidden={s.slug !== current}>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {s.topics.map((t) => (
              <li key={t.slug}>
                <Link href={`/study/${s.slug}/${t.slug}`} className="card flex h-full flex-col items-center px-3 py-5 text-center transition-shadow hover:border-link hover:shadow-lift">
                  <PaperTile name={t.slug} />
                  <span className="mt-3 font-semibold">{t.title}</span>
                  <span className="mt-1 text-sm text-muted">{t.questions} questions</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={`/study/${s.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-link hover:underline">Everything in {s.label} <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      ))}
    </>
  );
}
