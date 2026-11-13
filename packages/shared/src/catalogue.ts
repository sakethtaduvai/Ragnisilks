import type { Category, Fabric, Occasion, Style, Zari } from "./types";

/** Sarees shown per page on collection pages (5 columns x 2 rows). */
export const PAGE_SIZE = 10;

export const KANCHIPURAM = "kanchipuram-pattu";

/**
 * DRAFT category list — the owner confirms which categories the shop stocks.
 * Once Sanity is connected, categories come from the admin panel instead.
 */
export const CATEGORIES: Category[] = [
  {
    slug: KANCHIPURAM,
    name: "Kanchipuram Pattu",
    blurb:
      "Our signature weave — pure or semi Kanchi, Meenakari, Dharmavaram, Tissue, pure zari and bridal.",
    tone: "#7A1E2C",
    hasStyles: true,
    order: 1,
    featured: true,
  },
  {
    slug: "gadwal-pattu",
    name: "Gadwal Pattu",
    blurb: "Cotton body with silk border and pallu — the signature Gadwal weave of Telangana.",
    tone: "#4B3A6E",
    hasStyles: false,
    order: 2,
  },
  {
    slug: "uppada-pattu",
    name: "Uppada Pattu",
    blurb: "Feather-light silk with fine zari motifs from Uppada.",
    tone: "#7A5A2E",
    hasStyles: false,
    order: 3,
  },
  {
    slug: "banarasi-pattu",
    name: "Banarasi Pattu",
    blurb: "Rich brocade silks from Varanasi.",
    tone: "#2E5B5E",
    hasStyles: false,
    order: 4,
  },
  {
    slug: "soft-silk-pattu",
    name: "Soft Silk Pattu",
    blurb: "Light, easy-drape pattu for functions and festivals.",
    tone: "#3D5A3A",
    hasStyles: false,
    order: 5,
  },
  {
    slug: "bridal-pattu",
    name: "Bridal Pattu",
    blurb: "Our wedding edit: muhurtham, reception and every ritual in between.",
    tone: "#5A1420",
    hasStyles: false,
    order: 6,
  },
];

/** Kanchipuram styles (sub-categories). DRAFT — confirm with the shop. */
export const KANCHI_STYLES: Style[] = [
  { slug: "pure-kanchi", name: "Pure Kanchi Pattu", blurb: "Pure silk body, border and pallu — heirloom Kanchipurams.", tone: "#7A1E2C", order: 1 },
  { slug: "semi-kanchi", name: "Semi Kanchi Pattu", blurb: "The Kanchipuram look in a lighter silk blend.", tone: "#8A5A12", order: 2 },
  { slug: "meenakari", name: "Meenakari", blurb: "Coloured meena threads woven through the zari motifs.", tone: "#6B2347", order: 3 },
  { slug: "dharmavaram", name: "Dharmavaram", blurb: "Broad borders and grand brocade pallus.", tone: "#2B3F6B", order: 4 },
  { slug: "tissue", name: "Tissue", blurb: "Zari-shot tissue silk with a soft metallic glow.", tone: "#7A6A3A", order: 5 },
  { slug: "pure-zari", name: "Pure Zari", blurb: "Woven with pure zari — silver thread finished in gold.", tone: "#9C3B1E", order: 6 },
  { slug: "bridal-kanchi", name: "Bridal Kanchi", blurb: "Heavy zari Kanchipurams for the wedding day.", tone: "#5A1420", order: 7 },
  { slug: "soft-kanchi", name: "Soft Kanchi", blurb: "Kanchipuram styling with an easy, light drape.", tone: "#1F4D3A", order: 8 },
].map((s) => ({ ...s, categorySlug: KANCHIPURAM }));

export const FABRIC_LABEL: Record<Fabric, string> = {
  "pure-pattu": "Pure Pattu",
  "semi-pattu": "Semi Pattu",
};

export const ZARI_LABEL: Record<Zari, string> = {
  pure: "Pure Zari",
  "half-fine": "Half-fine Zari",
  tested: "Tested Zari",
};

export const OCCASION_LABEL: Record<Occasion, string> = {
  bridal: "Bridal & Muhurtham",
  festive: "Festive",
  function: "Functions & Reception",
  gifting: "Gifting",
  daily: "Daily wear",
};

export const FABRICS = Object.keys(FABRIC_LABEL) as Fabric[];
export const ZARIS = Object.keys(ZARI_LABEL) as Zari[];

/**
 * Options for the enquiry form's "Saree type" dropdown, built from the shop's own categories and styles:
 * "<Category> — <Style>" for categories that have styles, otherwise just the category name.
 */
export function sareeTypeOptions(categories: Category[], styles: Style[], notSureLabel: string): string[] {
  const options = [notSureLabel];
  for (const c of [...categories].sort((a, b) => a.order - b.order)) {
    const own = styles.filter((s) => s.categorySlug === c.slug).sort((a, b) => a.order - b.order);
    if (own.length === 0) options.push(c.name.slice(0, 60));
    else for (const s of own) options.push(`${c.name} — ${s.name}`.slice(0, 60));
  }
  return options;
}

/** The category marked "Main category" in the admin panel (falls back to the first one that has styles). */
export function primaryCategory(categories: Category[] = CATEGORIES): Category | undefined {
  return categories.find((c) => c.featured) ?? categories.find((c) => c.hasStyles) ?? categories[0];
}

export function findCategory(slug: string, categories: Category[] = CATEGORIES) {
  return categories.find((c) => c.slug === slug);
}

export function findStyle(slug: string | undefined, styles: Style[] = KANCHI_STYLES) {
  return slug ? styles.find((s) => s.slug === slug) : undefined;
}
