/**
 * Domain types shared by the storefront (apps/web) and the admin panel (apps/studio).
 * Field names mirror the Sanity schemas in apps/studio/schemaTypes.
 */

export type Fabric = "pure-pattu" | "semi-pattu";
export type Zari = "pure" | "half-fine" | "tested";
export type StockStatus = "available" | "reserved" | "sold";
export type Occasion = "bridal" | "festive" | "function" | "gifting" | "daily";
export type ReelPlatform = "instagram" | "youtube";

export interface Category {
  slug: string;
  name: string;
  blurb: string;
  /** Placeholder colour used until real photos are uploaded. */
  tone: string;
  /** True when the category has sub-styles (Kanchipuram). */
  hasStyles: boolean;
  order: number;
  /** The shop's main category — drives the big home-page section and style tiles. */
  featured?: boolean;
  /** Cover photo uploaded in the admin panel. */
  imageUrl?: string;
}

/** A sub-style inside a category, e.g. Kanchipuram › Meenakari. */
export interface Style {
  slug: string;
  name: string;
  categorySlug: string;
  blurb: string;
  tone: string;
  order: number;
}

export interface SareeImage {
  url: string;
  alt: string;
  /** full-drape | pallu | border | blouse */
  kind?: string;
}

export interface Saree {
  /** Saree code (SKU) — unique, attached to every enquiry. */
  code: string;
  name: string;
  categorySlug: string;
  styleSlug?: string;
  fabric: Fabric;
  zari: Zari;
  colours: string[];
  length?: string;
  blouse?: string;
  occasions: Occasion[];
  /** Price in rupees. Null when shown as "Price on enquiry". */
  price: number | null;
  stock: StockStatus;
  images: SareeImage[];
  reelIds: string[];
  isNewArrival: boolean;
  publishedAt: string;
  tone: string;
}

export interface Reel {
  id: string;
  platform: ReelPlatform;
  /** Public permalink, e.g. https://www.instagram.com/reel/ABC123/ */
  url: string;
  /** Original uploaded reel, played directly without platform overlays. */
  videoUrl?: string;
  caption?: string;
  thumbnailUrl?: string;
  sareeCode?: string;
  categorySlug?: string;
  styleSlug?: string;
  /** Pinned to the home page hero (within the show window). */
  featured: boolean;
  /** ISO date-time; reel is hidden before this. */
  showFrom?: string;
  /** ISO date-time; reel is hidden after this. */
  showUntil?: string;
  /** Takes turns in the hero, one per day, when nothing is featured. */
  inRotation: boolean;
  /** Manual sort weight; lower comes first. */
  order?: number;
  publishedAt: string;
  tone: string;
}

export interface SiteSettings {
  phone: string;
  whatsapp: string;
  email?: string;
  address: string;
  hours: string;
  mapsUrl: string;
  /** Google Maps embed address (Share → Embed a map → the src of the iframe). */
  mapEmbedUrl?: string;
  instagram: string;
  youtube: string;
  facebook: string;
  /** When false every saree shows "Price on enquiry". */
  showPrices: boolean;
}

export interface SareeFilters {
  category: string;
  style?: string;
  fabric?: Fabric;
  zari?: Zari;
  page: number;
}

/** Standard API response envelope used by every /api/v1 route. */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
  error: Record<string, unknown> | null;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}
