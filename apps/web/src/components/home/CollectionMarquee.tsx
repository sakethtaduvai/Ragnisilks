import Link from "next/link";
import type { Style } from "@ragni/shared";
import { collectionHref } from "@/lib/url";

export function CollectionMarquee({ styles }: { styles: Style[] }) {
  if (!styles.length) return null;

  return (
    <nav aria-label="Explore saree styles" className="collection-marquee overflow-hidden border-y border-gold/20 bg-brown-950 py-4 text-cream">
      <div className="collection-marquee-track flex w-max">
        {[false, true].map((duplicate) => (
          <div key={String(duplicate)} aria-hidden={duplicate || undefined} className="flex shrink-0 items-center">
            {styles.map((style) => (
              <Link
                key={style.slug}
                tabIndex={duplicate ? -1 : undefined}
                href={collectionHref(style.categorySlug, { style: style.slug })}
                className="flex items-center gap-8 whitespace-nowrap px-4 font-display text-xl tracking-wide transition hover:text-gold sm:px-6 sm:text-2xl"
              >
                <span className="text-xs text-gold" aria-hidden="true">✦</span>
                {style.name}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </nav>
  );
}
