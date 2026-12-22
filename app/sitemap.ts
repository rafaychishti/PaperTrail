import type { MetadataRoute } from "next";
import { SUBJECTS } from "@/lib/content";
import { configuredSiteUrl } from "@/lib/env";

export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = configuredSiteUrl() || "http://localhost:3000";
  const paths = ["", "/study", "/practice", "/mark", "/tutor", "/exam-technique", "/about", "/privacy", "/terms", ...SUBJECTS.flatMap((s) => [`/study/${s.slug}`, ...s.topics.flatMap((t) => [`/study/${s.slug}/${t.slug}`, `/study/${s.slug}/${t.slug}/practice`])])];
  return paths.map((p) => ({ url: base + p }));
}
