import { FileText } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Generator } from "@/components/Generator";
import { QuestionCard } from "@/components/QuestionCard";
import { Breadcrumb, ButtonLink, Chip } from "@/components/ui";
import { SUBJECTS, getTopic, totalMarks } from "@/lib/content";

type Props = { params: Promise<{ subject: string; topic: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => SUBJECTS.flatMap((s) => s.topics.map((t) => ({ subject: s.slug, topic: t.slug })));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const f = getTopic(p.subject, p.topic);
  return f ? { title: `${f.topic.title} practice questions`, description: `${f.topic.questions.length} ${f.subject.name} ${f.subject.code} questions on ${f.topic.title.toLowerCase()}, with mark schemes and worked solutions.` } : {};
}

export default async function TopicPractice({ params }: Props) {
  const p = await params;
  const found = getTopic(p.subject, p.topic);
  if (!found) notFound();
  const { subject, topic } = found;
  const place = { subject: subject.slug, topic: topic.slug };
  const mcq = topic.questions.filter((q) => q.kind === "mcq").length;
  const base = `/study/${subject.slug}`;
  return (
    <div className="narrow page-top pb-24">
      <Breadcrumb items={[{ label: "Notes and practice", href: "/study" }, { label: `${subject.name} ${subject.code}`, href: base }, { label: topic.title, href: `${base}/${topic.slug}` }, { label: "Practice" }]} />
      <h1 className="h-band mt-7">{topic.title} practice</h1>
      <p className="mt-4 text-lg leading-7 text-muted">{mcq} multiple-choice questions checked as you go, then {topic.questions.length - mcq} written questions marked point by point.</p>
      <div className="mt-5 flex flex-wrap items-center gap-2"><Chip>{topic.questions.length} questions</Chip><Chip>{totalMarks(topic)} marks</Chip><ButtonLink href={`${base}/${topic.slug}`} variant="outline" className="sm:ml-auto"><FileText className="size-4" aria-hidden />Read the notes</ButtonLink></div>
      <div className="mt-8 space-y-6">
        {topic.questions.map((q, i) => <QuestionCard key={q.id} q={q} label={`Question ${i + 1}`} place={place} />)}
        <Generator place={place} topicTitle={topic.title} />
      </div>
    </div>
  );
}
