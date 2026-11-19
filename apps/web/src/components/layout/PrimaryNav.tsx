"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function PrimaryNav({ items }: { items: { label: string; href: string }[] }) {
  const pathname = usePathname();
  return <nav aria-label="Primary" className="hidden gap-4 text-[15px] font-medium lg:flex xl:gap-8">{items.map((item) => {
    const active = !item.href.includes("#") && (pathname === item.href || pathname.startsWith(`${item.href}/`));
    return <Link key={item.label} href={item.href} aria-current={active ? "page" : undefined} className={`nav-link relative whitespace-nowrap py-2.5 ${active ? "text-gold-text" : "text-ink hover:text-gold-text"}`}>{item.label}</Link>;
  })}</nav>;
}
