import { KANCHIPURAM } from "@ragni/shared";
import { CollectionSection, NewArrivals } from "@/components/home/CollectionSection";
import { Hero } from "@/components/home/Hero";
import {
  EnquirySection,
  HowItWorks,
  KnowYourPattu,
  ReelsSection,
  RetailWholesale,
  VisitStore,
} from "@/components/home/InfoSections";
import { getCategories, getNewArrivals, getStyles } from "@/server/services/catalogue.service";
import { getHeroReel, getReels } from "@/server/services/reel.service";
import { getSettings } from "@/server/services/settings.service";

/** Re-render at most hourly, so the daily hero rotation and show windows take effect on time. */
export const revalidate = 3600;

export default async function HomePage() {
  const [settings, categories, styles, newArrivals, heroReel, reels] = await Promise.all([
    getSettings(),
    getCategories(),
    getStyles(KANCHIPURAM),
    getNewArrivals(),
    getHeroReel(),
    getReels(),
  ]);

  return (
    <>
      <Hero heroReel={heroReel} whatsapp={settings.whatsapp} />
      <CollectionSection categories={categories} styles={styles} />
      <NewArrivals sarees={newArrivals} showPrice={settings.showPrices} whatsapp={settings.whatsapp} />
      <ReelsSection reels={reels} styles={styles} settings={settings} />
      <KnowYourPattu />
      <HowItWorks />
      <RetailWholesale />
      <VisitStore settings={settings} />
      <EnquirySection settings={settings} />
    </>
  );
}
