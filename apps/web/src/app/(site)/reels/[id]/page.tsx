import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findStyle, formatIndianPhone } from "@ragni/shared";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { ReelPlayer } from "@/components/reels/ReelPlayer";
import { Icon } from "@/components/ui/Icon";
import { getSaree } from "@/server/services/catalogue.service";
import { getReelWithNeighbours } from "@/server/services/reel.service";
import { getSettings } from "@/server/services/settings.service";

type Props = { params: Promise<{ id: string }> };

const SAFE_ID = /^[A-Za-z0-9._-]{1,80}$/;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!SAFE_ID.test(id)) return {};
  const found = await getReelWithNeighbours(id);
  if (!found) return {};
  const style = findStyle(found.reel.styleSlug);
  return { title: `${style?.name ?? "Pattu saree"} reel`, description: found.reel.caption };
}

/** Reel viewer (design: "Reel viewer + Enquiry"): video left, enquiry right, previous / next. */
export default async function ReelViewerPage({ params }: Props) {
  const { id } = await params;
  if (!SAFE_ID.test(id)) notFound();
  const found = await getReelWithNeighbours(id);
  if (!found) notFound();

  const { reel, prev, next, index, total } = found;
  const [settings, saree] = await Promise.all([
    getSettings(),
    reel.sareeCode ? getSaree(reel.sareeCode) : Promise.resolve(null),
  ]);
  const style = findStyle(reel.styleSlug ?? saree?.styleSlug);
  const navBtn = "flex size-[52px] items-center justify-center rounded-full border border-cream/30 text-cream hover:bg-cream/10";

  return (
    <section aria-label="Reel viewer" className="bg-brown-950 text-cream">
      <div className="mx-auto flex flex-wrap items-center justify-center gap-10 px-4 py-12 md:px-10 xl:px-20 lg:gap-14">
        {/* Previous / next */}
        <nav aria-label="Reels" className="order-2 flex items-center gap-3.5 lg:order-1 lg:flex-col">
          <Link href={`/reels/${prev.id}`} aria-label="Previous reel" className={navBtn}>
            <Icon name="chevronLeft" className="lg:rotate-90" />
          </Link>
          <span className="text-[13px] tracking-wide text-cream-quiet">{index + 1} / {total}</span>
          <Link href={`/reels/${next.id}`} aria-label="Next reel" className={navBtn}>
            <Icon name="chevronRight" className="lg:rotate-90" />
          </Link>
        </nav>

        {/* Video */}
        <div className="order-1 w-full max-w-[432px] lg:order-2">
          <ReelPlayer reel={reel} label={`${style?.name ?? "saree"} reel`} className="rounded-3xl border border-cream/20" direct priority />
        </div>

        {/* Enquiry panel */}
        <div className="order-3 flex w-full max-w-[460px] flex-col gap-6">
          <div>
            <div className="flex flex-wrap gap-2">
              {style ? (
                <span className="rounded-full bg-gold px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink">{style.name}</span>
              ) : null}
              <span className="rounded-full border border-cream/35 px-3 py-1.5 text-xs uppercase tracking-wider">
                {reel.platform === "youtube" ? "YouTube" : "Instagram"}
              </span>
            </div>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-[44px]">
              {saree?.name ?? "The saree in this reel"}
            </h1>
            {reel.caption ? <p className="mt-2 text-[15px] leading-relaxed text-cream-quiet">{reel.caption}</p> : null}
            {saree ? (
              <Link href={`/sarees/${saree.code}`} className="mt-3 inline-block text-[15px] font-semibold text-gold hover:text-cream">
                View saree details →
              </Link>
            ) : null}
          </div>

          <div id="enquire" className="scroll-mt-28 text-ink">
            <EnquiryForm whatsapp={settings.whatsapp} sareeCode={saree?.code} sareeName={saree?.name} reelUrl={reel.url} />
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-cream-quiet">
            <a href={`tel:${settings.phone}`} className="hover:text-cream">Call {formatIndianPhone(settings.phone)}</a>
            <a href={settings.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cream">Visit store, KPHB</a>
          </div>
        </div>
      </div>
    </section>
  );
}
