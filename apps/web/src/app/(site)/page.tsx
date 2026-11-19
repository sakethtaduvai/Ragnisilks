import { primaryCategory, sareeTypeOptions } from "@ragni/shared";
import { CollectionSection, NewArrivals } from "@/components/home/CollectionSection";
import { Hero } from "@/components/home/Hero";
import { CollectionMarquee } from "@/components/home/CollectionMarquee";
import {
  EnquirySection,
  HowItWorks,
  KnowYourPattu,
  ReelsSection,
  RetailWholesale,
  VisitStore,
} from "@/components/home/InfoSections";
import { getCategories, getNewArrivals, getStyles } from "@/server/services/catalogue.service";
import { getContent } from "@/server/services/content.service";
import { getHeroReel, getReels } from "@/server/services/reel.service";
import { getSettings } from "@/server/services/settings.service";

/** Re-render at most hourly, so the daily hero rotation and show windows take effect on time. */
export const revalidate = 3600;

export default async function HomePage() {
  const [settings, content, categories, newArrivals, heroReel, reels] = await Promise.all([
    getSettings(),
    getContent(),
    getCategories(),
    getNewArrivals(),
    getHeroReel(),
    getReels(),
  ]);
  // Style tiles and the big home section follow whichever category is marked "Main category" in the admin panel.
  const [styles, allStyles] = await Promise.all([getStyles(primaryCategory(categories)?.slug), getStyles()]);
  const sareeTypes = sareeTypeOptions(categories, allStyles, content.enquiry.notSureLabel);

  return (
    <>
      <Hero sarees={newArrivals} heroReel={heroReel} whatsapp={settings.whatsapp} content={content} />
      {primaryCategory(categories) && <CollectionMarquee styles={styles} />}
      <CollectionSection categories={categories} styles={styles} content={content} />
      <NewArrivals sarees={newArrivals} showPrice={settings.showPrices} whatsapp={settings.whatsapp} content={content} />
      <ReelsSection reels={reels} styles={styles} settings={settings} content={content} />
      <KnowYourPattu content={content} />
      <HowItWorks content={content} />
      <RetailWholesale content={content} />
      <VisitStore settings={settings} content={content} />
      <EnquirySection settings={settings} content={content} sareeTypes={sareeTypes} />
    </>
  );
}

