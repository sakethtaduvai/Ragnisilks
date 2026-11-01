"use client";

import { useState } from "react";
import { reelEmbedUrl, type Reel } from "@ragni/shared";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";

/**
 * Click-to-play reel. Shows a light placeholder first and loads the Instagram /
 * YouTube iframe only when tapped — keeps pages fast and avoids third-party
 * tracking until the visitor chooses to watch.
 */
export function ReelPlayer({ reel, label, className, priority }: { reel: Reel; label?: string; className?: string; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const embed = reelEmbedUrl(reel);

  return (
    <div className={cn("relative aspect-[9/16] overflow-hidden rounded-2xl", className)} style={{ backgroundColor: reel.tone }}>
      {playing && embed ? (
        <iframe
          src={embed}
          title={label ?? "Ragni Silks reel"}
          className="absolute inset-0 size-full border-0"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"
        />
      ) : (
        <button
          type="button"
          onClick={() => (embed ? setPlaying(true) : window.open(reel.url, "_blank", "noopener"))}
          aria-label={`Play ${label ?? "reel"}`}
          className="absolute inset-0 flex size-full items-center justify-center"
        >
          {reel.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- remote thumbnails vary by platform
            <img src={reel.thumbnailUrl} alt="" className="absolute inset-0 size-full object-cover" loading={priority ? "eager" : "lazy"} />
          ) : (
            <span className="absolute inset-x-4 bottom-8 text-left font-mono text-xs text-cream/90">[Reel thumbnail]</span>
          )}
          <span className="absolute left-3 top-3 flex gap-1.5">
            <Badge dark>{reel.platform === "youtube" ? "YouTube" : "Instagram"}</Badge>
          </span>
          <span className="relative flex size-16 items-center justify-center rounded-full bg-ivory/95 text-brown-800">
            <Icon name="play" size={24} />
          </span>
          <span className="zari-stripe absolute inset-x-0 bottom-0 h-2.5" />
        </button>
      )}
    </div>
  );
}
