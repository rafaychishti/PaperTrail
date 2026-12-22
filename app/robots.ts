import type { MetadataRoute } from "next";
import { configuredSiteUrl } from "@/lib/env";

export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  const base = configuredSiteUrl();
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/auth/", "/account"] }, ...(base ? { sitemap: `${base}/sitemap.xml` } : {}) };
}
