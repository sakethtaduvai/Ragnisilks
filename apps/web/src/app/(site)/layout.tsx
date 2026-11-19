import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { getContent } from "@/server/services/content.service";
import { getSettings } from "@/server/services/settings.service";
import { CartProvider } from "@/components/cart/CartProvider";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, content] = await Promise.all([getSettings(), getContent()]);
  return (
    <CartProvider whatsapp={settings.whatsapp} showPrices={settings.showPrices}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ivory focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header settings={settings} content={content} />
      <main id="main">{children}</main>
      <Footer settings={settings} content={content} />
      <WhatsAppFab whatsapp={settings.whatsapp} />
    </CartProvider>
  );
}
