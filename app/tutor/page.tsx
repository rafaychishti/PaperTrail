import type { Metadata } from "next";
import { TutorChat } from "@/components/TutorChat";
import { SUBJECTS } from "@/lib/content";

export const metadata: Metadata = { title: "AI tutor", description: "Ask about a topic, or bring a marked answer and find out where the marks went." };

export default function Tutor() {
  return <TutorChat titles={Object.fromEntries(SUBJECTS.flatMap((s) => s.topics.map((t) => [`${s.slug}/${t.slug}`, `${s.name}: ${t.title}`])))} />;
}
