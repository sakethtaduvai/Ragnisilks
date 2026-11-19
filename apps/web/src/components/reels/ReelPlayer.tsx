"use client";

import { useEffect, useRef, useState } from "react";
import { reelEmbedUrl, type Reel } from "@ragni/shared";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";

/**
 * Direct mode shows the platform player immediately, without a thumbnail gate.
 * Embeds start paused; their own controls handle playback. Other placements can
 * retain the lightweight click-to-load preview.
 */
export function ReelPlayer({ reel, label, className, priority, direct = false }: { reel: Reel; label?: string; className?: string; priority?: boolean; direct?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [replay, setReplay] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !("IntersectionObserver" in window)) return;
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) void video.play().catch(() => undefined);
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = (entry?.intersectionRatio ?? 0) >= 0.4;
      sync();
    }, { threshold: 0.4 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [reel.videoUrl]);
  const embed = reelEmbedUrl(reel);
  const instagramVideoOnly = !reel.videoUrl && direct && reel.platform === "instagram" && Boolean(embed);

  return (
    <div className={cn("relative overflow-hidden rounded-2xl", instagramVideoOnly ? "aspect-[4/5]" : "aspect-[9/16]", className)} style={{ backgroundColor: reel.tone }}>
      {reel.videoUrl ? (
        <video
          key={reel.videoUrl}
          ref={videoRef}
          muted
          src={reel.videoUrl}
          aria-label={label ?? "Ragni Silks reel"}
          className="absolute inset-0 size-full bg-black object-contain"
          controls
          loop
          playsInline
          preload="metadata"
        />
      ) : (direct || playing) && embed ? (
        <iframe
          key={`${reel.id}-${replay}`}
          src={embed}
          title={label ?? "Ragni Silks reel"}
          // Instagram owns the iframe UI. Clip its header and social footer
          // outside this media-only window, without changing the embed content.
          className={instagramVideoOnly ? "absolute -top-[54px] left-0 h-[calc(100%+320px)] w-full border-0" : "absolute inset-0 size-full border-0"}
          scrolling={instagramVideoOnly ? "no" : undefined}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          loading={priority ? "eager" : "lazy"}
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation"
        />
      ) : direct ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center text-cream">
          <Icon name={reel.platform === "instagram" ? "instagram" : "youtube"} size={28} />
          <p>Watch this reel on {reel.platform === "instagram" ? "Instagram" : "YouTube"}</p>
          <a href={reel.url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-cream/50 px-5 py-2 text-sm font-medium hover:bg-cream/10">Open reel ↗</a>
        </div>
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
          ) : null}
          <span className="absolute left-3 top-3 flex gap-1.5">
            <Badge dark>{reel.platform === "youtube" ? "YouTube" : "Instagram"}</Badge>
          </span>
          <span className="relative flex size-16 items-center justify-center rounded-full bg-ivory/95 text-brown-800">
            <Icon name="play" size={24} />
          </span>
          <span className="zari-stripe absolute inset-x-0 bottom-0 h-2.5" />
        </button>
      )}
      {instagramVideoOnly && (
        <button
          type="button"
          onClick={() => setReplay((count) => count + 1)}
          aria-label="Reload this reel to play again on this website"
          className="absolute bottom-3 right-3 z-10 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/35 bg-brown-950/85 px-4 text-sm font-medium text-cream shadow-sm transition hover:bg-brown-800"
        >
          <span aria-hidden="true" className="text-lg">↻</span> Replay here
        </button>
      )}
    </div>
  );
}

