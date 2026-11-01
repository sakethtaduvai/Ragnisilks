import type { StructureResolver } from "sanity/structure";

/** Admin menu, ordered for the shop staff's daily work. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Ragni Silks")
    .items([
      S.listItem()
        .title("Reels to tag")
        .child(S.documentList().title("New reels — add saree code & style").filter('_type == "reel" && needsTagging == true')),
      S.documentTypeListItem("reel").title("All reels"),
      S.divider(),
      S.documentTypeListItem("saree").title("Sarees"),
      S.documentTypeListItem("category").title("Categories"),
      S.documentTypeListItem("style").title("Styles (e.g. Kanchipuram › Meenakari)"),
      S.divider(),
      S.listItem().title("Page content (headings, menu, footer…)").id("siteContent").child(S.document().schemaType("siteContent").documentId("siteContent")),
      S.documentTypeListItem("policy").title("Policy pages (privacy, terms…)"),
      S.listItem().title("Site settings (phone, address, links)").id("siteSettings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
    ]);
