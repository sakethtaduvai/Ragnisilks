import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "phone", type: "string", description: "e.g. +919849291614", validation: (r) => r.regex(/^\+91\d{10}$/) }),
    defineField({ name: "whatsapp", title: "WhatsApp number", type: "string", description: "Digits only, with 91, e.g. 919849291614", validation: (r) => r.regex(/^91\d{10}$/) }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "address", type: "text", rows: 2 }),
    defineField({ name: "hours", title: "Store timings", type: "string" }),
    defineField({ name: "mapsUrl", title: "Google Maps link", type: "url" }),
    defineField({
      name: "mapEmbedUrl",
      title: "Map on the home page",
      type: "url",
      description: "Google Maps → your shop → Share → Embed a map → copy only the link inside src=\"…\". Leave empty to use the default map.",
      validation: (r) => r.uri({ scheme: ["https"] }),
    }),
    defineField({ name: "instagram", type: "url" }),
    defineField({ name: "youtube", type: "url" }),
    defineField({ name: "facebook", type: "url" }),
    defineField({ name: "showPrices", title: "Show prices on the site", type: "boolean", initialValue: false, description: "Off = every saree shows “Price on enquiry”" }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
