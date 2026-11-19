"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Look = { image: string; name: string; href: string; alt: string };

export function SilkLookbook({ looks }: { looks: Look[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [focused, setFocused] = useState(false);
  const current = index % looks.length;
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    function sync() {
      clearInterval(timer);
      if (looks.length > 1 && !document.hidden && !motion.matches && !paused && !engaged && !focused)
        timer = setInterval(() => setIndex(i => (i + 1) % looks.length), 5500);
    }
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [looks.length, paused, engaged, focused]);
  const look = looks[current]!;
  return (
    <div className="silk-lookbook" onMouseEnter={() => setEngaged(true)} onMouseLeave={() => setEngaged(false)}
      onFocusCapture={() => setFocused(true)} onBlurCapture={e => setFocused(e.currentTarget.contains(e.relatedTarget))}>
      {looks.map((item, i) => (
        <div className="silk-frame" data-active={i === current} key={item.href} aria-hidden={i !== current}>
          <Image fill src={item.image} alt={item.alt} sizes="(min-width: 800px) 52vw, 100vw" preload={i === 0} />
        </div>
      ))}
      <div className="silk-caption">
        <Link href={look.href} className="font-display">{look.name} ↗</Link>
        {looks.length > 1 && <div className="flex items-center gap-1">
          {looks.map((item, i) => <button key={item.href} aria-label={`Show ${item.name}`} aria-pressed={i === current}
            onClick={() => setIndex(i)} className="silk-selector"><span /></button>)}
          <button className="silk-play" aria-label={paused ? "Resume slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>{paused ? "▶" : "Ⅱ"}</button>
        </div>}
      </div>
    </div>
  );
}
