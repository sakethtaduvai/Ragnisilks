import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@ragni/shared";
import { cn } from "@/lib/cn";

/** Gopuram mark + RAGNI SILKS wordmark + Telugu name, matching the shop's logo. */
export function Logo({ light, compact, className }: { light?: boolean; compact?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label={`${BRAND.name} home`} className={cn("flex items-end gap-3", className)}>
      <Image
        src={light ? "/brand/mark-cream.png" : "/brand/mark-brown.png"}
        alt=""
        width={52}
        height={50}
        className={compact ? "h-10 w-auto" : "h-[52px] w-auto"}
        priority
      />
      <span className="flex flex-col">
        <span
          className={cn(
            "font-wordmark font-bold leading-none tracking-[0.08em]",
            compact ? "text-xl" : "text-[28px]",
            light ? "text-cream" : "text-brown-800",
          )}
        >
          RAGNI SILKS
        </span>
        <span
          lang="te"
          className={cn("mt-1 self-end font-telugu text-xs", light ? "text-gold" : "text-gold-text")}
        >
          {BRAND.teluguName}
        </span>
      </span>
    </Link>
  );
}
