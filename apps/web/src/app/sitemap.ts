import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";
import { collectionHref } from "@/lib/url";
import { getAllSareeCodes, getCategories, getStyles } from "@/server/services/catalogue.service";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, styles, codes] = await Promise.all([getCategories(), getStyles(), getAllSareeCodes()]);
  const url = (path: string) => `${siteUrl}${path}`;
  return [
    { url: url("/"), changeFrequency: "daily", priority: 1 },
    { url: url("/reels"), changeFrequency: "daily", priority: 0.8 },
    ...categories.map((c) => ({ url: url(collectionHref(c.slug)), changeFrequency: "daily" as const, priority: 0.8 })),
    ...styles.map((s) => ({ url: url(collectionHref(s.categorySlug, { style: s.slug })), changeFrequency: "daily" as const, priority: 0.7 })),
    ...codes.map((code) => ({ url: url(`/sarees/${code}`), changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
