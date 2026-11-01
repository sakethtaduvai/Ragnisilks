import Link from "next/link";
import { findStyle, type Reel } from "@ragni/shared";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Placeholder";

/** Reel tile (design: reels grid). Tapping opens the reel viewer, where the enquiry carries this reel. */
export function ReelCard({ reel }: { reel: Reel }) {
  const style = findStyle(reel.styleSlug);
  const href = `/reels/${reel.id}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-[18px] border border-line bg-ivory">
      <Link
        href={href}
        aria-label={`Play ${style ? `${style.name} ` : ""}reel`}
        className="relative block aspect-[9/16]"
        style={{ backgroundColor: reel.tone }}
      >
        {reel.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- remote thumbnails vary by platform
          <img src={reel.thumbnailUrl} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        ) : (
          <span className="absolute inset-x-3.5 bottom-6 font-mono text-xs text-cream/90">[Reel thumbnail]</span>
        )}
        <span className="absolute inset-x-3 top-3 flex justify-between gap-2">
          <Badge dark>{reel.platform === "youtube" ? "YouTube" : "Instagram"}</Badge>
          {style ? <Badge>{style.name}</Badge> : null}
        </span>
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-[60px] items-center justify-center rounded-full bg-ivory/95 text-brown-800">
            <Icon name="play" size={22} />
          </span>
        </span>
        <span className="zari-stripe absolute inset-x-0 bottom-0 h-2.5" />
      </Link>
      <div className="flex flex-col gap-3.5 p-4">
        <p className="text-[15px] leading-snug text-ink">{reel.caption ?? "[Reel caption]"}</p>
        <Link
          href={`${href}#enquire`}
          className="flex min-h-11 items-center justify-center rounded-full bg-brown-800 px-4 text-sm font-semibold text-cream hover:bg-brown-700"
        >
          Enquire about this saree
        </Link>
      </div>
    </article>
  );
}
