import { FABRICS, ZARIS, type Fabric, type Zari } from "@ragni/shared";

export interface CollectionParams {
  style?: string;
  fabric?: Fabric;
  zari?: Zari;
  page?: number;
  view?: "photos" | "reels";
}

/** Builds /collections/<category>?style=…&fabric=…&zari=…&page=…&view=… (empty values dropped). */
export function collectionHref(category: string, params: CollectionParams = {}): string {
  const q = new URLSearchParams();
  if (params.style) q.set("style", params.style);
  if (params.fabric) q.set("fabric", params.fabric);
  if (params.zari) q.set("zari", params.zari);
  if (params.page && params.page > 1) q.set("page", String(params.page));
  if (params.view === "reels") q.set("view", "reels");
  const qs = q.toString();
  return `/collections/${category}${qs ? `?${qs}` : ""}`;
}

type Raw = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** Reads and validates collection search params — unknown values are ignored, never trusted. */
export function parseCollectionParams(raw: Raw): CollectionParams {
  const fabric = first(raw.fabric);
  const zari = first(raw.zari);
  const style = first(raw.style);
  const page = Number.parseInt(first(raw.page) ?? "1", 10);
  return {
    style: style && /^[a-z0-9-]{1,40}$/.test(style) ? style : undefined,
    fabric: FABRICS.includes(fabric as Fabric) ? (fabric as Fabric) : undefined,
    zari: ZARIS.includes(zari as Zari) ? (zari as Zari) : undefined,
    page: Number.isFinite(page) && page > 0 && page < 1000 ? page : 1,
    view: first(raw.view) === "reels" ? "reels" : "photos",
  };
}
