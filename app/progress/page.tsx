import type { Metadata } from "next";
import { ProgressView } from "@/components/ProgressView";
import { SUBJECTS } from "@/lib/content";

export const metadata: Metadata = { title: "My progress", robots: { index: false } };

export default function Progress() {
  const topics = Object.fromEntries(SUBJECTS.flatMap((s) => s.topics.map((t) => [`${s.slug}/${t.slug}`, { title: t.title, subject: s.name }])));
  return <div className="wrap page-top pb-24"><h1 className="h-page">My progress</h1><ProgressView topics={topics} /></div>;
}
