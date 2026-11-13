import { defineField, defineType } from "sanity";

/**
 * "Page content" — every heading, paragraph, button and menu link on the site.
 * Field names mirror SiteContent in packages/shared/src/content.ts. Leave a field empty to show the
 * default wording; fill it in to replace it. {phone} inside text becomes the shop's number.
 */

const text = (name: string, title: string, rows?: number, description?: string) =>
  defineField({ name, title, type: rows ? "text" : "string", ...(rows ? { rows } : {}), description });

const linkList = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: "array",
    description,
    of: [
      {
        type: "object",
        fields: [
          defineField({ name: "label", title: "Text shown", type: "string", validation: (r) => r.required() }),
          defineField({
            name: "href",
            title: "Goes to",
            type: "string",
            description: "A page on the site like /reels or /collections/bridal-pattu, or a full link like https://…",
            validation: (r) => r.required(),
          }),
        ],
        preview: { select: { title: "label", subtitle: "href" } },
      },
    ],
  });

const group = (name: string, title: string, fields: ReturnType<typeof defineField>[], description?: string) =>
  defineField({ name, title, type: "object", description, options: { collapsible: true, collapsed: true }, fields });

export const siteContent = defineType({
  name: "siteContent",
  title: "Page content",
  type: "document",
  fields: [
    text("tagline", "Tagline", undefined, "Shown in the top bar, hero and footer"),
    text("promise", "Promise line", undefined, "Shown in the footer"),
    text("trade", "Trade type", undefined, "e.g. Wholesale & Retail"),
    text("location", "Location", undefined, "e.g. KPHB, Hyderabad"),

    group("header", "Top menu", [
      linkList("nav", "Menu links", "The links across the top (and in the phone menu), in order"),
      text("ctaLabel", "Enquiry button text"),
    ]),
    group("footer", "Footer", [
      linkList("explore", "Explore links"),
      linkList("legal", "Small links at the bottom", "e.g. Privacy, Terms — make a page under Policy pages first"),
      text("notice", "Safety notice", 3, "Use {phone} to insert the shop's number"),
    ]),

    group("hero", "Home — top banner", [
      text("headlineStart", "Headline (first part)"),
      text("headlineAccent", "Headline (highlighted part)"),
      text("intro", "Introduction", 4),
      text("primaryCta", "Gold button text"),
      text("secondaryCta", "WhatsApp button text"),
      defineField({
        name: "visual",
        title: "Right side of the banner",
        type: "string",
        initialValue: "video",
        options: {
          list: [
            { title: "Weaving video (upload one below; until then the featured reel shows)", value: "video" },
            { title: "Illustrated handloom animation", value: "loom" },
            { title: "Featured reel (Instagram / YouTube)", value: "reel" },
          ],
          layout: "radio",
        },
      }),
      defineField({
        name: "videoFile",
        title: "Weaving video",
        type: "file",
        options: { accept: "video/mp4,video/webm" },
        description: "MP4, ideally under 10 MB, 5–15 seconds, landscape (3:2 or 16:9). It plays silently on a loop. Film your own looms for real customers — no AI or stock footage.",
      }),
      defineField({
        name: "posterImage",
        title: "Still picture shown before the video loads",
        type: "image",
        options: { hotspot: true },
        description: "Optional. Use a frame from the video.",
      }),
      text("visualBadge", "Small label on the animation"),
      text("visualCaption", "Caption on the animation"),
      defineField({
        name: "stats",
        title: "Small facts under the buttons",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              defineField({ name: "title", type: "string", validation: (r) => r.required() }),
              defineField({ name: "text", type: "string" }),
            ],
            preview: { select: { title: "title", subtitle: "text" } },
          },
        ],
      }),
    ]),
    group(
      "collection",
      "Home — collection section",
      [
        text("eyebrow", "Small heading"),
        text("title", "Heading"),
        text("intro", "Paragraph", 3),
        text("viewAllLabel", "Link text"),
        text("featuredTitle", "Main category heading"),
        text("featuredIntro", "Main category paragraph", 2),
        text("shopAllLabel", "Button text (followed by the category name)"),
      ],
      "The big section with your main category. Choose the main category by ticking “Main category” on a Category.",
    ),
    group("newArrivals", "Home — new arrivals", [text("eyebrow", "Small heading"), text("title", "Heading")]),
    group("reels", "Home & Reels page — reels", [
      text("eyebrow", "Small heading"),
      text("title", "Heading"),
      text("intro", "Paragraph", 3),
      text("seeAllLabel", "“See all” button text"),
      text("emptyText", "Message when a style has no reels", 2),
    ]),
    group("guide", "Home — Know your pattu", [
      text("eyebrow", "Small heading"),
      text("title", "Heading"),
      text("intro", "Paragraph", 3),
      defineField({
        name: "cards",
        title: "Cards",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              defineField({ name: "label", title: "Small label", type: "string" }),
              defineField({ name: "title", type: "string", validation: (r) => r.required() }),
              defineField({ name: "text", type: "text", rows: 3 }),
              defineField({ name: "href", title: "Goes to", type: "string", description: "e.g. /collections/kanchipuram-pattu?style=meenakari" }),
              defineField({ name: "dark", title: "Dark card", type: "boolean", initialValue: false }),
            ],
            preview: { select: { title: "title", subtitle: "label" } },
          },
        ],
      }),
    ]),
    group("how", "Home — How it works", [
      text("title", "Heading"),
      text("intro", "Paragraph", 2),
      defineField({
        name: "steps",
        title: "Steps (numbered automatically)",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              defineField({ name: "title", type: "string", validation: (r) => r.required() }),
              defineField({ name: "text", type: "text", rows: 3 }),
            ],
            preview: { select: { title: "title", subtitle: "text" } },
          },
        ],
      }),
    ]),
    group("retail", "Home — Retail box", [
      text("eyebrow", "Small heading"),
      text("title", "Heading", 2),
      text("text", "Paragraph", 3),
      text("linkLabel", "Link text"),
      text("linkHref", "Link goes to"),
    ]),
    group("wholesale", "Home — Wholesale box", [
      text("eyebrow", "Small heading"),
      text("title", "Heading", 2),
      text("text", "Paragraph", 3),
      text("linkLabel", "Link text"),
      text("linkHref", "Link goes to"),
    ]),
    group("visit", "Home — Visit the shop", [
      text("eyebrow", "Small heading"),
      text("title", "Heading"),
      text("directionsLabel", "Directions button text"),
      text("callLabel", "Call button text"),
    ]),
    group("enquiry", "Enquiry section & Enquire page", [
      text("eyebrow", "Small heading"),
      text("title", "Heading"),
      text("text", "Paragraph", 4),
      text("notSureLabel", "First option of the “Saree type” list", undefined, "The saree types themselves come from your Categories and Styles"),
      defineField({
        name: "occasions",
        title: "Occasion choices",
        type: "array",
        of: [{ type: "string" }],
        description: "The list customers pick from in the enquiry form",
      }),
    ]),
  ],
  preview: { prepare: () => ({ title: "Page content" }) },
});

export const policy = defineType({
  name: "policy",
  title: "Policy page",
  type: "document",
  description: "Privacy, terms, refunds, shipping — or any other text page. Link to it from the footer by its address.",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Page address",
      type: "slug",
      options: { source: "title" },
      description: "The page opens at /policies/<this>. Use privacy, terms, refund or shipping to replace the built-in drafts.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "body",
      title: "Paragraphs",
      type: "array",
      of: [{ type: "text", rows: 4 }],
      description: "One box per paragraph",
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});
