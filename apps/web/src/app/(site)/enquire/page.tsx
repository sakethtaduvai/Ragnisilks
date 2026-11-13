import type { Metadata } from "next";
import { formatIndianPhone, sareeTypeOptions, whatsappUrl } from "@ragni/shared";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { getCategories, getStyles } from "@/server/services/catalogue.service";
import { getContent } from "@/server/services/content.service";
import { getSettings } from "@/server/services/settings.service";

export const metadata: Metadata = {
  title: "Send an enquiry",
  description: "Tell us the saree you're looking for — we reply on WhatsApp with options, prices and availability.",
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** Accept only Instagram / YouTube links as the attached reel. */
function safeReelUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  try {
    const u = new URL(value);
    const ok = /(^|\.)instagram\.com$|(^|\.)youtube\.com$|^youtu\.be$/.test(u.hostname);
    return ok && u.protocol === "https:" ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}

export default async function EnquirePage({ searchParams }: Props) {
  const [settings, content, categories, styles] = await Promise.all([getSettings(), getContent(), getCategories(), getStyles()]);
  const e = content.enquiry;
  const sareeTypes = sareeTypeOptions(categories, styles, e.notSureLabel);
  const reelUrl = safeReelUrl((await searchParams).reel);

  return (
    <section aria-labelledby="enq-h" className="bg-brown-800 text-cream">
      <div className="mx-auto grid grid-cols-1 items-start gap-16 px-4 py-20 md:px-10 xl:px-20 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-gold">{e.eyebrow}</p>
          <h1 id="enq-h" className="mt-3.5 font-display text-5xl font-semibold leading-tight md:text-6xl">{e.title}</h1>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-cream-muted">{e.text}</p>
          <ul className="mt-10 flex flex-col gap-1 text-cream">
            <li><a className="block border-b border-cream/15 py-3" href={whatsappUrl(settings.whatsapp)} target="_blank" rel="noopener noreferrer">WhatsApp · {formatIndianPhone(settings.phone)}</a></li>
            <li><a className="block border-b border-cream/15 py-3" href={`tel:${settings.phone}`}>Call · {formatIndianPhone(settings.phone)}</a></li>
            <li><a className="block py-3" href={settings.instagram} target="_blank" rel="noopener noreferrer">Instagram — DM to buy · @ragnisilks</a></li>
          </ul>
        </div>
        <EnquiryForm whatsapp={settings.whatsapp} reelUrl={reelUrl} general sareeTypes={sareeTypes} occasions={e.occasions} title="Enquiry form" className="text-ink" />
      </div>
    </section>
  );
}
