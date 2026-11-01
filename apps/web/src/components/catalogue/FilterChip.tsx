import Link from "next/link";
import { cn } from "@/lib/cn";

/** Filter options are links, so filtering works without JavaScript and each view has a shareable URL. */
export function FilterChip({
  href,
  active,
  children,
  tone = "light",
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn(
        "inline-flex min-h-11 flex-none items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium transition",
        tone === "dark"
          ? active
            ? "border-gold bg-gold font-semibold text-ink"
            : "border-cream/35 text-cream hover:border-cream"
          : active
            ? "border-brown-800 bg-brown-800 text-cream"
            : "border-line-strong bg-white text-brown-800 hover:border-brown-800",
      )}
    >
      {children}
    </Link>
  );
}
