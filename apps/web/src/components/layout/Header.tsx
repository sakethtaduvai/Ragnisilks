import Link from "next/link";
import { formatIndianPhone, whatsappUrl, type SiteContent, type SiteSettings } from "@ragni/shared";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { Peacock } from "./Peacock";

export function Header({ settings, content }: { settings: SiteSettings; content: SiteContent }) {
  const nav = content.header.nav;
  return (
    <>
      <div className="bg-brown-900 text-[13px] tracking-wide text-cream">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2.5 md:px-10 xl:px-20">
          <span className="hidden sm:inline">
            {content.tagline} — {content.trade}, {content.location}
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
      <header className="sticky top-0 z-50 border-b border-line bg-ivory/95">
        <div className="mx-auto flex items-center justify-between gap-2 px-4 py-4 md:gap-4 md:px-10 xl:px-20">
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Logo className="gap-2 sm:gap-3 [&_.font-wordmark]:text-[18px] sm:[&_.font-wordmark]:text-[28px] [&>img]:h-9 sm:[&>img]:h-[52px]" />
            <Peacock />
          </div>
          <nav aria-label="Primary" className="hidden gap-4 text-[15px] font-medium lg:flex xl:gap-8">
            {nav.map((item) => (
              <Link key={item.label} href={item.href} className="py-2.5 text-ink hover:text-gold-text">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/enquire"
            className="hidden rounded-full bg-brown-800 px-6 py-3.5 text-[15px] font-semibold text-cream hover:bg-brown-700 sm:inline-flex"
          >
            {content.header.ctaLabel}
          </Link>
          <MobileMenu items={nav} ctaLabel={content.header.ctaLabel} />
        </div>
      </header>
    </>
  );
}
