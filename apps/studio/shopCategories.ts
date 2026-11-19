import { KANCHI_STYLES } from "@ragni/shared";

export const shopCategoryFilter = 'category->slug.current == "kanchipuram-pattu" && slug.current in $slugs';
export const shopCategoryParams = { slugs: KANCHI_STYLES.map(style => style.slug) };
export const shopCategoryPicker = { filter: shopCategoryFilter, filterParams: shopCategoryParams, disableNew: true };
