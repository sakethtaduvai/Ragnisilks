"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

/** Show the peacock welcome first, reveal the page, then perch beside the logo. */
export function Peacock() {
  const perch = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<"pending" | "dance" | "done">("pending");
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState<CSSProperties>({});

  useEffect(() => {
    setMounted(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => { if (reduced.matches) setPhase("done"); };
    syncMotion();
    reduced.addEventListener("change", syncMotion);
    const positionDance = () => {
      const target = perch.current?.getBoundingClientRect();
      if (!target) return;
      const size = Math.min(280, window.innerWidth * 0.65);
      const left = (window.innerWidth - size) / 2;
      const top = (window.innerHeight - size) / 2;
      setPosition({
        width: size, height: size, left, top,
        "--peacock-x": `${target.left - left}px`,
        "--peacock-y": `${target.top - top}px`,
        "--peacock-scale": target.width / size,
      } as CSSProperties);
    };
    positionDance();
    window.addEventListener("resize", positionDance);
    window.addEventListener("scroll", positionDance, { passive: true });
    return () => {
      reduced.removeEventListener("change", syncMotion);
      window.removeEventListener("resize", positionDance);
      window.removeEventListener("scroll", positionDance);
    };
  }, []);

  return (
    <>
      {phase !== "done" && (
        <div
          className={`peacock-curtain fixed inset-0 z-50 flex h-dvh w-screen items-center justify-center bg-ivory ${phase === "dance" ? "peacock-curtain-reveal" : ""}`}
          role="status"
          aria-label="Welcome to Ragni Silks"
        >
          {phase === "pending" && (
            <span className="relative block aspect-square w-[65vw] max-w-[280px] overflow-hidden" aria-hidden="true">
              <Image src="/brand/peacock-dance.webp" alt="" width={1152} height={1152} unoptimized priority className="absolute left-0 top-0 h-[300%] w-[300%] max-w-none" />
            </span>
          )}
          <span className="absolute top-[calc(50%+160px)] font-wordmark text-xl tracking-[.16em] text-brown-800 sm:text-2xl">RAGNI SILKS</span>
          <button type="button" onClick={() => setPhase("done")} className="absolute bottom-10 rounded-full border border-line-strong px-5 py-2 text-sm text-brown-800 hover:bg-sand">Skip welcome</button>
        </div>
      )}
      <span className="pointer-events-none relative block aspect-[3/2] w-14 shrink-0 sm:w-16 xl:w-24" aria-hidden="true">
        <span ref={perch} className={`peacock-perch absolute inset-x-0 -bottom-[15%] block aspect-square overflow-hidden ${phase === "done" ? "opacity-100" : "opacity-0"}`}>
          <Image src="/brand/peacock-dance.webp" alt="" width={1152} height={1152} unoptimized priority className="peacock-perched-frame absolute left-0 top-0 h-[300%] w-[300%] max-w-none" />
        </span>
      </span>
      {mounted && phase !== "done" && createPortal(
        <div
          aria-hidden="true"
          className={`peacock-welcome pointer-events-none fixed z-[60] ${phase === "dance" ? "peacock-dancing" : "opacity-0"}`}
          style={position}
          onAnimationEnd={(event) => { if (event.target === event.currentTarget) setPhase("done"); }}
        >
          <div className="peacock-dance-body relative size-full overflow-hidden">
            <Image
              src="/brand/peacock-dance.webp" alt="" width={1152} height={1152} unoptimized priority
              className="peacock-dance-frames absolute left-0 top-0 h-[300%] w-[300%] max-w-none"
              onLoad={() => setPhase((current) => current === "pending" ? "dance" : current)}
              onError={() => setPhase("done")}
            />
          </div>
        </div>, document.body,
      )}
    </>
  );
}
