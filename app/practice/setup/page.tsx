import { QUESTIONS } from "@/lib/questions";
import SetupForm from "./setup-form";

export default async function PracticeSetupPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const sp = await searchParams;
  const preselect = sp.topic ? decodeURIComponent(sp.topic).split(",") : [];

  const topics = Array.from(new Set(QUESTIONS.map((q) => q.topic))).sort();
  const questionsByTopic: Record<string, { id: string; topic: string; totalMarks: number }[]> = {};
  for (const q of QUESTIONS) {
    if (!questionsByTopic[q.topic]) questionsByTopic[q.topic] = [];
    questionsByTopic[q.topic].push({ id: q.id, topic: q.topic, totalMarks: q.totalMarks });
  }

  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">Practice</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">Start a practice session</h1>
      <p className="mt-2 text-muted">
        Choose the topics you want to practise. We&apos;ll queue the questions in order.
      </p>
      <SetupForm topics={topics} questionsByTopic={questionsByTopic} initialTopics={preselect} />
    </div>
  );
}
