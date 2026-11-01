import Image from "next/image";
import Link from "next/link";
import { formatIndianPhone, type Reel, type SiteContent, type SiteSettings, type Style } from "@ragni/shared";
import { FilterChip } from "@/components/catalogue/FilterChip";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { ReelCard } from "@/components/reels/ReelCard";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ReelsSection({ reels, styles, settings, content }: { reels: Reel[]; styles: Style[]; settings: SiteSettings; content: SiteContent }) {
  const c = content.reels;
  return (
    <section id="reels" aria-labelledby="reels-h" className="bg-sand">
      <div className="mx-auto px-4 py-24 md:px-10 xl:px-20">
        <SectionHeading
          id="reels-h"
          eyebrow={c.eyebrow}
          title={c.title}
          intro={c.intro}
          action={
            <div className="flex flex-wrap gap-3">
              <LinkButton href={settings.instagram} variant="outline"><Icon name="instagram" size={18} /> Follow on Instagram</LinkButton>
              <LinkButton href={settings.youtube} variant="outline"><Icon name="youtube" size={18} /> Subscribe on YouTube</LinkButton>
            </div>
          }
        />
        <nav aria-label="Filter reels" className="-mx-4 mb-9 flex gap-2.5 overflow-x-auto px-4">
          <FilterChip href="/reels" active>All</FilterChip>
          {styles.slice(0, 5).map((s) => (
            <FilterChip key={s.slug} href={`/reels?style=${s.slug}`} active={false}>{s.name}</FilterChip>
          ))}
        </nav>
        <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {reels.slice(0, 8).map((r) => <li key={r.id}><ReelCard reel={r} /></li>)}
        </ul>
        <div className="mt-12 flex justify-center">
          <LinkButton href="/reels" variant="outline">{c.seeAllLabel}</LinkButton>
        </div>
      </div>
    </section>
  );
}

