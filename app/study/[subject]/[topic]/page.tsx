import { ArrowRight, ChevronDown, PencilLine } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Flashcards } from "@/components/Flashcards";
import { Md } from "@/components/Md";
import { Toc } from "@/components/Toc";
import { Breadcrumb, ButtonLink, cx } from "@/components/ui";
import { SUBJECTS, getTopic, readingMinutes, topicsBySection } from "@/lib/content";
import { slugify } from "@/lib/slug";
import type { Subject } from "@/lib/types";

type Props = { params: Promise<{ subject: string; topic: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => SUBJECTS.flatMap((s) => s.topics.map((t) => ({ subject: s.slug, topic: t.slug })));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const f = getTopic(p.subject, p.topic);
  return f ? { title: `${f.topic.title}: ${f.subject.name} ${f.subject.code} notes`, description: f.topic.blurb } : {};
}

function TopicMenu({ subject, current }: { subject: Subject; current: string }) {
  return (
    <>
      {topicsBySection(subject).map(([name, topics]) => (
        <div key={name} className="mt-5 first:mt-0">
          <p className="text-sm font-semibold">{name}</p>
          <ul className="mt-2 border-l border-line text-sm">
            {topics.map((t) => <li key={t.slug}><Link href={`/study/${subject.slug}/${t.slug}`} aria-current={t.slug === current ? "page" : undefined} className={cx("-ml-px block border-l-2 py-1.5 pl-3 leading-5 hover:text-link", t.slug === current ? "border-link font-semibold text-link" : "border-transparent text-muted")}>{t.title}</Link></li>)}
          </ul>
        </div>
      ))}
    </>
  );
}

export default async function TopicPage({ params }: Props) {
  const p = await params;
  const found = getTopic(p.subject, p.topic);
  if (!found) notFound();
  const { subject, topic } = found;
  const base = `/study/${subject.slug}`;
  const practice = `${base}/${topic.slug}/practice`;
  const toc = [...[...topic.notes.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), text: m[1] })), { id: "summary", text: "In short" }, { id: "recall", text: "Quick recall" }];
  const next = subject.topics[subject.topics.indexOf(topic) + 1];

  return (
    <>
      <div className="wrap page-top grid gap-10 pb-32 lg:grid-cols-[14rem_minmax(0,1fr)] xl:grid-cols-[14rem_minmax(0,1fr)_13rem]">
        <aside className="hidden lg:block"><nav aria-label={`${subject.name} topics`} className="sticky top-24"><p className="mb-4 font-bold">{subject.name} {subject.code}</p><TopicMenu subject={subject} current={topic.slug} /></nav></aside>

        <article className="min-w-0">
          <Breadcrumb items={[{ label: "Notes and practice", href: "/study" }, { label: `${subject.name} ${subject.code}`, href: base }, { label: topic.title }]} />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <h1 className="h-page">{topic.title}</h1>
            <ButtonLink href={practice}><PencilLine className="size-4" aria-hidden />Practice</ButtonLink>
          </div>
          <p className="mt-2 text-sm text-muted">{subject.paper} · {readingMinutes(topic)} min read · {topic.questions.length} questions</p>

          <div className="mt-6 space-y-3 xl:hidden">
            <details className="card group px-5 lg:hidden"><summary className="flex min-h-12 items-center justify-between font-semibold">All topics<ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden /></summary><nav aria-label="All topics" className="pb-5"><TopicMenu subject={subject} current={topic.slug} /></nav></details>
            <details className="card group px-5"><summary className="flex min-h-12 items-center justify-between font-semibold">On this page<ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden /></summary><div className="pb-4"><Toc items={toc} /></div></details>
          </div>

          <div className="prose-pt mt-9"><Md>{topic.notes}</Md></div>

          <section className="mt-14 rounded-[20px] border border-line bg-brand-faint p-6">
            <h2 id="summary" className="text-xl font-bold">In short</h2>
            <div className="prose-sm-pt mt-3"><ul>{topic.summary.map((s) => <li key={s}><Md asInline>{s}</Md></li>)}</ul></div>
          </section>
          <section className="mt-12">
            <h2 id="recall" className="mb-5 text-xl font-bold">Quick recall</h2>
            <Flashcards cards={topic.cards} />
          </section>
          {next && <Link href={`${base}/${next.slug}`} className="card mt-12 flex items-center justify-between gap-4 p-5 hover:border-link"><span><span className="block text-sm text-muted">Next topic</span><span className="text-lg font-semibold">{next.title}</span></span><ArrowRight className="size-5 text-link" aria-hidden /></Link>}
        </article>

        <aside className="hidden xl:block"><nav aria-label="On this page" className="sticky top-24"><p className="mb-2 text-xs font-bold tracking-wider text-muted uppercase">On this page</p><Toc items={toc} /></nav></aside>
      </div>
      <div className="on-navy sticky bottom-16 z-20 bg-brand text-white lg:bottom-0">
        <div className="wrap flex min-h-16 items-center justify-between gap-4 py-2 sm:justify-center sm:gap-10"><p className="text-sm font-semibold">Ready to try it?<span className="hidden sm:inline"> {topic.questions.length} questions on {topic.title.toLowerCase()}.</span></p><ButtonLink href={practice} variant="white" className="shrink-0">Practise this topic</ButtonLink></div>
      </div>
    </>
  );
}
