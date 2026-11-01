import Image from "next/image";
import { whatsappUrl, type Reel, type SiteContent } from "@ragni/shared";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ReelPlayer } from "@/components/reels/ReelPlayer";

export function Hero({ heroReel, whatsapp, content }: { heroReel?: Reel; whatsapp: string; content: SiteContent }) {
  const { hero } = content;
  return (
    <section aria-label="Introduction" className="relative overflow-hidden bg-brown-800 text-cream">
      <Image src="/brand/mark-cream.png" alt="" width={560} height={535} className="pointer-events-none absolute -bottom-28 -left-20 opacity-[0.06]" />
      <div className="relative mx-auto grid grid-cols-1 items-center gap-16 px-4 pb-24 pt-20 md:px-10 xl:px-20 lg:grid-cols-2">
        <div>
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
        <div className="mx-auto w-full max-w-[320px] lg:ml-auto lg:mr-0 xl:mr-10">
          {heroReel ? (
            <ReelPlayer reel={heroReel} label="featured reel" className="rounded-[22px] shadow-2xl" priority />
          ) : null}
        </div>
      </div>
    </section>
  );
}
