import Link from "next/link";
import { findStyle, type Reel } from "@ragni/shared";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Placeholder";
import { ReelPlayer } from "./ReelPlayer";
import { Reveal } from "@/components/ui/Reveal";

/** Reel tile (design: reels grid). Tapping opens the reel viewer, where the enquiry carries this reel. */
export function ReelCard({ reel }: { reel: Reel }) {
  const style = findStyle(reel.styleSlug);
  const href = `/reels/${reel.id}`;

  return (
    <Reveal as="article" className="reel-card flex h-full flex-col overflow-hidden rounded-[20px] border border-line-strong/60 bg-ivory p-1">
      <ReelPlayer reel={reel} label={`${style?.name ?? "saree"} reel`} direct className="rounded-[16px]" />
      <div className="flex flex-col gap-3.5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          {style ? <Badge>{style.name}</Badge> : <span>Ragni Silks</span>}
          <a href={reel.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-brown-800">
            <Icon name={reel.platform === "instagram" ? "instagram" : "youtube"} size={14} />
            {reel.platform === "instagram" ? "Instagram" : "YouTube"} ↗
          </a>
        </div>
        <p className="text-[15px] leading-snug text-ink">{reel.caption ?? (reel.sareeCode ? `Saree ${reel.sareeCode}` : "Watch the reel")}</p>
        <Link
          href={`${href}#enquire`}
          className="flex min-h-11 items-center justify-center rounded-full bg-brown-800 px-4 text-sm font-semibold text-cream hover:bg-brown-700"
        >
          Enquire about this saree
        </Link>
      </div>
    </Reveal>
  );
}
