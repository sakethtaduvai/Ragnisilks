import { shopCategoryPicker } from "../shopCategories";
import { defineField, defineType } from "sanity";

/**
 * A reel embedded from Instagram or YouTube. Daily changes happen here:
 *  - Featured: pins it to the home page hero
 *  - Show from / until: schedules when it appears and disappears
 *  - In rotation: takes turns in the hero, one per day (IST midnight)
 *  - Order: manual sort (lower first); otherwise newest first
 */
export const reel = defineType({
  name: "reel",
  title: "Reel",
  type: "document",
  groups: [
    { name: "main", title: "Reel", default: true },
    { name: "schedule", title: "Schedule & featuring" },
  ],
  fields: [
    defineField({
      name: "platform",
      type: "string",
      group: "main",
      initialValue: "instagram",
      options: { list: [{ title: "Instagram", value: "instagram" }, { title: "YouTube", value: "youtube" }], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "url",
      title: "Link to the reel",
      type: "url",
      group: "main",
      description: "Paste the public Instagram reel or YouTube link",
      validation: (r) =>
        r.required().uri({ scheme: ["https"] }).custom((value) =>
          !value || /^(https:\/\/(www\.)?instagram\.com\/|https:\/\/(www\.)?youtube\.com\/|https:\/\/youtu\.be\/)/.test(value)
            ? true
            : "Only Instagram or YouTube links",
        ),
    }),
    defineField({
      name: "videoFile",
      title: "Website video (original MP4)",
      type: "file",
      group: "main",
      options: { accept: "video/mp4,video/webm" },
      description: "Upload your original reel to play and replay directly on the website, without Instagram's replay message. Overrides the embedded player; the Instagram link remains available.",
    }),
    defineField({ name: "caption", type: "text", rows: 3, group: "main" }),
    defineField({ name: "saree", title: "Saree in this reel", type: "reference", to: [{ type: "saree" }], group: "main" }),
    defineField({ name: "category", type: "reference", to: [{ type: "category" }], hidden: true }),
    defineField({
      name: "style",
      title: "Category",
      type: "reference",
      to: [{ type: "style" }],
      options: shopCategoryPicker,
      group: "main",
      description: "Choose a Kanchipuram style, or leave empty to use the linked saree’s style.",
    }),
    defineField({ name: "needsTagging", title: "Needs tagging", type: "boolean", group: "main", initialValue: false, description: "Set by the Instagram sync — untick after adding the saree" }),
    defineField({ name: "featured", title: "Featured on home page", type: "boolean", group: "schedule", initialValue: false }),
    defineField({ name: "showFrom", title: "Show from", type: "datetime", group: "schedule" }),
    defineField({
      name: "showUntil",
      title: "Show until",
      type: "datetime",
      group: "schedule",
      validation: (r) =>
        r.custom((until, ctx) => {
          const from = (ctx.document as { showFrom?: string } | undefined)?.showFrom;
          return !until || !from || Date.parse(until) > Date.parse(from) ? true : "Must be after Show from";
        }),
    }),
    defineField({ name: "inRotation", title: "In daily rotation", type: "boolean", group: "schedule", initialValue: false }),
    defineField({ name: "order", title: "Manual order", type: "number", group: "schedule", description: "Lower shows first; leave empty for newest first" }),
    defineField({ name: "hidden", title: "Hide from site", type: "boolean", group: "schedule", initialValue: false }),
    defineField({ name: "thumbnailUrl", type: "url", group: "main", readOnly: true, hidden: ({ value }) => !value }),
    defineField({ name: "publishedAt", type: "datetime", group: "main", initialValue: () => new Date().toISOString() }),
    defineField({ name: "tone", title: "Placeholder colour", type: "string", group: "main" }),
  ],
  preview: {
    select: { caption: "caption", platform: "platform", saree: "saree.code", featured: "featured", tag: "needsTagging" },
    prepare: ({ caption, platform, saree, featured, tag }) => ({
      title: `${featured ? "★ " : ""}${saree ?? (tag ? "Needs tagging" : "No saree linked")}`,
      subtitle: `${platform === "youtube" ? "YouTube" : "Instagram"} · ${(caption as string | undefined)?.slice(0, 60) ?? ""}`,
    }),
  },
  orderings: [
    { title: "Newest", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] },
    { title: "Manual order", name: "manual", by: [{ field: "order", direction: "asc" }] },
  ],
});