export function KnowYourPattu({ content }: { content: SiteContent }) {
  const g = content.guide;
  return (
    <section aria-labelledby="guide-h" className="border-t border-line">
      <div className="mx-auto px-4 pt-24 md:px-10 xl:px-20">
        <SectionHeading id="guide-h" eyebrow={g.eyebrow} title={g.title} intro={g.intro} />
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {g.cards.map((card) => (
            <li key={card.title}>
              <Link href={card.href || "/"} className={`flex h-full flex-col gap-3 rounded-[20px] p-7 ${card.dark ? "bg-brown-800 text-cream" : "border border-line bg-sand"}`}>
                {card.label ? <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${card.dark ? "text-gold" : "text-gold-text"}`}>{card.label}</span> : null}
                <span className={`font-display text-[32px] font-semibold leading-tight ${card.dark ? "" : "text-brown-800"}`}>{card.title}</span>
                <span className={`text-[15px] leading-relaxed ${card.dark ? "text-cream-muted" : "text-muted"}`}>{card.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowItWorks({ content }: { content: SiteContent }) {
  const h = content.how;
  return (
    <section aria-labelledby="how-h" className="mx-auto px-4 py-24 md:px-10 xl:px-20">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <Image src="/brand/mark-brown.png" alt="" width={46} height={44} className="mx-auto h-11 w-auto opacity-85" />
        <h2 id="how-h" className="mt-4 font-display text-4xl font-semibold text-brown-800 md:text-5xl">{h.title}</h2>
        <p className="mt-4 text-[17px] text-muted">{h.intro}</p>
      </div>
      <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {h.steps.map((step, i) => (
          <li key={step.title} className="border-t border-line-strong pt-7">
            <span className="font-display text-6xl font-medium text-gold-deco">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mb-2.5 mt-4 font-display text-3xl font-semibold text-brown-800">{step.title}</h3>
            <p className="leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function RetailWholesale({ content }: { content: SiteContent }) {
  const { retail, wholesale } = content;
  return (
    <section id="wholesale" aria-label="Retail and wholesale" className="mx-auto grid grid-cols-1 gap-7 px-4 pb-24 md:px-10 xl:px-20 lg:grid-cols-2">
      <div className="relative flex min-h-80 flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-brown-800 p-7 text-cream md:p-12">
        <div>
          <p className="eyebrow text-gold">{retail.eyebrow}</p>
          <h3 className="mb-3 mt-3.5 font-display text-4xl font-semibold leading-tight md:text-[42px]">{retail.title}</h3>
          <p className="max-w-md text-cream-muted">{retail.text}</p>
        </div>
        <Link href={retail.linkHref} className="font-semibold text-gold">{retail.linkLabel}</Link>
      </div>
      <div className="flex min-h-80 flex-col justify-between gap-8 rounded-3xl border border-line bg-sand p-7 md:p-12">
        <div>
          <p className="eyebrow text-gold-text">{wholesale.eyebrow}</p>
          <h3 className="mb-3 mt-3.5 font-display text-4xl font-semibold leading-tight text-brown-800 md:text-[42px]">{wholesale.title}</h3>
          <p className="max-w-md text-muted">{wholesale.text}</p>
        </div>
        <Link href={wholesale.linkHref} className="font-semibold text-gold-text">{wholesale.linkLabel}</Link>
      </div>
    </section>
  );
}

export function VisitStore({ settings, content }: { settings: SiteSettings; content: SiteContent }) {
  const v = content.visit;
  const rows: [Parameters<typeof Icon>[0]["name"], string, string][] = [
    ["pin", "Address", settings.address],
    ["clock", "Store hours", settings.hours],
    ["phone", "Phone & WhatsApp", formatIndianPhone(settings.phone)],
  ];
  return (
    <section id="visit" aria-labelledby="visit-h" className="border-t border-line">
      <div className="mx-auto grid grid-cols-1 gap-10 px-4 py-16 md:px-10 md:py-24 xl:px-20 lg:grid-cols-2 lg:gap-14">
        {/* Replace with the Google Maps embed for the store once the address is confirmed. */}
        <div className="relative min-h-[420px] overflow-hidden rounded-3xl bg-[#EDE1CD] bg-[linear-gradient(rgba(74,31,22,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(74,31,22,.06)_1px,transparent_1px)] bg-[size:48px_48px]">
          <span className="absolute left-1/2 top-[46%] flex -translate-x-1/2 -translate-y-full flex-col items-center gap-2 text-brown-800">
            <span className="rounded-full bg-brown-800 px-3.5 py-2 text-[13px] font-semibold text-cream">Ragni Silks</span>
            <Icon name="pin" size={40} />
          </span>
          <a
            href={settings.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-x-5 bottom-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brown-800 px-5 text-[15px] font-semibold text-cream"
          >
            <Icon name="pin" size={18} /> Open in Google Maps
          </a>
        </div>
        <div className="flex flex-col justify-center">
          <p className="eyebrow text-gold-text">{v.eyebrow}</p>
          <h2 id="visit-h" className="mb-8 mt-3.5 font-display text-4xl font-semibold text-brown-800 md:text-5xl">{v.title}</h2>
          <ul className="flex flex-col gap-5">
            {rows.map(([icon, label, value]) => (
              <li key={label} className="flex items-start gap-4">
                <span className="flex size-11 flex-none items-center justify-center rounded-full border border-line-strong text-brown-800"><Icon name={icon} /></span>
                <span><span className="block font-semibold">{label}</span><span className="text-muted">{value}</span></span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <LinkButton href={settings.mapsUrl}>{v.directionsLabel}</LinkButton>
            <LinkButton href={`tel:${settings.phone}`} variant="outline">{v.callLabel}</LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EnquirySection({ settings, content }: { settings: SiteSettings; content: SiteContent }) {
  const e = content.enquiry;
  return (
    <section id="enquire" aria-labelledby="home-enq-h" className="bg-brown-800 text-cream">
      <div className="mx-auto grid grid-cols-1 items-start gap-16 px-4 py-24 md:px-10 xl:px-20 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-gold">{e.eyebrow}</p>
          <h2 id="home-enq-h" className="mt-3.5 font-display text-5xl font-semibold leading-tight md:text-6xl">{e.title}</h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-cream-muted">{e.text}</p>
        </div>
        <EnquiryForm whatsapp={settings.whatsapp} general title="Enquiry form" className="text-ink" />
      </div>
    </section>
  );
}
