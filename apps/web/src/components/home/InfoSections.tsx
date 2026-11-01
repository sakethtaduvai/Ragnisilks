import Image from "next/image";
import Link from "next/link";
import { KANCHIPURAM, formatIndianPhone, type Reel, type SiteSettings, type Style } from "@ragni/shared";
import { FilterChip } from "@/components/catalogue/FilterChip";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { ReelCard } from "@/components/reels/ReelCard";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { collectionHref } from "@/lib/url";

export function ReelsSection({ reels, styles, settings }: { reels: Reel[]; styles: Style[]; settings: SiteSettings }) {
  return (
    <section id="reels" aria-labelledby="reels-h" className="bg-sand">
      <div className="mx-auto px-4 py-24 md:px-10 xl:px-20">
        <SectionHeading
          id="reels-h"
          eyebrow="Reels & Videos"
          title="See the drape before you visit"
          intro="Every reel from our Instagram and YouTube, in one place. Found the one? Tap Enquire — we'll know exactly which saree you mean."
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
          <LinkButton href="/reels" variant="outline">See all reels</LinkButton>
        </div>
      </div>
    </section>
  );
}

const GUIDE = [
  { label: "Fabric", title: "Pure Pattu", text: "100% mulberry silk body and border — the heirloom choice for weddings.", href: collectionHref(KANCHIPURAM, { fabric: "pure-pattu" }) },
  { label: "Fabric", title: "Semi Pattu", text: "Silk blended with art silk or cotton — the pattu look, lighter on weight and budget.", href: collectionHref(KANCHIPURAM, { fabric: "semi-pattu" }) },
  { label: "Zari", title: "Pure & Tested Zari", text: "Pure zari uses real silver thread coated in gold; tested zari gives the same shine with a copper core.", href: collectionHref(KANCHIPURAM, { zari: "pure" }), dark: true },
  { label: "Weave", title: "Meenakari", text: "Coloured threads woven into the zari motifs, like enamel on gold jewellery.", href: collectionHref(KANCHIPURAM, { style: "meenakari" }) },
];

export function KnowYourPattu() {
  return (
    <section aria-labelledby="guide-h" className="border-t border-line">
      <div className="mx-auto px-4 pt-24 md:px-10 xl:px-20">
        <SectionHeading id="guide-h" eyebrow="Shop by fabric & zari" title="Know your pattu" intro="Pure or semi, real zari or tested — every saree on our site is labelled, so you know what you're draping before you ask." />
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDE.map((g) => (
            <li key={g.title}>
              <Link href={g.href} className={`flex h-full flex-col gap-3 rounded-[20px] p-7 ${g.dark ? "bg-brown-800 text-cream" : "border border-line bg-sand"}`}>
                <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${g.dark ? "text-gold" : "text-gold-text"}`}>{g.label}</span>
                <span className={`font-display text-[32px] font-semibold leading-tight ${g.dark ? "" : "text-brown-800"}`}>{g.title}</span>
                <span className={`text-[15px] leading-relaxed ${g.dark ? "text-cream-muted" : "text-muted"}`}>{g.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STEPS = [
  ["01", "Watch", "Browse reels by weave or occasion. Every video shows an actual saree from our store."],
  ["02", "Tap Enquire", "Your enquiry carries the reel with it, so our team knows exactly which saree you're asking about."],
  ["03", "Hear back on WhatsApp", "We reply with price, colours and availability — or set aside a time for you to visit the shop."],
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-h" className="mx-auto px-4 py-24 md:px-10 xl:px-20">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <Image src="/brand/mark-brown.png" alt="" width={46} height={44} className="mx-auto h-11 w-auto opacity-85" />
        <h2 id="how-h" className="mt-4 font-display text-5xl font-semibold text-brown-800">From a reel to your wardrobe</h2>
        <p className="mt-4 text-[17px] text-muted">No carts, no checkout forms. Just the saree you saw, and a conversation with our team.</p>
      </div>
      <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {STEPS.map(([n, title, text]) => (
          <li key={n} className="border-t border-line-strong pt-7">
            <span className="font-display text-6xl font-medium text-gold-deco">{n}</span>
            <h3 className="mb-2.5 mt-4 font-display text-3xl font-semibold text-brown-800">{title}</h3>
            <p className="leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function RetailWholesale() {
  return (
    <section id="wholesale" aria-label="Retail and wholesale" className="mx-auto grid grid-cols-1 gap-7 px-4 pb-24 md:px-10 xl:px-20 lg:grid-cols-2">
      <div className="relative flex min-h-80 flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-brown-800 p-12 text-cream">
        <div>
          <p className="eyebrow text-gold">Retail</p>
          <h3 className="mb-3 mt-3.5 font-display text-[42px] font-semibold leading-tight">For your wedding, festival &amp; everyday drapes</h3>
          <p className="max-w-md text-cream-muted">Shop a single saree or the whole trousseau — online enquiry, or in person at our KPHB store.</p>
        </div>
        <Link href="#visit" className="font-semibold text-gold">Plan a store visit →</Link>
      </div>
      <div className="flex min-h-80 flex-col justify-between gap-8 rounded-3xl border border-line bg-sand p-12">
        <div>
          <p className="eyebrow text-gold-text">Wholesale</p>
          <h3 className="mb-3 mt-3.5 font-display text-[42px] font-semibold leading-tight text-brown-800">For boutiques, resellers &amp; bulk orders</h3>
          <p className="max-w-md text-muted">Share your requirement — weaves, quantities and price range — and we&apos;ll respond with what&apos;s available.</p>
        </div>
        <Link href="/enquire" className="font-semibold text-gold-text">Send a wholesale enquiry →</Link>
      </div>
    </section>
  );
}

export function VisitStore({ settings }: { settings: SiteSettings }) {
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
          <p className="eyebrow text-gold-text">Visit our shop</p>
          <h2 id="visit-h" className="mb-8 mt-3.5 font-display text-5xl font-semibold text-brown-800">Come drape it in person</h2>
          <ul className="flex flex-col gap-5">
            {rows.map(([icon, label, value]) => (
              <li key={label} className="flex items-start gap-4">
                <span className="flex size-11 flex-none items-center justify-center rounded-full border border-line-strong text-brown-800"><Icon name={icon} /></span>
                <span><span className="block font-semibold">{label}</span><span className="text-muted">{value}</span></span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <LinkButton href={settings.mapsUrl}>Get directions</LinkButton>
            <LinkButton href={`tel:${settings.phone}`} variant="outline">Call the store</LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EnquirySection({ settings }: { settings: SiteSettings }) {
  return (
    <section id="enquire" aria-labelledby="home-enq-h" className="bg-brown-800 text-cream">
      <div className="mx-auto grid grid-cols-1 items-start gap-16 px-4 py-24 md:px-10 xl:px-20 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-gold">Send an enquiry</p>
          <h2 id="home-enq-h" className="mt-3.5 font-display text-5xl font-semibold leading-tight md:text-6xl">Tell us what you&apos;re looking for</h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-cream-muted">
            Saw a saree in a reel, or planning for a wedding? Share a few details and our team will get back to you with options, prices and availability.
          </p>
        </div>
        <EnquiryForm whatsapp={settings.whatsapp} general title="Enquiry form" className="text-ink" />
      </div>
    </section>
  );
}
