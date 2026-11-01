import "server-only";
import { cache } from "react";
import { SAMPLE_REELS, isReelLive, selectHeroReel, sortReels, type Reel } from "@ragni/shared";
import { features } from "@/lib/env";
import { sanityFetch } from "@/lib/sanity/client";
import { reelsQuery } from "@/lib/sanity/queries";

/** Reels live right now (inside their Show from / until window), manual order then newest first. */
export const getLiveReels = cache(async (): Promise<Reel[]> => {
  const reels = features.sanity ? await sanityFetch<Reel[]>(reelsQuery, {}, ["reel"]) : SAMPLE_REELS;
  const now = new Date();
  return sortReels(reels.filter((r) => isReelLive(r, now)));
});

export async function getReels(filter: { style?: string; category?: string } = {}): Promise<Reel[]> {
  return (await getLiveReels()).filter(
    (r) => (!filter.style || r.styleSlug === filter.style) && (!filter.category || r.categorySlug === filter.category),
  );
}

/** Home page hero: featured → today's rotation pick (IST) → newest. */
export async function getHeroReel(): Promise<Reel | undefined> {
  return selectHeroReel(await getLiveReels());
}

/** One live reel plus its neighbours, for the reel viewer's previous / next buttons. */
export async function getReelWithNeighbours(id: string): Promise<{ reel: Reel; prev: Reel; next: Reel; index: number; total: number } | null> {
  const reels = await getLiveReels();
  const index = reels.findIndex((r) => r.id === id);
  if (index === -1) return null;
  const at = (i: number) => reels[(i + reels.length) % reels.length] as Reel;
  return { reel: at(index), prev: at(index - 1), next: at(index + 1), index, total: reels.length };
}

export async function getReelsForSaree(code: string): Promise<Reel[]> {
  return (await getLiveReels()).filter((r) => r.sareeCode === code);
}
