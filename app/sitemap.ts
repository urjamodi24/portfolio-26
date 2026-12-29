import type { MetadataRoute } from "next";
import { profile } from "@/lib/content/profile";
import { projects } from "@/lib/content/projects";
import { posts } from "@/lib/content/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl;
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/lab`, changeFrequency: "yearly", priority: 0.4 },
    ...projects.map((p) => ({ url: `${base}/work/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${base}/writing/${p.slug}`, lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
