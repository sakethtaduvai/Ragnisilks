import "server-only";
import { cache } from "react";
import { DEFAULT_CONTENT, DEFAULT_POLICIES, mergeContent, type PolicyPage, type SiteContent } from "@ragni/shared";
import { features } from "@/lib/env";
import { sanityFetch } from "@/lib/sanity/client";
import { contentQuery, policiesQuery } from "@/lib/sanity/queries";

/** All editable page text: the shop's "Page content" document overlaid on the defaults, field by field. */
export const getContent = cache(async (): Promise<SiteContent> => {
  if (!features.sanity) return DEFAULT_CONTENT;
  const remote = await sanityFetch<Record<string, unknown> | null>(contentQuery, {}, ["siteContent"]);
  const content = mergeContent(DEFAULT_CONTENT, remote);
  // Replace the former default promise now that customers can save a cart.
  if (content.how.intro === "No carts, no checkout forms. Just the saree you saw, and a conversation with our team.") {
    content.how.intro = DEFAULT_CONTENT.how.intro;
  }
  if (content.collection.intro === "Kanchipuram in every style, plus Gadwal, Uppada, Banarasi and soft silk pattu — pick one to see its sarees and reels.") content.collection.intro = DEFAULT_CONTENT.collection.intro;
  // Footage uploaded in the admin panel replaces the built-in clip.
  if (typeof remote?.heroVideoUrl === "string" && remote.heroVideoUrl.trim()) {
    content.hero.videoUrl = remote.heroVideoUrl;
    content.hero.posterUrl = typeof remote.heroPosterUrl === "string" ? remote.heroPosterUrl : "";
  }
  return content;
});

/** Policy pages: the shop's own pages, plus any default page they have not written yet. */
export const getPolicies = cache(async (): Promise<PolicyPage[]> => {
  if (!features.sanity) return DEFAULT_POLICIES;
  const remote = await sanityFetch<PolicyPage[]>(policiesQuery, {}, ["policy"]);
  const own = remote.filter((p) => p.slug && p.title && p.body.length > 0);
  const slugs = new Set(own.map((p) => p.slug));
  return [...own, ...DEFAULT_POLICIES.filter((p) => !slugs.has(p.slug))];
});

export async function getPolicy(slug: string): Promise<PolicyPage | undefined> {
  return (await getPolicies()).find((p) => p.slug === slug);
}
