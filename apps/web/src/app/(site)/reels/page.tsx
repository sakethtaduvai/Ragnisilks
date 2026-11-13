import type { Metadata } from "next";
import { FilterChip } from "@/components/catalogue/FilterChip";
import { ReelCard } from "@/components/reels/ReelCard";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getStyles } from "@/server/services/catalogue.service";
import { getContent } from "@/server/services/content.service";
import { getReels } from "@/server/services/reel.service";
import { getSettings } from "@/server/services/settings.service";

export const metadata: Metadata = {
  title: "Reels & videos",
  description: "Watch every pattu saree on video, then enquire in a tap.",
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ReelsPage({ searchParams }: Props) {
  const raw = (await searchParams).style;
  const styleParam = typeof raw === "string" && /^[a-z0-9-]{1,40}$/.test(raw) ? raw : undefined;
  const [styles, settings, content] = await Promise.all([getStyles(), getSettings(), getContent()]);
  const c = content.reels;
  const active = styles.find((s) => s.slug === styleParam)?.slug;
  const reels = await getReels({ style: active });

  return (
    <section aria-labelledby="reels-h" className="bg-sand">
      <div className="mx-auto px-4 py-20 md:px-10 xl:px-20">
        <SectionHeading
          id="reels-h"
          eyebrow={c.eyebrow}
          title={c.title}
          intro={c.intro}
          action={
            <div className="flex flex-wrap gap-3">
              <LinkButton href={settings.instagram} variant="outline"><Icon name="instagram" size={18} /> Instagram</LinkButton>
              <LinkButton href={settings.youtube} variant="outline"><Icon name="youtube" size={18} /> YouTube</LinkButton>
            </div>
          }
        />
        <nav aria-label="Filter reels" className="-mx-4 mb-9 flex gap-2.5 overflow-x-auto px-4">
          <FilterChip href="/reels" active={!active}>All</FilterChip>
          {styles.map((s) => (
            <FilterChip key={s.slug} href={`/reels?style=${s.slug}`} active={active === s.slug}>{s.name}</FilterChip>
          ))}
        </nav>
        {reels.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-line-strong px-6 py-16 text-center text-muted">
            {c.emptyText}
          </p>
        ) : (
          <ul key={active ?? "all"} className="reels-grid grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {reels.map((r, i) => <li key={r.id} style={{ animationDelay: `${Math.min(i, 5) * 85}ms` }}><ReelCard reel={r} /></li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
