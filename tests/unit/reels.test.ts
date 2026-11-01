import { describe, expect, it } from "vitest";
import { isReelLive, reelEmbedUrl, selectHeroReel, sortReels, type Reel } from "@ragni/shared";

const reel = (over: Partial<Reel>): Reel => ({
  id: "r",
  platform: "instagram",
  url: "https://www.instagram.com/reel/ABC123/",
  featured: false,
  inRotation: false,
  publishedAt: "2026-10-01T00:00:00Z",
  tone: "#000000",
  ...over,
});

describe("isReelLive", () => {
  const now = new Date("2026-10-12T06:00:00Z");
  it("is live with no window", () => expect(isReelLive(reel({}), now)).toBe(true));
  it("hides before Show from", () => expect(isReelLive(reel({ showFrom: "2026-10-13T00:00:00Z" }), now)).toBe(false));
  it("hides after Show until", () => expect(isReelLive(reel({ showUntil: "2026-10-11T00:00:00Z" }), now)).toBe(false));
});

describe("sortReels", () => {
  it("puts manual order first, then newest", () => {
    const sorted = sortReels([
      reel({ id: "old", publishedAt: "2026-09-01T00:00:00Z" }),
      reel({ id: "new", publishedAt: "2026-10-10T00:00:00Z" }),
      reel({ id: "pinned", order: 1, publishedAt: "2026-08-01T00:00:00Z" }),
    ]);
    expect(sorted.map((r) => r.id)).toEqual(["pinned", "new", "old"]);
  });
});

describe("selectHeroReel", () => {
  const now = new Date("2026-10-12T06:00:00Z");

  it("prefers a live featured reel", () => {
    const hero = selectHeroReel([reel({ id: "a", inRotation: true }), reel({ id: "f", featured: true })], now);
    expect(hero?.id).toBe("f");
  });

  it("skips a featured reel outside its window", () => {
    const hero = selectHeroReel(
      [reel({ id: "f", featured: true, showUntil: "2026-10-01T00:00:00Z" }), reel({ id: "n", publishedAt: "2026-10-05T00:00:00Z" })],
      now,
    );
    expect(hero?.id).toBe("n");
  });

  it("rotates daily at IST midnight", () => {
    const pool = ["a", "b", "c"].map((id) => reel({ id, inRotation: true }));
    // 18:29 UTC and 18:31 UTC straddle midnight in India (UTC+5:30).
    const before = selectHeroReel(pool, new Date("2026-10-12T18:29:00Z"))?.id;
    const after = selectHeroReel(pool, new Date("2026-10-12T18:31:00Z"))?.id;
    expect(before).not.toBe(after);
  });
});

describe("reelEmbedUrl", () => {
  it("builds an Instagram embed", () =>
    expect(reelEmbedUrl({ platform: "instagram", url: "https://www.instagram.com/reel/ABC123/" })).toBe(
      "https://www.instagram.com/reel/ABC123/embed",
    ));
  it("builds a privacy-friendly YouTube Shorts embed", () =>
    expect(reelEmbedUrl({ platform: "youtube", url: "https://www.youtube.com/shorts/dQw4w9WgXcQ" })).toContain(
      "youtube-nocookie.com/embed/dQw4w9WgXcQ",
    ));
  it("returns null for a profile link", () =>
    expect(reelEmbedUrl({ platform: "instagram", url: "https://www.instagram.com/ragnisilks/" })).toBeNull());
});
