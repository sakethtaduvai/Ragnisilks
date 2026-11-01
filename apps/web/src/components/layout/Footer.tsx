import Link from "next/link";
import { BRAND, fillContent, formatIndianPhone, type SiteContent, type SiteSettings } from "@ragni/shared";
import { Logo } from "./Logo";

export function Footer({ settings, content }: { settings: SiteSettings; content: SiteContent }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brown-900 text-cream">
      <div className="mx-auto px-4 pb-9 pt-16 md:px-10 xl:px-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo light compact />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-cream-quiet">
              {content.tagline}. {content.promise}.
            </p>
          </div>
          <FooterCol title="Explore">
            {content.footer.explore.map((l) => (
              <FooterLink key={l.label} href={l.href}>{l.label}</FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Visit">
            <span className="leading-relaxed text-cream-quiet">{settings.address}</span>
            <span className="text-cream-quiet">{settings.hours}</span>
            <FooterLink href={settings.mapsUrl}>Open in Google Maps</FooterLink>
            <FooterLink href={`tel:${settings.phone}`}>{formatIndianPhone(settings.phone)}</FooterLink>
          </FooterCol>
          <FooterCol title="Follow">
            <FooterLink href={settings.instagram}>Instagram</FooterLink>
            <FooterLink href={settings.youtube}>YouTube</FooterLink>
            <FooterLink href={settings.facebook}>Facebook</FooterLink>
          </FooterCol>
        </div>
        <p className="mt-10 rounded-xl border border-cream/15 px-4 py-3 text-[13px] text-cream-quiet">
          {fillContent(content.footer.notice, formatIndianPhone(settings.phone))}
        </p>
        <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-cream/15 pt-6 text-[13px] text-cream-quiet">
          <span>
            © {year} {BRAND.name}. All rights reserved.
          </span>
          <span className="flex gap-5">
            {content.footer.legal.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-cream">{l.label}</Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 text-[15px]">
      <p className="mb-2.5 text-xs uppercase tracking-[0.2em] text-gold">{title}</p>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^(https?:|tel:)/.test(href);
  return external ? (
    <a href={href} className="py-1.5 hover:text-gold" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  ) : (
    <Link href={href} className="py-1.5 hover:text-gold">
      {children}
    </Link>
  );
}
