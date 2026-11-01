import Link from "next/link";
import { BRAND, KANCHIPURAM, formatIndianPhone, whatsappUrl, type SiteSettings } from "@ragni/shared";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export const NAV = [
  { href: `/collections/${KANCHIPURAM}`, label: "Pattu Sarees" },
  { href: "/collections/bridal-pattu", label: "Bridal Pattu" },
  { href: "/reels", label: "Reels" },
  { href: "/#wholesale", label: "Wholesale" },
  { href: "/#visit", label: "Visit Store" },
];

export function Header({ settings }: { settings: SiteSettings }) {
  return (
    <>
      <div className="bg-brown-900 text-[13px] tracking-wide text-cream">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2.5 md:px-10 xl:px-20">
          <span className="hidden sm:inline">
            {BRAND.tagline} — {BRAND.trade}, {BRAND.location}
          </span>
          <span className="flex gap-6">
            <a href={`tel:${settings.phone}`} className="hover:text-gold">
              {formatIndianPhone(settings.phone)}
            </a>
            <a href={whatsappUrl(settings.whatsapp)} target="_blank" rel="noopener noreferrer" className="font-medium text-gold">
              WhatsApp us
            </a>
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-line bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex items-center justify-between gap-6 px-4 py-4 md:px-10 xl:px-20">
          <Logo />
          <nav aria-label="Primary" className="hidden gap-8 text-[15px] font-medium lg:flex">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href} className="py-2.5 text-ink hover:text-gold-text">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/enquire"
            className="hidden rounded-full bg-brown-800 px-6 py-3.5 text-[15px] font-semibold text-cream hover:bg-brown-700 sm:inline-flex"
          >
            Send an Enquiry
          </Link>
          <MobileMenu items={NAV} />
        </div>
      </header>
    </>
  );
}
