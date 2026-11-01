import Image from "next/image";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

interface MediaProps {
  tone: string;
  label: string;
  src?: string;
  alt?: string;
  ratio?: "4/5" | "3/4" | "9/16";
  play?: boolean;
  badges?: React.ReactNode;
  className?: string;
  sizes?: string;
}

const RATIO = { "4/5": "aspect-[4/5]", "3/4": "aspect-[3/4]", "9/16": "aspect-[9/16]" } as const;

/**
 * Saree photo, or — until real photos are uploaded — a coloured block with a
 * zari-stripe border and a [bracketed] label so nobody mistakes it for stock.
 */
export function SareeMedia({ tone, label, src, alt = "", ratio = "3/4", play, badges, className, sizes }: MediaProps) {
  return (
    <span
      className={cn("relative block overflow-hidden rounded-2xl", RATIO[ratio], className)}
      style={{ backgroundColor: tone }}
    >
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes ?? "(max-width: 768px) 50vw, 20vw"} className="object-cover" />
      ) : label ? (
        <span className="absolute inset-x-3 bottom-6 font-mono text-[11px] text-cream/90">{label}</span>
      ) : null}
      {badges ? <span className="absolute inset-x-3 top-3 flex flex-wrap gap-1.5">{badges}</span> : null}
      {play ? (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-ivory/95 text-brown-800">
            <Icon name="play" size={20} />
          </span>
        </span>
      ) : null}
      <span className="zari-stripe absolute inset-x-0 bottom-0 h-2.5" />
    </span>
  );
}

export function Badge({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider",
        dark ? "bg-black/40 text-white" : "bg-ivory/95 text-brown-800",
      )}
    >
      {children}
    </span>
  );
}
