"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "article" }) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState("initial");
  useEffect(() => {
    const element = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || !window.IntersectionObserver || reduced.matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { setState("visible"); observer.disconnect(); }
    }, { threshold: .08, rootMargin: "0px 0px -24px 0px" });
    setState("waiting");
    observer.observe(element);
    const sync = () => { if (reduced.matches) { setState("visible"); observer.disconnect(); } };
    reduced.addEventListener("change", sync);
    return () => { observer.disconnect(); reduced.removeEventListener("change", sync); };
  }, []);
  return <Tag ref={(element) => { ref.current = element; }} className={className} data-reveal={state}>{children}</Tag>;
}
