/**
 * Editable page content. Every heading, paragraph, button label, menu link and card on the site
 * lives here, so the shop can change it in the admin panel ("Page content") with no code change.
 * The values below are the defaults — they are what the site shows until the shop edits them,
 * and what it falls back to for any field left empty.
 *
 * Text may use {phone}, which is replaced with the shop's number from Site settings.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface ContentCard {
  label?: string;
  title: string;
  text: string;
  href?: string;
  dark?: boolean;
}

export interface SiteContent {
  tagline: string;
  promise: string;
  trade: string;
  location: string;

  header: { nav: NavLink[]; ctaLabel: string };
  footer: { explore: NavLink[]; legal: NavLink[]; notice: string };

  hero: {
    headlineStart: string;
    headlineAccent: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    /** What fills the right side of the banner: real footage, the illustrated loom, or the featured reel. */
    visual: "video" | "loom" | "reel";
    /** Footage shown when visual is "video": uploaded in the admin panel. Empty = nothing uploaded yet. */
    videoUrl: string;
    posterUrl: string;
    visualBadge: string;
    visualCaption: string;
    stats: { title: string; text: string }[];
  };
  collection: {
    eyebrow: string;
    title: string;
    intro: string;
    viewAllLabel: string;
    featuredTitle: string;
    featuredIntro: string;
    shopAllLabel: string;
  };
  newArrivals: { eyebrow: string; title: string };
  reels: { eyebrow: string; title: string; intro: string; seeAllLabel: string; emptyText: string };
  guide: { eyebrow: string; title: string; intro: string; cards: ContentCard[] };
  how: { title: string; intro: string; steps: { title: string; text: string }[] };
  retail: { eyebrow: string; title: string; text: string; linkLabel: string; linkHref: string };
  wholesale: { eyebrow: string; title: string; text: string; linkLabel: string; linkHref: string };
  visit: { eyebrow: string; title: string; directionsLabel: string; callLabel: string };
  enquiry: { eyebrow: string; title: string; text: string; notSureLabel: string; occasions: string[] };
}

export const DEFAULT_CONTENT: SiteContent = {
  tagline: "Heritage · Quality · Tradition",
  promise: "Pure silks & graceful weaves for every occasion",
  trade: "Wholesale & Retail",
  location: "KPHB, Hyderabad",

  header: {
    nav: [
      { label: "Pattu Sarees", href: "/collections/kanchipuram-pattu" },
      { label: "Bridal Pattu", href: "/collections/bridal-pattu" },
      { label: "Reels", href: "/reels" },
      { label: "Wholesale", href: "/#wholesale" },
      { label: "Visit Store", href: "/#visit" },
    ],
    ctaLabel: "Send an Enquiry",
  },
  footer: {
    explore: [
      { label: "Pattu sarees", href: "/collections/kanchipuram-pattu" },
      { label: "Reels & videos", href: "/reels" },
      { label: "Wholesale", href: "/#wholesale" },
      { label: "Send an enquiry", href: "/enquire" },
    ],
    legal: [
      { label: "Privacy", href: "/policies/privacy" },
      { label: "Terms", href: "/policies/terms" },
    ],
    notice: "Our only official WhatsApp is {phone}. We never ask for payment outside our own payment links.",
  },

  hero: {
    headlineStart: "Pure silks & graceful weaves for",
    headlineAccent: "every occasion",
    intro:
      "Kanchipuram pattu in every style — Meenakari, Dharmavaram, Tissue, pure & semi — handpicked for every celebration. Watch every drape on video, then enquire in a tap. Wholesale & Retail from KPHB, Hyderabad.",
    primaryCta: "Watch the collection",
    secondaryCta: "Enquire on WhatsApp",
    visual: "video",
    videoUrl: "/media/saree-weaving.mp4",
    posterUrl: "/media/saree-weaving-poster.jpg",
    visualBadge: "Handloom",
    visualCaption: "Woven thread by thread",
    stats: [
      { title: "Wholesale & Retail", text: "One store, both counters" },
      { title: "KPHB, Hyderabad", text: "Visit our shop" },
    ],
  },
  collection: {
    eyebrow: "The Pattu Collection",
    title: "Every pattu, under one gopuram",
    intro:
      "Kanchipuram in every style, plus Gadwal, Uppada, Banarasi and soft silk pattu — pick one to see its sarees and reels.",
    viewAllLabel: "View all pattu sarees",
    featuredTitle: "One weave, many styles",
    featuredIntro: "Choose the style you love — every one with its own sarees and reels.",
    shopAllLabel: "Shop all",
  },
  newArrivals: { eyebrow: "New arrivals", title: "Fresh from the loom" },
  reels: {
    eyebrow: "Reels & Videos",
    title: "See the drape before you visit",
    intro:
      "Every reel from our Instagram and YouTube, in one place. Found the one? Tap Enquire — we'll know exactly which saree you mean.",
    seeAllLabel: "See all reels",
    emptyText: "No reels in this style yet — follow us on Instagram for new drapes every week.",
  },
  guide: {
    eyebrow: "Shop by fabric & zari",
    title: "Know your pattu",
    intro:
      "Pure or semi, real zari or tested — every saree on our site is labelled, so you know what you're draping before you ask.",
    cards: [
      {
        label: "Fabric",
        title: "Pure Pattu",
        text: "100% mulberry silk body and border — the heirloom choice for weddings.",
        href: "/collections/kanchipuram-pattu?fabric=pure-pattu",
      },
      {
        label: "Fabric",
        title: "Semi Pattu",
        text: "Silk blended with art silk or cotton — the pattu look, lighter on weight and budget.",
        href: "/collections/kanchipuram-pattu?fabric=semi-pattu",
      },
      {
        label: "Zari",
        title: "Pure & Tested Zari",
        text: "Pure zari uses real silver thread coated in gold; tested zari gives the same shine with a copper core.",
        href: "/collections/kanchipuram-pattu?zari=pure",
        dark: true,
      },
      {
        label: "Weave",
        title: "Meenakari",
        text: "Coloured threads woven into the zari motifs, like enamel on gold jewellery.",
        href: "/collections/kanchipuram-pattu?style=meenakari",
      },
    ],
  },
  how: {
    title: "From a reel to your wardrobe",
    intro: "Save the sarees you love in your cart, then enquire about your selection with our team.",
    steps: [
      { title: "Watch", text: "Browse reels by weave or occasion. Every video shows an actual saree from our store." },
      {
        title: "Tap Enquire",
        text: "Your enquiry carries the reel with it, so our team knows exactly which saree you're asking about.",
      },
      {
        title: "Hear back on WhatsApp",
        text: "We reply with price, colours and availability — or set aside a time for you to visit the shop.",
      },
    ],
  },
  retail: {
    eyebrow: "Retail",
    title: "For your wedding, festival & everyday drapes",
    text: "Shop a single saree or the whole trousseau — online enquiry, or in person at our KPHB store.",
    linkLabel: "Plan a store visit →",
    linkHref: "/#visit",
  },
  wholesale: {
    eyebrow: "Wholesale",
    title: "For boutiques, resellers & bulk orders",
    text: "Share your requirement — weaves, quantities and price range — and we'll respond with what's available.",
    linkLabel: "Send a wholesale enquiry →",
    linkHref: "/enquire",
  },
  visit: {
    eyebrow: "Visit our shop",
    title: "Come drape it in person",
    directionsLabel: "Get directions",
    callLabel: "Call the store",
  },
  enquiry: {
    eyebrow: "Send an enquiry",
    title: "Tell us what you're looking for",
    text: "Saw a saree in a reel, or planning for a wedding? Share a few details and our team will get back to you with options, prices and availability.",
    notSureLabel: "Not sure yet",
    occasions: ["Wedding / Bridal", "Festival", "Function / Party", "Gift", "Wholesale order"],
  },
};

