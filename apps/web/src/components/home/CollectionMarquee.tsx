import Link from "next/link";
import type { Category } from "@ragni/shared";

export function CollectionMarquee({ categories }: { categories: Category[] }) {
  if (!categories.length) return null;
  return <div className="collection-marquee overflow-hidden border-y border-gold/20 bg-brown-950 py-4 text-cream" aria-label="Explore our saree collections"><div className="collection-marquee-track flex w-max">{[0, 1].map((copy) => <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center">{categories.map(c => <Link key={c.slug} tabIndex={copy === 1 ? -1 : undefined} href={`/collections/${c.slug}`} className="flex items-center gap-8 whitespace-nowrap px-4 font-display text-xl tracking-wide transition hover:text-gold sm:px-6 sm:text-2xl"><span className="text-xs text-gold" aria-hidden="true">✦</span>{c.name}</Link>)}</div>)}</div></div>;
}
