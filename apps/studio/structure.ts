import { shopCategoryFilter, shopCategoryParams } from "./shopCategories";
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
      S.listItem().id("category").title("Categories").child(
        S.documentTypeList("style")
          .title("Kanchipuram Pattu categories")
          .filter(`_type == "style" && ${shopCategoryFilter}`).params(shopCategoryParams).initialValueTemplates([])
          .defaultOrdering([{ field: "order", direction: "asc" }]),
      ),

      S.divider(),
      S.listItem().title("Page content (headings, menu, footer…)").id("siteContent").child(S.document().schemaType("siteContent").documentId("siteContent")),
      S.documentTypeListItem("policy").title("Policy pages (privacy, terms…)"),
      S.listItem().title("Site settings (phone, address, links)").id("siteSettings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
    ]);
