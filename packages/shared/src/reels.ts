import type { Reel } from "./types";

/** A reel is live when "now" is inside its optional show window. */
export function isReelLive(reel: Reel, now: Date = new Date()): boolean {
  const t = now.getTime();
  if (reel.showFrom && Date.parse(reel.showFrom) > t) return false;
  if (reel.showUntil && Date.parse(reel.showUntil) < t) return false;
  return true;
}

/** Manual order first (lower = earlier), then newest first. */
export function sortReels(reels: Reel[]): Reel[] {
  return [...reels].sort((a, b) => {
    const ao = a.order ?? Number.POSITIVE_INFINITY;
    const bo = b.order ?? Number.POSITIVE_INFINITY;
    if (ao !== bo) return ao - bo;
    return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
  });
}

/** Day number in India Standard Time, so the hero changes at IST midnight. */
function istDayNumber(now: Date): number {
  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
  return Math.floor((now.getTime() + IST_OFFSET_MS) / 86_400_000);
}

/**
 * Picks the home page hero reel:
 * 1. a live "featured" reel (newest featured wins),
 * 2. else today's pick from the live "in rotation" reels (changes daily at IST midnight),
 * 3. else the newest live reel.
 */
export function selectHeroReel(reels: Reel[], now: Date = new Date()): Reel | undefined {
  const live = reels.filter((r) => isReelLive(r, now));
  if (live.length === 0) return undefined;

  const featured = live
    .filter((r) => r.featured)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  if (featured[0]) return featured[0];

  const rotation = live
    .filter((r) => r.inRotation)
    .sort((a, b) => a.id.localeCompare(b.id));
  if (rotation.length > 0) return rotation[istDayNumber(now) % rotation.length];

  return sortReels(live)[0];
}

/** Turns a public Instagram / YouTube link into an embeddable iframe URL. */
export function reelEmbedUrl(reel: Pick<Reel, "platform" | "url">): string | null {
  try {
    const u = new URL(reel.url);
    if (reel.platform === "instagram") {
      const m = u.pathname.match(/\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
      return m ? `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed` : null;
    }
    // YouTube: watch?v=, youtu.be/, /shorts/, /embed/
    let id = u.searchParams.get("v");
    if (!id && u.hostname.includes("youtu.be")) id = u.pathname.slice(1);
    if (!id) id = u.pathname.match(/\/(?:shorts|embed)\/([A-Za-z0-9_-]{6,})/)?.[1] ?? null;
    return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1` : null;
  } catch {
    return null;
  }
}
