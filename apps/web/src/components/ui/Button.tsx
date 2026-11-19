import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "gold" | "outline" | "outline-light" | "whatsapp";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brown-800 text-cream hover:bg-brown-700",
  gold: "bg-gold text-ink hover:brightness-95",
  outline: "border border-brown-800 text-brown-800 hover:bg-brown-800 hover:text-cream",
  "outline-light": "border border-cream/55 text-cream hover:bg-cream/10",
  whatsapp: "bg-whatsapp text-white hover:brightness-110",
};

const BASE =
  "shop-button relative inline-flex min-h-11 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-[15px] font-semibold tracking-wide transition";

interface LinkButtonProps {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
}

/** A link styled as a button. External links open in a new tab with safe rel attributes. */
export function LinkButton({ href, variant = "primary", className, children, external }: LinkButtonProps) {
  const cls = cn(BASE, VARIANTS[variant], className);
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(BASE, VARIANTS[variant], className);
}
