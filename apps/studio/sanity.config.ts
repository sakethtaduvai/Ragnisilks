import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "your-project-id";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

export default defineConfig({
  name: "ragni-silks",
  title: "Ragni Silks Admin",
  projectId,
  dataset,
  plugins: [structureTool({ structure }), visionTool()],
  schema: { types: schemaTypes },
  document: {
    // Site settings is a single document: hide "create new" for it.
    newDocumentOptions: (prev) => prev.filter((item) => !["siteSettings", "siteContent", "category", "style"].includes(item.templateId)),
    actions: (prev, ctx) =>
      ["siteSettings", "siteContent"].includes(ctx.schemaType) ? prev.filter((a) => !["duplicate", "delete", "unpublish"].includes(a.action ?? "")) : prev,
  },
});
