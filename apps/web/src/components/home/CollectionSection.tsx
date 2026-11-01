import Link from "next/link";
import { KANCHIPURAM, type Category, type Saree, type Style } from "@ragni/shared";
import { SareeCard } from "@/components/catalogue/SareeCard";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SareeMedia } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { collectionHref } from "@/lib/url";

export function CollectionSection({ categories, styles }: { categories: Category[]; styles: Style[] }) {
  const others = categories.filter((c) => c.slug !== KANCHIPURAM);
  return (
    <section id="weaves" aria-labelledby="weaves-h" className="mx-auto px-4 py-24 md:px-10 xl:px-20">
      <SectionHeading
        id="weaves-h"
        eyebrow="The Pattu Collection"
        title="Every pattu, under one gopuram"
        intro="Kanchipuram in every style, plus Gadwal, Uppada, Banarasi and soft silk pattu — pick one to see its sarees and reels."
        action={
          <Link href={collectionHref(KANCHIPURAM)} className="inline-flex items-center gap-2 py-3 text-[15px] font-semibold text-gold-text">
            View all pattu sarees <Icon name="arrowRight" size={18} />
          </Link>
        }
      />

      <div className="grid grid-cols-1 items-stretch gap-8 rounded-[28px] border border-line bg-sand p-5 md:p-8 lg:grid-cols-2 lg:gap-12">
        <Link href={collectionHref(KANCHIPURAM)} aria-label="Shop all Kanchipuram pattu">
          <SareeMedia tone="#7A1E2C" ratio="4/5" label="" src="/sarees/saree-1.jpg" alt="Kanchipuram pattu saree in lavender pink with a gold border" className="h-full min-h-[420px] rounded-[20px]" />
        </Link>
        <div className="flex min-w-0 flex-col justify-center">
          <p className="eyebrow text-gold-text">Kanchipuram Pattu</p>
          <h3 className="mt-3 font-display text-4xl font-semibold leading-tight text-brown-800 md:text-5xl">One weave, many styles</h3>
          <p className="mb-6 mt-3 text-muted">Choose the Kanchipuram style you love — every one with its own sarees and reels.</p>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {styles.map((s) => (
              <li key={s.slug}>
                <Link
                  href={collectionHref(KANCHIPURAM, { style: s.slug })}
                  className="flex min-h-[52px] items-center gap-2.5 rounded-2xl border border-line bg-ivory px-3 py-2.5 text-[15px] font-medium hover:border-brown-800"
                >
                  <span className="size-7 flex-none rounded-full shadow-[inset_0_-5px_0_var(--color-zari)]" style={{ backgroundColor: s.tone }} />
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <LinkButton href={collectionHref(KANCHIPURAM)} className="mt-6 self-start">Shop all Kanchipuram</LinkButton>
        </div>
      </div>

      <h3 className="mb-6 mt-18 font-display text-3xl font-semibold text-brown-800">More pattu weaves</h3>
      <ul className="grid grid-cols-2 gap-7 lg:grid-cols-4">
        {others.slice(0, 4).map((c) => (
          <li key={c.slug}>
            <Link href={collectionHref(c.slug)} className="flex flex-col gap-3">
              <SareeMedia tone={c.tone} ratio="4/5" label="" />
              <span className="font-display text-[26px] font-semibold leading-tight text-brown-800">{c.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function NewArrivals({ sarees, showPrice, whatsapp }: { sarees: Saree[]; showPrice: boolean; whatsapp: string }) {
  if (sarees.length === 0) return null;
  return (
    <section aria-labelledby="new-h" className="border-t border-line">
      <div className="mx-auto px-4 pb-24 pt-20 md:px-10 xl:px-20">
        <SectionHeading id="new-h" eyebrow="New arrivals" title="Fresh from the loom" className="mb-10" />
        <ul className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
          {sarees.slice(0, 10).map((s) => (
            <li key={s.code}><SareeCard saree={s} showPrice={showPrice} whatsapp={whatsapp} compact /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
