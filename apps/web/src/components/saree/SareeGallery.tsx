"use client";

import { useState } from "react";
import type { Reel, Saree } from "@ragni/shared";
import { Icon } from "@/components/ui/Icon";
import { SareeMedia } from "@/components/ui/Placeholder";
import { ReelPlayer } from "@/components/reels/ReelPlayer";
import { cn } from "@/lib/cn";

type Item = { kind: "reel"; reel: Reel } | { kind: "image"; url?: string; alt: string; label: string };

/** Thumbnail rail + main view. The saree's reel comes first, then its photos. */
export function SareeGallery({ saree, reels }: { saree: Saree; reels: Reel[] }) {
  const items: Item[] = [
    ...reels.slice(0, 2).map((reel) => ({ kind: "reel" as const, reel })),
    ...(saree.images.length > 0
      ? saree.images.map((img) => ({ kind: "image" as const, url: img.url, alt: img.alt, label: img.kind ?? "photo" }))
      : ["full drape", "pallu", "border & zari close-up", "blouse piece"].map((label) => ({
          kind: "image" as const,
          alt: "",
          label,
        }))),
  ];
  const [index, setIndex] = useState(0);
  const current = items[index] ?? items[0];

  return (
    <div className="flex gap-4">
      <div role="group" aria-label="Saree media" className="flex w-[84px] flex-none flex-col gap-3">
        {items.map((item, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={item.kind === "reel" ? "Play reel of this saree" : `Photo: ${item.label}`}
            aria-pressed={i === index}
            className={cn(
              "relative h-[105px] w-[84px] overflow-hidden rounded-xl border-2",
              i === index ? "border-brown-800" : "border-transparent",
            )}
            style={{ backgroundColor: saree.tone }}
          >
            {item.kind === "reel" ? (
              <span className="absolute inset-0 flex items-center justify-center text-white"><Icon name="play" size={22} /></span>
            ) : null}
          </button>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        {current?.kind === "reel" ? (
          <ReelPlayer reel={current.reel} label="reel of this saree" className="mx-auto max-h-[720px]" priority />
        ) : (
          <SareeMedia
            tone={saree.tone}
            ratio="4/5"
            src={current?.url}
            alt={current?.alt}
            label={`[Photo: ${current?.label ?? "saree"}]`}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        )}
      </div>
    </div>
  );
}
