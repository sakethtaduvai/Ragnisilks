import type { SiteSettings } from "./types";

/**
 * Verified business details (from the shop's lnk.bio page and Instagram bio).
 * Placeholders in [brackets] must be filled by the owner — see docs/OWNER-CHECKLIST.md.
 * When Sanity is connected, the "siteSettings" document overrides these.
 */
export const BRAND = {
  name: "Ragni Silks",
  teluguName: "రాజ్ఞీ సిల్క్స్",
  tagline: "Heritage · Quality · Tradition",
  promise: "Pure silks & graceful weaves for every occasion",
  location: "KPHB, Hyderabad",
  trade: "Wholesale & Retail",
} as const;

export const DEFAULT_SETTINGS: SiteSettings = {
  phone: "+919849291614",
  whatsapp: "919849291614",
  address: "Kukatpally, Hyderabad",
  hours: "Open all days, 10 AM – 9 PM IST",
  mapsUrl: "https://maps.app.goo.gl/Zda1xF3Cr1SVsH578",
  mapEmbedUrl:
    "https://www.google.com/maps?q=RAGNI+SILKS,+Dharma+Reddy+Colony+Phase+I,+Kukatpally,+Hyderabad,+Telangana+500072&output=embed",
  instagram: "https://www.instagram.com/ragnisilks/",
  youtube: "https://youtube.com/@ragnisilks",
  facebook: "https://m.facebook.com/profile.php?id=61585287596473",
  showPrices: false,
};

/** "+919849291614" -> "+91 98492 91614" */
export function formatIndianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "").slice(-10);
  if (digits.length !== 10) return phone;
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

/** Click-to-chat link with a prefilled message. Needs no WhatsApp API account. */
export function whatsappUrl(whatsappNumber: string, text?: string): string {
  const base = `https://wa.me/${whatsappNumber.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function enquiryMessage(opts: { sareeName?: string; sareeCode?: string; reelUrl?: string; pageUrl?: string }): string {
  const parts = ["Hi Ragni Silks,"];
  if (opts.sareeCode) {
    parts.push(`I'm interested in ${opts.sareeName ?? "the saree"} (${opts.sareeCode}).`);
    // WhatsApp shows the saree photo as a preview of this link.
    if (opts.pageUrl) parts.push(`\n${opts.pageUrl}\n`);
  } else if (opts.reelUrl) {
    parts.push("I liked the saree in this reel:");
    parts.push(opts.reelUrl);
  } else {
    parts.push("I'd like to know more about your pattu sarees.");
  }
  parts.push("Please share price, colours and availability.");
  return parts.join(" ");
}
