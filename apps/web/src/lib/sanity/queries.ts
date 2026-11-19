/**
 * GROQ queries. Projections map Sanity documents onto the shared domain types
 * in @ragni/shared, so pages never depend on the CMS shape directly.
 */

export const categoriesQuery = /* groq */ `
*[_type == "category"] | order(order asc) {
  "slug": slug.current, name, blurb, "tone": coalesce(tone, "#4A1F16"),
  "hasStyles": count(*[_type == "style" && references(^._id)]) > 0, order,
  "featured": coalesce(featured, false),
  "imageUrl": image.asset->url
}`;

export const stylesQuery = /* groq */ `
*[_type == "style"] | order(order asc) {
  "slug": slug.current, name, blurb, "tone": coalesce(tone, "#4A1F16"),
  "categorySlug": category->slug.current, order
}`;

const sareeProjection = /* groq */ `{
  code, name,
  "categorySlug": coalesce(style->category->slug.current, category->slug.current),
  "styleSlug": style->slug.current,
  fabric, zari,
  "colours": coalesce(colours, []),
  length, blouse,
  "occasions": coalesce(occasions, []),
  "price": coalesce(price, null),
  "stock": coalesce(stock, "available"),
  "images": coalesce(images[]{ "url": asset->url, "alt": coalesce(alt, ""), kind }, []),
  "reelIds": coalesce(reels[]._ref, []),
  "isNewArrival": coalesce(isNewArrival, false),
  "publishedAt": coalesce(publishedAt, _createdAt),
  "tone": coalesce(tone, "#7A1E2C")
}`;

/** Filters are passed as params; null params are ignored by the `||` guards. */
const sareeFilter = /* groq */ `
_type == "saree" && stock != "sold"
&& coalesce(style->category->slug.current, category->slug.current) == $category
&& ($style == null || style->slug.current == $style)
&& ($fabric == null || fabric == $fabric)
&& ($zari == null || zari == $zari)`;

export const sareesPageQuery = /* groq */ `{
  "items": *[${sareeFilter}] | order(publishedAt desc) [$from...$to] ${sareeProjection},
  "total": count(*[${sareeFilter}])
}`;

export const sareeByCodeQuery = /* groq */ `
*[_type == "saree" && code == $code][0] ${sareeProjection}`;

export const newArrivalsQuery = /* groq */ `
*[_type == "saree" && stock != "sold"] | order(publishedAt desc) [0...10] ${sareeProjection}`;

export const relatedQuery = /* groq */ `
*[_type == "saree" && stock != "sold" && code != $code && coalesce(style->category->slug.current, category->slug.current) == $category]
| order(publishedAt desc) [0...4] ${sareeProjection}`;

export const reelsQuery = /* groq */ `
*[_type == "reel" && hidden != true] {
  "id": _id, platform, url, caption,
  "videoUrl": videoFile.asset->url,
  "thumbnailUrl": coalesce(thumbnailUrl, saree->images[0].asset->url),
  "sareeCode": saree->code,
  "categorySlug": coalesce(style->category->slug.current, category->slug.current, saree->category->slug.current),
  "styleSlug": coalesce(style->slug.current, saree->style->slug.current),
  "featured": coalesce(featured, false),
  showFrom, showUntil,
  "inRotation": coalesce(inRotation, false),
  order,
  "publishedAt": coalesce(publishedAt, _createdAt),
  "tone": coalesce(tone, "#7A1E2C")
}`;

export const settingsQuery = /* groq */ `
*[_type == "siteSettings"][0] {
  phone, whatsapp, email, address, hours, mapsUrl, mapEmbedUrl, instagram, youtube, facebook,
  "showPrices": coalesce(showPrices, false)
}`;

/** The single "Page content" document; merged over the defaults in @ragni/shared. */
export const contentQuery = /* groq */ `*[_type == "siteContent"][0]{
  ...,
  "heroVideoUrl": hero.videoFile.asset->url,
  "heroPosterUrl": hero.posterImage.asset->url
}`;

export const policiesQuery = /* groq */ `
*[_type == "policy"] | order(title asc) { "slug": slug.current, title, "body": coalesce(body, []) }`;
