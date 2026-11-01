import Link from "next/link";
import type { Style } from "@ragni/shared";
import { cn } from "@/lib/cn";
import { collectionHref } from "@/lib/url";

/** "Shop Kanchipuram by style" — round swatch tiles for each sub-style. */
export function StyleTiles({
  categorySlug,
  categoryName,
  styles,
  active,
}: {
  categorySlug: string;
  categoryName: string;
  styles: Style[];
  active?: string;
}) {
  const tiles = [{ slug: undefined, name: `All ${categoryName.replace(" Pattu", "")}`, tone: "#4A1F16" }, ...styles];
  return (
    <section aria-labelledby="styles-h" className="border-b border-line bg-sand">
      <div className="mx-auto px-4 py-8 md:px-10 xl:px-20">
        <h2 id="styles-h" className="mb-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-gold-text">
          Shop {categoryName} by style
        </h2>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {tiles.map((t) => {
            const on = t.slug === active;
            return (
              <li key={t.slug ?? "all"}>
                <Link
                  href={collectionHref(categorySlug, { style: t.slug })}
                  scroll={false}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "flex h-full flex-col items-center gap-2.5 rounded-2xl border-2 px-2 pb-3 pt-3.5 text-center",
                    on ? "border-brown-800 bg-ivory" : "border-transparent hover:bg-ivory/60",
                  )}
                >
                  <span
                    className="size-16 rounded-full border-[3px] border-ivory shadow-[0_0_0_1px_var(--color-zari),inset_0_-10px_0_var(--color-zari)]"
                    style={{ backgroundColor: t.tone }}
                  />
                  <span className={cn("text-sm leading-tight", on ? "font-semibold" : "font-medium")}>{t.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
