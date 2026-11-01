/**
 * SAMPLE DATA — used only when Sanity is not configured, so the site runs locally
 * out of the box. Every name, code and link here is a placeholder, not real stock.
 */
import { CATEGORIES, KANCHI_STYLES, KANCHIPURAM } from "./catalogue";
import type { Fabric, Reel, Saree, Zari } from "./types";

const TONES = ["#7A1E2C", "#1F4D3A", "#B8862A", "#A3245E", "#23345E", "#4B3A6E", "#9C3B1E", "#5A1420", "#2E5B5E", "#6B2347"];
const FABRIC_PATTERN: Fabric[] = ["pure-pattu", "pure-pattu", "semi-pattu", "pure-pattu", "semi-pattu", "pure-pattu", "pure-pattu", "semi-pattu", "pure-pattu", "semi-pattu"];
const ZARI_PATTERN: Zari[] = ["pure", "half-fine", "tested", "pure", "tested", "half-fine", "pure", "tested", "half-fine", "pure"];

/** Real shop photos, served from apps/web/public/sarees. Placeholder until the catalogue lives in Sanity. */
const PHOTOS = [1, 2, 3, 4].map((n) => `/sarees/saree-${n}.jpg`);

function pick<T>(list: readonly T[], i: number): T {
  return list[i % list.length] as T;
}

function makeSaree(i: number, categorySlug: string, styleSlug: string | undefined, prefix: string): Saree {
  let fabric = pick(FABRIC_PATTERN, i);
  let zari = pick(ZARI_PATTERN, i);
  if (styleSlug === "pure-kanchi") fabric = "pure-pattu";
  if (styleSlug === "semi-kanchi") fabric = "semi-pattu";
  if (styleSlug === "pure-zari") zari = "pure";
  const day = String(1 + (i % 28)).padStart(2, "0");
  return {
    code: `${prefix}-${String(i + 1).padStart(3, "0")}`,
    name: "[Saree name]",
    categorySlug,
    styleSlug,
    fabric,
    zari,
    colours: ["[Body]", "[Border]", "[Pallu]"],
    length: "[Saree length]",
    blouse: "[Blouse piece]",
    occasions: i % 3 === 0 ? ["bridal"] : i % 3 === 1 ? ["festive", "function"] : ["function"],
    price: null,
    stock: "available",
    images: [{ url: pick(PHOTOS, i), alt: "Pattu saree from Ragni Silks", kind: "full-drape" }],
    reelIds: [],
    isNewArrival: i < 2,
    publishedAt: `2026-09-${day}T10:00:00.000Z`,
    tone: pick(TONES, i),
  };
}

function buildSarees(): Saree[] {
  const list: Saree[] = [];
  for (const style of KANCHI_STYLES) {
    const prefix = `KP-${style.slug.split("-").map((w) => w.slice(0, 3).toUpperCase()).join("")}`;
    for (let i = 0; i < 14; i++) list.push(makeSaree(i, KANCHIPURAM, style.slug, prefix));
  }
  for (const cat of CATEGORIES.filter((c) => !c.hasStyles)) {
    const prefix = cat.slug.slice(0, 2).toUpperCase();
    for (let i = 0; i < 12; i++) list.push(makeSaree(i, cat.slug, undefined, prefix));
  }
  return list;
}

export const SAMPLE_SAREES: Saree[] = buildSarees();

const REEL_STYLES = ["bridal-kanchi", "meenakari", "dharmavaram", "tissue", "semi-kanchi", "pure-zari", "pure-kanchi", "soft-kanchi"];

export const SAMPLE_REELS: Reel[] = REEL_STYLES.map((styleSlug, i) => ({
  id: `sample-reel-${i + 1}`,
  platform: i % 3 === 2 ? "youtube" : "instagram",
  url: i % 3 === 2 ? "https://youtube.com/@ragnisilks" : "https://www.instagram.com/ragnisilks/",
  caption: i % 3 === 2 ? "[Video title — pulled from YouTube]" : "[Reel caption — pulled from Instagram]",
  categorySlug: KANCHIPURAM,
  styleSlug,
  featured: i === 0,
  inRotation: i < 5,
  publishedAt: `2026-10-${String(10 - i).padStart(2, "0")}T09:00:00.000Z`,
  tone: pick(TONES, i),
}));
