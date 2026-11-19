import type { Metadata, Viewport } from "next";
import { BRAND } from "@ragni/shared";

// Self-hosted fonts (no request to Google at runtime — faster and privacy-friendly).
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource/rozha-one/400.css";
import "@fontsource/noto-serif-telugu/600.css";
import "./globals.css";

import { siteUrl } from "@/lib/env";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND.name} — Pattu sarees, ${BRAND.location}`,
    template: `%s · ${BRAND.name}`,
  },
  description: `${BRAND.promise}. Kanchipuram pattu in every style — Meenakari, Dharmavaram, Tissue, pure & semi. ${BRAND.trade}, ${BRAND.location}.`,
  icons: { icon: "/brand/mark-brown.png" },
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#4A1F16",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
