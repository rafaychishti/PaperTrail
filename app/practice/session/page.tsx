import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PracticeSession } from "@/components/PracticeSession";
import { getSubject } from "@/lib/content";
import { pickBalanced } from "@/lib/pick";

export const metadata: Metadata = { title: "Practice set", robots: { index: false } };

export default async function Session({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const p = await searchParams;
  const get = (k: string) => (typeof p[k] === "string" ? p[k] : "");
  const num = (k: string, min: number, max: number, or: number) => { const n = parseInt(get(k), 10); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : or; };
  const subject = getSubject(get("s"));
  const wanted = new Set(get("t").split(","));
  const kind = get("k");
  const groups = (subject?.topics ?? []).filter((t) => wanted.has(t.slug)).map((t) => t.questions.filter((q) => (kind !== "mcq" && kind !== "written") || q.kind === kind).map((question) => ({ question, topic: t.slug, topicTitle: t.title })));
  const items = pickBalanced(groups, num("n", 1, 40, 10), num("seed", 0, 1e9, 1));
  if (!subject || !items.length) redirect("/practice");
  return <PracticeSession key={JSON.stringify(p)} subject={subject.slug} subjectName={`${subject.name} ${subject.code}`} items={items} minutes={num("m", 0, 180, 0)} />;
}
