import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/data";
import { GOLF_INFO_CATEGORIES } from "@/lib/golf-info";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllSlugs();
  const lastModified = new Date();

  const staticPages = [
    ["/", 1.0],
    ["/break100", 0.95],
    ["/lessons", 0.95],
    ["/pros", 0.9],
    ["/request", 0.85],
    ["/quiz", 0.75],
    ["/info", 0.75],
    ["/terms", 0.25],
    ["/privacy", 0.25],
    ["/policy/reviews", 0.25],
  ] as const;

  const staticEntries = staticPages.map(([path, priority]) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: "weekly" as const,
    priority,
  }));

  const infoPages = GOLF_INFO_CATEGORIES.map((category) => ({
    url: absoluteUrl(`/info/${category.slug}`),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const proPages = slugs.map((slug) => ({
    url: absoluteUrl(`/pros/${slug}`),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: slug === "lee-hyun" ? 0.95 : 0.8,
  }));

  return [...staticEntries, ...proPages, ...infoPages];
}
