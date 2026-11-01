import { defineField, defineType } from "sanity";

const tone = defineField({
  name: "tone",
  title: "Placeholder colour",
  type: "string",
  description: "Hex colour shown until photos are added, e.g. #7A1E2C",
  validation: (r) => r.regex(/^#[0-9A-Fa-f]{6}$/, { name: "hex colour" }),
});

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "blurb", type: "text", rows: 2 }),
    defineField({
      name: "image",
      title: "Cover photo",
      type: "image",
      options: { hotspot: true },
      description: "Shown on the home page tile for this category",
    }),
    defineField({
      name: "featured",
      title: "Main category",
      type: "boolean",
      initialValue: false,
      description: "Tick on ONE category. It gets the big section on the home page, and its styles become the style tiles.",
    }),
    defineField({ name: "order", type: "number", initialValue: 10 }),
    tone,
  ],
  orderings: [{ title: "Menu order", name: "order", by: [{ field: "order", direction: "asc" }] }],
});

export const style = defineType({
  name: "style",
  title: "Style",
  type: "document",
  description: "A style inside a category, e.g. Kanchipuram › Meenakari, Dharmavaram, Tissue",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "category", type: "reference", to: [{ type: "category" }], validation: (r) => r.required() }),
    defineField({ name: "blurb", type: "text", rows: 2 }),
    defineField({ name: "order", type: "number", initialValue: 10 }),
    tone,
  ],
  preview: { select: { title: "name", subtitle: "category.name" } },
});

export const saree = defineType({
  name: "saree",
  title: "Saree",
  type: "document",
  groups: [
    { name: "main", title: "Details", default: true },
    { name: "media", title: "Photos & reels" },
    { name: "sale", title: "Price & stock" },
  ],
  fields: [
    defineField({
      name: "code",
      title: "Saree code",
      type: "string",
      group: "main",
      description: "Unique code, e.g. KP-MEE-014. Attached to every enquiry.",
      validation: (r) =>
        r.required().regex(/^[A-Za-z0-9-]{2,32}$/).custom(async (value, ctx) => {
          if (!value) return true;
          const id = ctx.document?._id.replace(/^drafts\./, "");
          const count = await ctx
            .getClient({ apiVersion: "2026-10-01" })
            .fetch<number>('count(*[_type == "saree" && code == $code && !(_id in [$id, "drafts." + $id])])', { code: value, id });
          return count === 0 || "This saree code is already used";
        }),
    }),
    defineField({ name: "name", type: "string", group: "main", validation: (r) => r.required() }),
    defineField({ name: "category", type: "reference", to: [{ type: "category" }], group: "main", validation: (r) => r.required() }),
    defineField({
      name: "style",
      type: "reference",
      to: [{ type: "style" }],
      group: "main",
      description: "Only for categories with styles (Kanchipuram)",
      options: { filter: ({ document }) => ({ filter: "category._ref == $cat", params: { cat: (document?.category as { _ref?: string })?._ref } }) },
    }),
    defineField({
      name: "fabric",
      type: "string",
      group: "main",
      options: { list: [{ title: "Pure Pattu", value: "pure-pattu" }, { title: "Semi Pattu", value: "semi-pattu" }], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "zari",
      type: "string",
      group: "main",
      options: { list: [{ title: "Pure Zari", value: "pure" }, { title: "Half-fine Zari", value: "half-fine" }, { title: "Tested Zari", value: "tested" }], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "colours", type: "array", of: [{ type: "string" }], group: "main", options: { layout: "tags" } }),
    defineField({ name: "length", type: "string", group: "main", placeholder: "e.g. 5.5 m" }),
    defineField({ name: "blouse", type: "string", group: "main", placeholder: "e.g. 0.8 m running blouse" }),
    defineField({
      name: "occasions",
      type: "array",
      of: [{ type: "string" }],
      group: "main",
      options: {
        list: [
          { title: "Bridal & Muhurtham", value: "bridal" },
          { title: "Festive", value: "festive" },
          { title: "Functions & Reception", value: "function" },
          { title: "Gifting", value: "gifting" },
          { title: "Daily wear", value: "daily" },
        ],
      },
    }),
    defineField({
      name: "images",
      type: "array",
      group: "media",
      validation: (r) => r.max(8),
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Describe the photo", type: "string", validation: (r) => r.required() }),
            defineField({ name: "kind", type: "string", options: { list: ["full-drape", "pallu", "border", "blouse"] } }),
          ],
        },
      ],
    }),
    defineField({ name: "reels", type: "array", group: "media", of: [{ type: "reference", to: [{ type: "reel" }] }] }),
    defineField({ name: "price", title: "Price (₹)", type: "number", group: "sale", validation: (r) => r.min(0) }),
    defineField({
      name: "stock",
      type: "string",
      group: "sale",
      initialValue: "available",
      options: { list: [{ title: "Available", value: "available" }, { title: "Reserved", value: "reserved" }, { title: "Sold", value: "sold" }], layout: "radio" },
    }),
    defineField({ name: "isNewArrival", title: "Show in New arrivals", type: "boolean", group: "sale", initialValue: true }),
    defineField({ name: "publishedAt", type: "datetime", group: "sale", initialValue: () => new Date().toISOString() }),
    { ...tone, group: "media" },
  ],
  preview: {
    select: { title: "name", code: "code", style: "style.name", category: "category.name", media: "images.0", stock: "stock" },
    prepare: ({ title, code, style, category, media, stock }) => ({
      title: `${code ?? "—"} · ${title ?? ""}`,
      subtitle: [style ?? category, stock !== "available" ? stock : null].filter(Boolean).join(" · "),
      media,
    }),
  },
});
