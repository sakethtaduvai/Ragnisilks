import Link from "next/link";
import {
  FABRIC_LABEL,
  ZARI_LABEL,
  enquiryMessage,
  findStyle,
  whatsappUrl,
  type Saree,
} from "@ragni/shared";
import { siteUrl } from "@/lib/env";
import { Icon } from "@/components/ui/Icon";
import { Badge, SareeMedia } from "@/components/ui/Placeholder";
import { AddToCart } from "@/components/cart/CartControls";
import { Reveal } from "@/components/ui/Reveal";

interface Props {
  saree: Saree;
  showPrice: boolean;
  whatsapp: string;
  view?: "photos" | "reels";
  compact?: boolean;
}

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function SareeCard({ saree, showPrice, whatsapp, view = "photos", compact }: Props) {
  const style = findStyle(saree.styleSlug);
  const typeLabel = style?.name ?? FABRIC_LABEL[saree.fabric];
  const href = `/sarees/${saree.code}`;
  const reels = view === "reels";

  return (
    <Reveal as="article" className="saree-card flex h-full flex-col gap-3">
      <Link href={href} aria-label={`View saree ${saree.code}: ${typeLabel}`}>
        <SareeMedia
          tone={saree.tone}
          label=""
          src={reels ? undefined : saree.images[0]?.url}
          alt={saree.images[0]?.alt || `${saree.name} — ${typeLabel}`}
          ratio={reels ? "9/16" : "3/4"}
          play={reels}
          badges={
            <>
              <Badge>{typeLabel}</Badge>
              {saree.stock === "reserved" ? <Badge dark>Reserved</Badge> : null}
            </>
          }
        />
      </Link>
      <div className="flex flex-col gap-0.5">
        <h3 className="font-display text-[22px] font-semibold leading-tight text-brown-800">
          <Link href={href}>{saree.name}</Link>
        </h3>
        <span className="text-[13px] text-muted">
          {FABRIC_LABEL[saree.fabric]} · {ZARI_LABEL[saree.zari]}
        </span>
        {showPrice && saree.price ? (
          <span className="mt-1 text-base font-semibold text-ink">{inr.format(saree.price)}</span>
        ) : (
          <span className="mt-1 text-sm font-medium text-gold-text">Price on enquiry</span>
        )}
      </div>
      <div className="mt-auto pt-1"><AddToCart saree={saree} showPrice={showPrice} /></div>
      {compact ? null : (
        <div className="flex gap-2">
          <Link
            href={href}
            className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-brown-800 px-3 text-sm font-semibold text-cream hover:bg-brown-700"
          >
            Enquire
          </Link>
          <a
            href={whatsappUrl(whatsapp, enquiryMessage({ sareeName: saree.name, sareeCode: saree.code, pageUrl: `${siteUrl}/sarees/${saree.code}` }))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about saree ${saree.code} on WhatsApp`}
            className="flex size-11 flex-none items-center justify-center rounded-full border border-line-strong text-whatsapp"
          >
            <Icon name="chat" />
          </a>
        </div>
      )}
    </Reveal>
  );
}
