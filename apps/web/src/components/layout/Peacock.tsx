"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { Logo } from "./Logo";

const BODY = "/brand/peacock-body-v2.webp";
const FEATHER = "/brand/peacock-feather-v2.webp";

/** Individually articulated feathers keep the dance fluid instead of swapping poses. */
function PeacockArtwork() {
  return (
    <div className="peacock-art relative size-full" aria-hidden="true">
      <div className="peacock-tail absolute inset-0">
        {Array.from({ length: 29 }, (_, i) => (
          <span key={`outer-${i}`} className="peacock-plume" style={{ "--fan-angle": `${-82 + i * 164 / 28}deg`, "--flutter-delay": `${i * -0.075}s` } as CSSProperties} />
        ))}
        {Array.from({ length: 19 }, (_, i) => (
          <span key={`inner-${i}`} className="peacock-plume peacock-plume-inner" style={{ "--fan-angle": `${-86 + i * 172 / 18}deg`, "--flutter-delay": `${i * -0.09}s` } as CSSProperties} />
        ))}
      </div>
      <Image src={BODY} alt="" width={427} height={640} unoptimized priority className="peacock-body absolute bottom-[5%] left-[35%] z-10 h-auto w-[30%]" />
    </div>
  );
}

/** A centred peacock welcome that fades away before the storefront is shown. */
export function Peacock() {
  const [phase, setPhase] = useState<"pending" | "dance" | "done">("pending");
  const [position, setPosition] = useState<CSSProperties>({});

  useEffect(() => {
    let disposed = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => { if (reduced.matches) setPhase("done"); };
    syncMotion();
    reduced.addEventListener("change", syncMotion);
    const positionDance = () => {
      const size = Math.min(360, window.innerWidth * 0.65, window.innerHeight * 0.52);
      const left = (window.innerWidth - size) / 2;
      const top = (window.innerHeight - size) / 2 - size * .08;
      setPosition({ width: size, height: size, left, top });
    };
    positionDance();
    const load = (src: string) => new Promise<void>((resolve, reject) => {
      const image = new window.Image();
      image.onload = () => resolve();
      image.onerror = reject;
      image.src = src;
    });
    Promise.all([load(BODY), load(FEATHER)]).then(() => {
      if (!disposed && !reduced.matches) setPhase((current) => current === "pending" ? "dance" : current);
    }).catch(() => { if (!disposed) setPhase("done"); });
    // Never leave the visitor behind a loading screen if an asset stalls.
    const timeout = window.setTimeout(() => { if (!disposed) setPhase((current) => current === "pending" ? "done" : current); }, 8000);
    window.addEventListener("resize", positionDance);
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      reduced.removeEventListener("change", syncMotion);
      window.removeEventListener("resize", positionDance);
    };
  }, []);

  return (
    <>
      {phase !== "done" && (
        <div
          className={`peacock-curtain peacock-silk-stage fixed inset-0 z-50 flex h-dvh w-screen items-center justify-center overflow-hidden ${phase === "dance" ? "peacock-curtain-reveal" : ""}`}
          role="status"
          aria-label="Welcome to Ragni Silks"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && event.animationName === "peacock-reveal-page") setPhase("done");
          }}
        >
          <div className="launch-silk pointer-events-none absolute -inset-[20%]" aria-hidden="true" />
          <div className="launch-weave pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="launch-zari launch-zari-left pointer-events-none absolute inset-y-0 left-5 sm:left-10" aria-hidden="true" />
          <div className="launch-zari launch-zari-right pointer-events-none absolute inset-y-0 right-5 sm:right-10" aria-hidden="true" />
          {phase === "pending" && <div className="peacock-pending-art relative aspect-square w-[65vw] max-w-[360px]"><PeacockArtwork /></div>}
          {phase === "dance" && (
            <div aria-hidden="true" className="peacock-welcome peacock-dancing pointer-events-none fixed z-[60]" style={position}>
              <PeacockArtwork />
            </div>
          )}
          <div className="peacock-welcome-logo absolute left-1/2 top-[calc(50%+min(27vw,170px))] -translate-x-1/2">
            <div className={`welcome-logo-motion ${phase === "dance" ? "welcome-logo-enter" : ""}`}>
              <Logo light className="whitespace-nowrap" />
              <span className="welcome-logo-thread mx-auto mt-5 block h-px w-24 bg-gold/60" aria-hidden="true" />
            </div>
          </div>
          <button type="button" onClick={() => setPhase("done")} className="absolute bottom-10 rounded-full border border-gold/30 bg-brown-950/20 px-5 py-2 text-sm text-cream/80 backdrop-blur-sm transition hover:border-gold/70 hover:text-cream">Skip welcome</button>
        </div>
      )}
    </>
  );
}
