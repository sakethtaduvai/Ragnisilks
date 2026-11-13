"use client";

import { useEffect, useRef } from "react";

/** Decorative, locally hosted handloom footage with a readable text-side fade. */
export function HeroVideo({ src, poster, caption }: { src: string; poster?: string; caption: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const sync = () => {
      video.muted = true;
      void video.play().catch(() => undefined);
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pageshow", sync);
    document.addEventListener("pointerdown", sync);
    document.addEventListener("keydown", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", sync);
      document.removeEventListener("pointerdown", sync);
      document.removeEventListener("keydown", sync);
    };
  }, [src]);

  return (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 lg:left-[28%]">
          <video
            ref={ref}
            className="size-full object-cover object-[65%_center] [filter:saturate(.85)_sepia(.12)] lg:object-center"
            style={poster ? { backgroundImage: `url("${poster}")`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(74,31,22,.92),rgba(74,31,22,.65))] lg:bg-[linear-gradient(90deg,#4a1f16_0%,#4a1f16_27%,rgba(74,31,22,.94)_38%,rgba(74,31,22,.55)_53%,rgba(28,11,7,.12)_76%,rgba(28,11,7,.18)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brown-800/90 to-transparent" />
      </div>
      <div className="absolute bottom-6 right-4 z-10 flex items-center gap-4 md:right-10 xl:right-20">
        <span className="hidden font-display text-xl italic text-cream/90 drop-shadow lg:block">{caption}</span>
      </div>
    </>
  );
}
