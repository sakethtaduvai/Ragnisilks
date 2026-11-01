// Seeds Sanity with categories, styles, site settings and the first sarees.
// Run: node --env-file=apps/web/.env.local apps/studio/scripts/seed.mjs
import { createClient } from "@sanity/client";
import { createReadStream } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../..");
const { CATEGORIES, KANCHI_STYLES } = await import(pathToFileURL(path.join(root, "packages/shared/src/catalogue.ts")).href);
const { DEFAULT_SETTINGS } = await import(pathToFileURL(path.join(root, "packages/shared/src/site.ts")).href);

const client = createClient({
  projectId: "pezpczqr",
  dataset: "production",
  apiVersion: "2026-10-01",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const ref = (id) => ({ _type: "reference", _ref: id });
const slug = (s) => ({ _type: "slug", current: s });

const SAREES = [
  { file: "saree-1", code: "KP-PUR-001", name: "Lavender Pink Kanchipuram with Gold Border", style: "pure-kanchi", colours: ["Lavender pink", "Gold-orange", "Magenta"], occasions: ["bridal", "function"], tone: "#A3245E" },
  { file: "saree-2", code: "SS-001", name: "Pink Ikat Pattu with Green Brocade Pallu", category: "soft-silk-pattu", colours: ["Pink", "Green", "Gold"], occasions: ["festive", "function"], tone: "#3D5A3A" },
  { file: "saree-3", code: "KP-BRI-001", name: "Mustard Yellow Kanchipuram with Pink Border", style: "bridal-kanchi", colours: ["Mustard yellow", "Pink", "Gold"], occasions: ["bridal"], tone: "#B8862A" },
  { file: "saree-4", code: "KP-TIS-001", name: "Lavender Silver Tissue Kanchi with Teal Border", style: "tissue", colours: ["Lavender", "Teal", "Silver"], occasions: ["function", "festive"], tone: "#2E5B5E" },
];

const tx = client.transaction();
for (const c of CATEGORIES) {
  tx.createOrReplace({ _id: `category-${c.slug}`, _type: "category", name: c.name, slug: slug(c.slug), blurb: c.blurb, order: c.order, tone: c.tone });
}
for (const s of KANCHI_STYLES) {
  tx.createOrReplace({ _id: `style-${s.slug}`, _type: "style", name: s.name, slug: slug(s.slug), category: ref("category-kanchipuram-pattu"), blurb: s.blurb, order: s.order, tone: s.tone });
}
tx.createOrReplace({ _id: "siteSettings", _type: "siteSettings", ...DEFAULT_SETTINGS });

let n = 0;
for (const s of SAREES) {
  const asset = await client.assets.upload("image", createReadStream(path.join(root, `apps/web/public/sarees/${s.file}.jpg`)), { filename: `${s.code}.jpg` });
  tx.createOrReplace({
    _id: `saree-${s.code}`,
    _type: "saree",
    code: s.code,
    name: s.name,
    category: ref(s.style ? "category-kanchipuram-pattu" : `category-${s.category}`),
    ...(s.style ? { style: ref(`style-${s.style}`) } : {}),
    fabric: "pure-pattu",
    zari: "pure",
    colours: s.colours,
    occasions: s.occasions,
    images: [{ _key: `img${++n}`, _type: "image", asset: ref(asset._id), alt: s.name, kind: "full-drape" }],
    stock: "available",
    isNewArrival: true,
    publishedAt: new Date(Date.now() - n * 86400000).toISOString(),
    tone: s.tone,
  });
  console.log("uploaded", s.code);
}
const res = await tx.commit();
console.log("committed", res.results.length, "documents");
