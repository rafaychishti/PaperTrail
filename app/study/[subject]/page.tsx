import { FileText, PencilLine } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb, ButtonLink } from "@/components/ui";
import { SUBJECTS, getSubject, topicsBySection } from "@/lib/content";

type Props = { params: Promise<{ subject: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => SUBJECTS.map((s) => ({ subject: s.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSubject((await params).subject);
  return s ? { title: `${s.name} ${s.code} notes and practice`, description: s.blurb } : {};
}

export default async function SubjectPage({ params }: Props) {
  const s = getSubject((await params).subject);
  if (!s) notFound();
  const sections = topicsBySection(s);
  return (
    <div className="narrow page-top pb-24">
      <Breadcrumb items={[{ label: "Notes and practice", href: "/study" }, { label: `${s.name} ${s.code}` }]} />
      <h1 className="h-page mt-6">{s.name} {s.code}</h1>
      <p className="mt-2 text-sm text-muted">{s.paper} · {s.topics.length} topics · {s.topics.reduce((n, t) => n + t.questions.length, 0)} questions</p>
      <p className="mt-4 max-w-2xl leading-7 text-muted">{s.blurb}</p>
      {sections.map(([name, topics]) => (
        <section key={name} className="mt-12">
          <h2 className="text-xl font-bold md:text-2xl">{name}</h2>
          <ul className="mt-5 space-y-3">
            {topics.map((t) => (
              <li key={t.slug} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div><h3 className="font-semibold">{t.title}</h3><p className="mt-0.5 text-sm leading-6 text-muted">{t.blurb}</p></div>
                <div className="grid shrink-0 grid-cols-2 gap-2">
                  <ButtonLink href={`/study/${s.slug}/${t.slug}`} variant="outline" aria-label={`Notes on ${t.title}`}><FileText className="size-4" aria-hidden />Notes</ButtonLink>
                  <ButtonLink href={`/study/${s.slug}/${t.slug}/practice`} aria-label={`Practise ${t.title}`}><PencilLine className="size-4" aria-hidden />Practice</ButtonLink>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