/** Policy pages. TEXT IS A STARTING DRAFT — the shop edits it in the admin panel ("Policy pages"). */
export interface PolicyPage {
  slug: string;
  title: string;
  body: string[];
}

export const DEFAULT_POLICIES: PolicyPage[] = [
  {
    slug: "privacy",
    title: "Privacy policy",
    body: [
      "When you send an enquiry we collect your name, phone number and message, and the saree or reel you asked about.",
      "We use these details only to reply to your enquiry by WhatsApp or phone. We do not sell or share them with anyone for marketing.",
      "Enquiries are stored securely and deleted after [retention period]. To see or delete your details, contact us on our official number.",
      "This policy follows India's Digital Personal Data Protection Act, 2023. [Business name, address and contact for privacy requests.]",
    ],
  },
  {
    slug: "terms",
    title: "Terms of use",
    body: [
      "Saree colours may look slightly different on screen. Prices and availability are confirmed by our team at the time of enquiry.",
      "[Add terms for orders, advances and reservations once online payments are enabled.]",
    ],
  },
  {
    slug: "refund",
    title: "Refund & exchange policy",
    body: ["[Exchange window, condition of the saree, and how refunds are paid — to be confirmed by the shop.]"],
  },
  {
    slug: "shipping",
    title: "Shipping policy",
    body: ["[Where we ship, delivery times, charges and insurance — to be confirmed by the shop.]"],
  },
];

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Overlays the shop's saved content on the defaults, field by field. An empty text field falls back to
 * the default; an empty list falls back too. Unknown keys in the saved document are ignored.
 */
export function mergeContent<T>(defaults: T, remote: unknown): T {
  if (Array.isArray(defaults)) {
    return (Array.isArray(remote) && remote.length > 0 ? remote : defaults) as T;
  }
  if (isPlainObject(defaults)) {
    const r = isPlainObject(remote) ? remote : {};
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(defaults)) out[key] = mergeContent((defaults as Record<string, unknown>)[key], r[key]);
    return out as T;
  }
  if (typeof defaults === "string") {
    return (typeof remote === "string" && remote.trim() !== "" ? remote : defaults) as T;
  }
  return (remote ?? defaults) as T;
}

/** Fills {phone} in editable text. */
export function fillContent(text: string, phone: string): string {
  return text.replaceAll("{phone}", phone);
}
