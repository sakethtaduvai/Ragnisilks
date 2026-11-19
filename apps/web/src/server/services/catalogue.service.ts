import "server-only";
import { cache } from "react";
import {
  CATEGORIES,
  KANCHIPURAM,
  KANCHI_STYLES,
  PAGE_SIZE,
  SAMPLE_SAREES,
  type Category,
  type Paginated,
  type Saree,
  type SareeFilters,
  type Style,
} from "@ragni/shared";
import { features } from "@/lib/env";
import { sanityFetch } from "@/lib/sanity/client";
import {
  categoriesQuery,
  newArrivalsQuery,
  relatedQuery,
  sareeByCodeQuery,
  sareesPageQuery,
  stylesQuery,
} from "@/lib/sanity/queries";

/**
 * Catalogue service. Reads Sanity when configured, otherwise the sample data in
 * @ragni/shared — pages call these functions and never care which.
 * Sanity results are cached and tagged, so traffic hits the cache, not the CMS.
 */

export const getCategories = cache(async (): Promise<Category[]> => {
  if (!features.sanity) return CATEGORIES.filter(c => c.slug === KANCHIPURAM);
  return (await sanityFetch<Category[]>(categoriesQuery, {}, ["category", "style"])).filter(c => c.slug === KANCHIPURAM);
});

export const getStyles = cache(async (categorySlug?: string): Promise<Style[]> => {
  const all = features.sanity ? await sanityFetch<Style[]>(stylesQuery, {}, ["style"]) : KANCHI_STYLES;
  if (categorySlug && categorySlug !== KANCHIPURAM) return [];
  return KANCHI_STYLES.flatMap(category => {
    const style = all.find(s => s.categorySlug === KANCHIPURAM && s.slug === category.slug);
    return style ? [{ ...style, name: category.name }] : [];
  });
});

/** One page of sarees (PAGE_SIZE = 10, i.e. 5 x 2 on desktop). */
export async function getSarees(filters: SareeFilters): Promise<Paginated<Saree>> {
  const page = Math.max(1, filters.page);
  const from = (page - 1) * PAGE_SIZE;
  let items: Saree[];
  let total: number;

  if (features.sanity) {
    const res = await sanityFetch<{ items: Saree[]; total: number }>(
      sareesPageQuery,
      {
        category: filters.category,
        style: filters.style ?? null,
        fabric: filters.fabric ?? null,
        zari: filters.zari ?? null,
        from,
        to: from + PAGE_SIZE,
      },
      ["saree"],
    );
    items = res.items;
    total = res.total;
  } else {
    const matches = SAMPLE_SAREES.filter(
      (s) =>
        s.stock !== "sold" &&
        s.categorySlug === filters.category &&
        (!filters.style || s.styleSlug === filters.style) &&
        (!filters.fabric || s.fabric === filters.fabric) &&
        (!filters.zari || s.zari === filters.zari),
    ).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
    total = matches.length;
    items = matches.slice(from, from + PAGE_SIZE);
  }
  return { items, page, pageSize: PAGE_SIZE, total, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export const getSaree = cache(async (code: string): Promise<Saree | null> => {
  if (features.sanity) return sanityFetch<Saree | null>(sareeByCodeQuery, { code }, ["saree"]);
  return SAMPLE_SAREES.find((s) => s.code.toLowerCase() === code.toLowerCase()) ?? null;
});

export async function getNewArrivals(): Promise<Saree[]> {
  if (features.sanity) return sanityFetch<Saree[]>(newArrivalsQuery, {}, ["saree"]);
  // Sample data: one saree per style/category so the grid shows variety.
  const seen = new Set<string>();
  return SAMPLE_SAREES.filter((s) => {
    const key = s.styleSlug ?? s.categorySlug;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 10);
}

export async function getRelated(saree: Saree): Promise<Saree[]> {
  if (features.sanity) {
    return sanityFetch<Saree[]>(relatedQuery, { code: saree.code, category: saree.categorySlug }, ["saree"]);
  }
  return SAMPLE_SAREES.filter(
    (s) => s.code !== saree.code && s.categorySlug === saree.categorySlug && s.styleSlug === saree.styleSlug,
  ).slice(0, 4);
}

/** All saree codes — used by the sitemap. */
export async function getAllSareeCodes(): Promise<string[]> {
  if (features.sanity) return sanityFetch<string[]>(`*[_type == "saree" && stock != "sold"].code`, {}, ["saree"]);
  return SAMPLE_SAREES.map((s) => s.code);
}
