import { QUESTIONS } from "@/lib/questions";
import SetupForm from "./setup-form";

export default function PracticeSetupPage() {
  const topics = Array.from(new Set(QUESTIONS.map((q) => q.topic))).sort();
  const questionsByTopic: Record<string, { id: string; topic: string; totalMarks: number }[]> = {};
  for (const q of QUESTIONS) {
    if (!questionsByTopic[q.topic]) questionsByTopic[q.topic] = [];
    questionsByTopic[q.topic].push({ id: q.id, topic: q.topic, totalMarks: q.totalMarks });
  }

  return (
    <section className="mx-auto max-w-2xl py-12">
      <h1 className="text-3xl font-bold">Start a practice session</h1>
      <p className="mt-2 text-muted">Choose the topics you want to practise. We&apos;ll queue the questions in order.</p>

      <SetupForm topics={topics} questionsByTopic={questionsByTopic} />
    </section>
  );
}
