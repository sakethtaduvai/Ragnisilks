import Link from "next/link";
import { primaryCategory, type Category, type Saree, type SiteContent, type Style } from "@ragni/shared";
import { SareeCard } from "@/components/catalogue/SareeCard";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SareeMedia } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { collectionHref } from "@/lib/url";

export function CollectionSection({ categories, styles, content }: { categories: Category[]; styles: Style[]; content: SiteContent }) {
  const main = primaryCategory(categories);
  const others = categories.filter((c) => c.slug !== main?.slug);
  const c = content.collection;
  return (
    <section id="weaves" aria-labelledby="weaves-h" className="mx-auto px-4 py-24 md:px-10 xl:px-20">
      <SectionHeading
        id="weaves-h"
        eyebrow={c.eyebrow}
        title={c.title}
        intro={c.intro}
        action={
          main ? (
            <Link href={collectionHref(main.slug)} className="inline-flex items-center gap-2 py-3 text-[15px] font-semibold text-gold-text">
              {c.viewAllLabel} <Icon name="arrowRight" size={18} />
            </Link>
          ) : undefined
        }
      />

      {main ? (
        <div className="grid grid-cols-1 items-stretch gap-8 rounded-[28px] border border-line bg-sand p-5 md:p-8 lg:grid-cols-2 lg:gap-12">
          <Link href={collectionHref(main.slug)} aria-label={`Shop all ${main.name}`}>
            <SareeMedia
              tone={main.tone}
              ratio="4/5"
              label=""
              src={main.imageUrl}
              alt={main.name}
              className="h-full min-h-[420px] rounded-[20px]"
            />
          </Link>
          <div className="flex min-w-0 flex-col justify-center">
            <p className="eyebrow text-gold-text">{main.name}</p>
            <h3 className="mt-3 font-display text-4xl font-semibold leading-tight text-brown-800 md:text-5xl">{c.featuredTitle}</h3>
            <p className="mb-6 mt-3 text-muted">{c.featuredIntro}</p>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {styles.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={collectionHref(main.slug, { style: s.slug })}
                    className="flex min-h-[52px] items-center gap-2.5 rounded-2xl border border-line bg-ivory px-3 py-2.5 text-[15px] font-medium hover:border-brown-800"
                  >
                    <span className="size-7 flex-none rounded-full shadow-[inset_0_-5px_0_var(--color-zari)]" style={{ backgroundColor: s.tone }} />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <LinkButton href={collectionHref(main.slug)} className="mt-6 self-start">{c.shopAllLabel} {main.name}</LinkButton>
          </div>
        </div>
      ) : null}

      {others.length > 0 ? (
        <>
          <h3 className="mb-6 mt-18 font-display text-3xl font-semibold text-brown-800">{c.moreTitle}</h3>
          <ul className="grid grid-cols-2 gap-7 lg:grid-cols-4">
            {others.slice(0, 4).map((cat) => (
              <li key={cat.slug}>
                <Link href={collectionHref(cat.slug)} className="flex flex-col gap-3">
                  <SareeMedia tone={cat.tone} ratio="4/5" label="" src={cat.imageUrl} alt={cat.name} />
                  <span className="font-display text-[26px] font-semibold leading-tight text-brown-800">{cat.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}

export function NewArrivals({ sarees, showPrice, whatsapp, content }: { sarees: Saree[]; showPrice: boolean; whatsapp: string; content: SiteContent }) {
  if (sarees.length === 0) return null;
  return (
    <section aria-labelledby="new-h" className="border-t border-line">
      <div className="mx-auto px-4 pb-24 pt-20 md:px-10 xl:px-20">
        <SectionHeading id="new-h" eyebrow={content.newArrivals.eyebrow} title={content.newArrivals.title} className="mb-10" />
        <ul className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
          {sarees.slice(0, 10).map((s) => (
            <li key={s.code}><SareeCard saree={s} showPrice={showPrice} whatsapp={whatsapp} compact /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
