import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FABRICS, FABRIC_LABEL, ZARIS, ZARI_LABEL, findCategory, whatsappUrl } from "@ragni/shared";
import { FilterChip } from "@/components/catalogue/FilterChip";
import { Pagination } from "@/components/catalogue/Pagination";
import { SareeCard } from "@/components/catalogue/SareeCard";
import { StyleTiles } from "@/components/catalogue/StyleTiles";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { collectionHref, parseCollectionParams } from "@/lib/url";
import { getCategories, getSarees, getStyles } from "@/server/services/catalogue.service";
import { getSettings } from "@/server/services/settings.service";

type Props = {
  params: Promise<{ category: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const q = parseCollectionParams(await searchParams);
  const category = findCategory(slug, await getCategories());
  if (!category) return {};
  const style = (await getStyles(slug)).find((s) => s.slug === q.style);
  const title = style ? `${style.name} — ${category.name}` : category.name;
  return {
    title,
    description: style?.blurb ?? category.blurb,
    alternates: { canonical: collectionHref(slug, { style: style?.slug }) },
  };
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { category: slug } = await params;
  const q = parseCollectionParams(await searchParams);

  const categories = await getCategories();
  const category = findCategory(slug, categories);
  if (!category) notFound();

  const [styles, settings] = await Promise.all([getStyles(slug), getSettings()]);
  const style = styles.find((s) => s.slug === q.style);
  const result = await getSarees({ category: slug, style: style?.slug, fabric: q.fabric, zari: q.zari, page: q.page ?? 1 });

  const title = style ? style.name : category.name;
  const blurb = style ? style.blurb : category.blurb;
  const base = { style: style?.slug, fabric: q.fabric, zari: q.zari, view: q.view };
  const start = (result.page - 1) * result.pageSize + 1;
  const end = start + result.items.length - 1;

  return (
    <>
      {/* Category hero */}
      <section aria-labelledby="cat-h" className="relative overflow-hidden bg-brown-800 text-cream">
        <Image src="/brand/mark-cream.png" alt="" width={280} height={268} className="pointer-events-none absolute right-10 top-6 opacity-[0.07]" />
        <div className="relative mx-auto px-4 pb-12 pt-7 md:px-10 xl:px-20">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-cream-quiet">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href={collectionHref(slug)}>{category.name}</Link>
            {style ? (
              <>
                <span aria-hidden="true">/</span>
                <span aria-current="page" className="text-gold">{style.name}</span>
              </>
            ) : null}
          </nav>
          <div className="mt-9 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              {style ? <p className="eyebrow mb-2.5 text-gold">{category.name}</p> : null}
              <h1 id="cat-h" className="font-display text-5xl font-semibold leading-none md:text-[68px]">{title}</h1>
              <p className="mt-4 text-lg leading-relaxed text-cream-muted">{blurb}</p>
            </div>
            <LinkButton href={`/reels${style ? `?style=${style.slug}` : ""}`} variant="outline-light">
              <Icon name="play" size={18} /> Watch {title} reels
            </LinkButton>
          </div>
        </div>
        <div className="relative border-t border-cream/15">
          <nav aria-label="Pattu categories" className="mx-auto flex gap-2.5 overflow-x-auto px-4 py-3.5 md:px-10 xl:px-20">
            {categories.map((c) => (
              <FilterChip key={c.slug} href={collectionHref(c.slug)} active={c.slug === slug} tone="dark">
                {c.name}
              </FilterChip>
            ))}
          </nav>
        </div>
      </section>

      {category.hasStyles && styles.length > 0 ? (
        <StyleTiles categorySlug={slug} categoryName={category.name} styles={styles} active={style?.slug} />
      ) : null}

      <div className="mx-auto px-4 pb-24 pt-9 md:px-10 xl:px-20">
        {/* Filter bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-b border-line pb-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div role="group" aria-label="Fabric" className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-text">Fabric</span>
              <FilterChip href={collectionHref(slug, { ...base, fabric: undefined })} active={!q.fabric}>All</FilterChip>
              {FABRICS.map((f) => (
                <FilterChip key={f} href={collectionHref(slug, { ...base, fabric: f })} active={q.fabric === f}>
                  {FABRIC_LABEL[f]}
                </FilterChip>
              ))}
            </div>
            <div role="group" aria-label="Zari" className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-text">Zari</span>
              <FilterChip href={collectionHref(slug, { ...base, zari: undefined })} active={!q.zari}>All</FilterChip>
              {ZARIS.map((z) => (
                <FilterChip key={z} href={collectionHref(slug, { ...base, zari: z })} active={q.zari === z}>
                  {ZARI_LABEL[z]}
                </FilterChip>
              ))}
            </div>
          </div>
          <div role="group" aria-label="View as" className="flex rounded-full border border-line-strong p-1">
            <FilterChip href={collectionHref(slug, { ...base, view: "photos" })} active={q.view !== "reels"}>Photos</FilterChip>
            <FilterChip href={collectionHref(slug, { ...base, view: "reels" })} active={q.view === "reels"}>Reels</FilterChip>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold text-brown-800">{title}</h2>
          <p role="status" className="text-[15px] text-muted">
            {result.total === 0 ? "No sarees" : <>Showing <strong className="text-ink">{start}–{end}</strong> of {result.total} sarees</>}
          </p>
        </div>

        {result.items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-line-strong px-6 py-16 text-center">
            <p className="font-display text-3xl font-semibold text-brown-800">No sarees match these filters</p>
            <p className="mb-5 mt-2 text-muted">Clear a filter, or tell us what you&apos;re looking for.</p>
            <LinkButton href={collectionHref(slug, { style: style?.slug })}>Clear filters</LinkButton>
          </div>
        ) : (
          // 10 sarees per page: 5 columns x 2 rows on desktop.
          <ul className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 lg:grid-cols-5">
            {result.items.map((saree) => (
              <li key={saree.code}>
                <SareeCard saree={saree} showPrice={settings.showPrices} whatsapp={settings.whatsapp} view={q.view} />
              </li>
            ))}
          </ul>
        )}

        <Pagination page={result.page} totalPages={result.totalPages} hrefFor={(p) => collectionHref(slug, { ...base, page: p })} />
      </div>

      <section aria-label="Need help" className="border-t border-line bg-sand">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-6 px-4 py-16 md:px-10 xl:px-20">
          <div>
            <p className="font-display text-3xl font-semibold text-brown-800">Can&apos;t find your colour?</p>
            <p className="mt-1.5 text-muted">Many pieces are in-store only. Tell us what you need and we&apos;ll send photos and reels.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkButton href={whatsappUrl(settings.whatsapp)} variant="whatsapp">WhatsApp us</LinkButton>
            <LinkButton href="/enquire" variant="outline">Send an enquiry</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
