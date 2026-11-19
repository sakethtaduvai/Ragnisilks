"use client";

import { BRAND } from "@ragni/shared";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";

export function TempleWelcome() {
  const pathname = usePathname();
  const [finished, setFinished] = useState(pathname !== "/");

  useEffect(() => {
    if (finished) return;
    const timer = window.setTimeout(() => setFinished(true), 4500);
    return () => window.clearTimeout(timer);
  }, [finished]);

  if (finished || pathname !== "/") return null;

  return (
    <div className="temple-welcome" onAnimationEnd={event => {
      if (event.target === event.currentTarget) setFinished(true);
    }}>
      <div className="temple-lockup" role="img" aria-label="Ragni Silks temple logo">
        <div className="temple-mark" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => {
            const top = i === 0 ? 61 : (11 - i) * 61 / 11;
            const bottom = i === 0 ? 0 : 100 - (12 - i) * 61 / 11;
            return <span key={i} className="temple-tier" style={{
              "--top": top + "%", "--bottom": bottom + "%",
              "--delay": (i === 0 ? 0 : 0.62 + (i - 1) * 0.135) + "s",
              "--origin": i % 2 ? "left" : "right",
            } as CSSProperties} />;
          })}
        </div>
        <div className="temple-name" aria-hidden="true">
          <strong className="font-wordmark">RAGNI SILKS</strong>
          <span className="font-telugu" lang="te">{BRAND.teluguName}</span>
        </div>
      </div>
      <button className="temple-skip" type="button" onClick={() => setFinished(true)}>Skip welcome</button>
    </div>
  );
}
