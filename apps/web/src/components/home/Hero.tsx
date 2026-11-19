import Image from "next/image";
import { whatsappUrl, type Saree, type Reel, type SiteContent } from "@ragni/shared";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ReelPlayer } from "@/components/reels/ReelPlayer";
import { LoomAnimation } from "./LoomAnimation";
import { HeroVideo } from "./HeroVideo";

import { SilkLookbook } from "./SilkLookbook";

export function Hero({ sarees, heroReel, whatsapp, content }: { sarees: Saree[]; heroReel?: Reel; whatsapp: string; content: SiteContent }) {
  const { hero } = content;
  if (hero.visual === "video" && (!hero.videoUrl || hero.videoUrl === "/media/saree-weaving.mp4")) {
    const looks = sarees.flatMap(s => s.images[0]?.url ? [{
      image: s.images[0].url, name: s.name, alt: s.images[0].alt || s.name, href: `/sarees/${s.code}`,
    }] : []).slice(0, 4);
    return (
      <section className="silk-hero" aria-label="Introduction">
        <div className="silk-copy">
          <p className="eyebrow text-gold">{content.tagline}</p>
          <h1 className="font-display">{hero.headlineStart} <em>{hero.headlineAccent}</em></h1>
          <div className="relative mt-7 flex flex-wrap items-center gap-5">
            <LinkButton variant="gold" href="#weaves">Explore the sarees <span aria-hidden="true">↓</span></LinkButton>
            <a className="silk-reels-link" href="#reels"><Icon name="play" size={16} /> {hero.primaryCta}</a>
          </div>
          <div className="silk-store">{hero.stats.map(s => s.title).join(" · ")}</div>
        </div>
        <SilkLookbook looks={looks.length ? looks : [{ image: "/sarees/saree-1.jpg", alt: "Saree from the collection", name: content.collection.eyebrow, href: "#weaves" }]} />
      </section>
    );
  }
  // "video": the footage fills the whole banner behind the text; the other choices sit beside it.
  const backdrop = hero.visual === "video" && Boolean(hero.videoUrl);
  return (
    <section aria-label="Introduction" className="relative overflow-hidden bg-brown-800 text-cream">
      <Image src="/brand/mark-cream.png" alt="" width={560} height={535} className="pointer-events-none absolute -bottom-28 -left-20 opacity-[0.06]" />
      {backdrop ? <HeroVideo src={hero.videoUrl} poster={hero.posterUrl || undefined} caption={hero.visualCaption} /> : null}
      <div
        className={`relative mx-auto grid grid-cols-1 items-center gap-16 px-4 pb-24 pt-20 md:px-10 xl:px-20 ${
          backdrop ? "lg:min-h-[680px]" : "lg:grid-cols-2"
        }`}
      >
        <div className={backdrop ? "max-w-2xl" : undefined}>
          <p className="eyebrow flex items-center gap-3.5 text-gold">
            <span className="h-px w-10 bg-gold" /> {content.tagline}
          </p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] md:text-[76px]">
            {hero.headlineStart} <em className="text-gold">{hero.headlineAccent}</em>
          </h1>
          <p className="mt-7 max-w-lg text-[19px] leading-relaxed text-cream-muted">
            {hero.intro}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <LinkButton href="#reels" variant="gold"><Icon name="play" size={18} /> {hero.primaryCta}</LinkButton>
            <LinkButton href={whatsappUrl(whatsapp)} variant="outline-light"><Icon name="chat" size={18} /> {hero.secondaryCta}</LinkButton>
          </div>
          <dl className="mt-14 flex flex-wrap gap-x-12 gap-y-5 border-t border-cream/20 pt-7">
            {hero.stats.map((s) => (
              <div key={s.title}>
                <dt className="font-display text-2xl font-semibold">{s.title}</dt>
                <dd className="mt-0.5 text-[13px] tracking-wide text-cream-quiet">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        {backdrop ? null : (
          <div className="mx-auto w-full max-w-[320px] lg:ml-auto lg:mr-0 xl:mr-10">
            {hero.visual !== "loom" && heroReel ? (
              <ReelPlayer reel={heroReel} label="featured reel" className="rounded-[22px] shadow-2xl" priority />
            ) : (
              <LoomAnimation badge={hero.visualBadge} caption={hero.visualCaption} />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

