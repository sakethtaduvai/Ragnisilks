import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FABRIC_LABEL,
  OCCASION_LABEL,
  ZARI_LABEL,
  findCategory,
  findStyle,
} from "@ragni/shared";
import { SareeCard } from "@/components/catalogue/SareeCard";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { ReelCard } from "@/components/reels/ReelCard";
import { SareeGallery } from "@/components/saree/SareeGallery";
import { AddToCart } from "@/components/cart/CartControls";
import { collectionHref } from "@/lib/url";
import { getCategories, getRelated, getSaree } from "@/server/services/catalogue.service";
import { getReelsForSaree } from "@/server/services/reel.service";
import { getSettings } from "@/server/services/settings.service";

type Props = { params: Promise<{ code: string }> };

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const saree = await getSaree((await params).code);
  if (!saree) return {};
  const style = findStyle(saree.styleSlug);
  return {
    title: `${saree.name} (${saree.code})`,
    description: `${style?.name ?? ""} ${FABRIC_LABEL[saree.fabric]} with ${ZARI_LABEL[saree.zari]}. Enquire on WhatsApp — Ragni Silks, KPHB Hyderabad.`.trim(),
    openGraph: saree.images[0] ? { images: [saree.images[0].url] } : undefined,
  };
}

export default async function SareePage({ params }: Props) {
  const { code } = await params;
  const saree = await getSaree(code);
  if (!saree || saree.stock === "sold") notFound();

  const [settings, categories, reels, related] = await Promise.all([
    getSettings(),
    getCategories(),
    getReelsForSaree(saree.code),
    getRelated(saree),
  ]);
  const category = findCategory(saree.categorySlug, categories);
  const style = findStyle(saree.styleSlug);

  const specs: [string, string][] = [
    ["Weave", [category?.name, style?.name].filter(Boolean).join(" › ")],
    ["Fabric", FABRIC_LABEL[saree.fabric]],
    ["Zari", ZARI_LABEL[saree.zari]],
    ["Colours", saree.colours.join(" · ")],
    ["Length", [saree.length, saree.blouse].filter(Boolean).join(" + ")],
    ["Occasion", saree.occasions.map((o) => OCCASION_LABEL[o]).join(", ")],
    ["Saree code", saree.code],
  ];

  return (
    <>
      <div className="mx-auto px-4 pt-6 md:px-10 xl:px-20">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          {category ? <Link href={collectionHref(category.slug)}>{category.name}</Link> : null}
          {style && category ? (
            <>
              <span aria-hidden="true">/</span>
              <Link href={collectionHref(category.slug, { style: style.slug })}>{style.name}</Link>
            </>
          ) : null}
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink">{saree.code}</span>
        </nav>
      </div>

      <section aria-label="Saree" className="mx-auto flex flex-wrap items-start gap-14 px-4 pb-24 pt-8 md:px-10 xl:px-20">
        <div className="min-w-0 flex-[999_1_560px]">
          <SareeGallery saree={saree} reels={reels} />
        </div>

        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-7">
          <div>
            <p className="eyebrow text-gold-text">{style?.name ?? category?.name}</p>
            <h1 className="mt-2.5 font-display text-5xl font-semibold leading-tight text-brown-800">{saree.name}</h1>
            <p className="mt-2 text-[15px] text-muted">Code: {saree.code}</p>
            <p className="mt-4 text-2xl font-semibold">
              {settings.showPrices && saree.price ? inr.format(saree.price) : <span className="text-lg text-gold-text">Price on enquiry</span>}
            </p>
            {saree.stock === "reserved" ? (
              <p className="mt-2 inline-block rounded-full bg-sand px-3 py-1 text-sm font-medium">Reserved — enquire for similar pieces</p>
            ) : null}
          </div>

          <AddToCart saree={saree} showPrice={settings.showPrices} />
          <div id="enquire" className="scroll-mt-28">
            <EnquiryForm whatsapp={settings.whatsapp} sareeCode={saree.code} sareeName={saree.name} reelUrl={reels[0]?.url} className="border border-line shadow-lg" />
          </div>

          <div>
            <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-gold-text">Saree details</h2>
            <dl className="grid grid-cols-[minmax(120px,160px)_1fr] border-t border-line text-[15px]">
              {specs.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="border-b border-line py-3 text-muted">{k}</dt>
                  <dd className="border-b border-line py-3">{v || "—"}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {reels.length > 0 ? (
        <section aria-labelledby="vid-h" className="bg-sand">
          <div className="mx-auto px-4 py-20 md:px-10 xl:px-20">
            <h2 id="vid-h" className="mb-8 font-display text-4xl font-semibold text-brown-800">Watch this saree</h2>
            <ul className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {reels.map((r) => <li key={r.id}><ReelCard reel={r} /></li>)}
            </ul>
          </div>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section aria-labelledby="rel-h" className="mx-auto px-4 py-20 md:px-10 xl:px-20">
          <h2 id="rel-h" className="mb-8 font-display text-4xl font-semibold text-brown-800">You may also like</h2>
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {related.map((s) => (
              <li key={s.code}><SareeCard saree={s} showPrice={settings.showPrices} whatsapp={settings.whatsapp} compact /></li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
