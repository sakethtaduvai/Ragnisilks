"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";

export function MobileMenu({ items, ctaLabel }: { items: { href: string; label: string }[]; ctaLabel: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 items-center justify-center text-brown-800"
      >
        <Icon name={open ? "close" : "menu"} size={24} />
      </button>
      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="absolute inset-x-0 top-full border-b border-line bg-ivory px-4 pb-6 shadow-lg">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="block border-b border-line py-4 text-lg font-medium text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/enquire" className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-brown-800 font-semibold text-cream">
            {ctaLabel}
          </Link>
        </nav>
      ) : null}
    </div>
  );
}
