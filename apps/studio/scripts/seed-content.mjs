// Puts the default page wording and policy drafts into Sanity so the admin panel opens pre-filled.
// Safe to re-run: existing documents are never overwritten, and "Main category" / cover photo are only
// set when nothing is set yet.
// Run: node --env-file=apps/web/.env.local apps/studio/scripts/seed-content.mjs
import { createClient } from "@sanity/client";
import { createReadStream } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { randomBytes } from "node:crypto";

const root = path.resolve(import.meta.dirname, "../../..");
const { DEFAULT_CONTENT, DEFAULT_POLICIES } = await import(pathToFileURL(path.join(root, "packages/shared/src/content.ts")).href);

const client = createClient({
  projectId: "pezpczqr",
  dataset: "production",
  apiVersion: "2026-10-01",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

/** Sanity needs a _key on every object inside an array. */
function withKeys(value) {
  if (Array.isArray(value)) {
    return value.map((item) =>
      item && typeof item === "object" ? { _key: randomBytes(6).toString("hex"), ...withKeys(item) } : item,
    );
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withKeys(v)]));
  }
  return value;
}

const content = await client.createIfNotExists({ _id: "siteContent", _type: "siteContent", ...withKeys(DEFAULT_CONTENT) });
console.log("siteContent:", content._createdAt === content._updatedAt ? "created" : "already existed, left as is");

for (const p of DEFAULT_POLICIES) {
  const doc = await client.createIfNotExists({
    _id: `policy-${p.slug}`,
    _type: "policy",
    title: p.title,
    slug: { _type: "slug", current: p.slug },
    body: p.body,
  });
  console.log(`policy ${p.slug}:`, doc._createdAt === doc._updatedAt ? "created" : "already existed");
}

const categories = await client.fetch(`*[_type == "category"]{_id, "slug": slug.current, featured, "hasImage": defined(image.asset)}`);
if (!categories.some((c) => c.featured)) {
  await client.patch("category-kanchipuram-pattu").set({ featured: true }).commit();
  console.log("category-kanchipuram-pattu marked as Main category");
}
const main = categories.find((c) => c._id === "category-kanchipuram-pattu");
if (main && !main.hasImage) {
  const asset = await client.assets.upload("image", createReadStream(path.join(root, "apps/web/public/sarees/saree-1.jpg")), { filename: "kanchipuram-cover.jpg" });
  await client.patch(main._id).set({ image: { _type: "image", asset: { _type: "reference", _ref: asset._id } } }).commit();
  console.log("Kanchipuram cover photo uploaded");
}
