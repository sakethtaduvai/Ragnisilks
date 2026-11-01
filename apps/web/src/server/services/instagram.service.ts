import "server-only";
import { writeClient } from "@/lib/sanity/client";
import { AppError, NotConfiguredError } from "@/server/exceptions/errors";
import { features } from "@/lib/env";

interface IgMedia {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  permalink: string;
  thumbnail_url?: string;
  timestamp: string;
}

/**
 * Pulls the latest posts from @ragnisilks (Instagram API, long-lived token for the
 * Business/Creator account) and adds new reels to Sanity under "Reels to tag".
 *
 * Long-lived tokens expire after about 60 days — refresh on a schedule:
 * GET https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=…
 */
export async function syncInstagramReels(): Promise<{ checked: number; created: number }> {
  if (!features.instagramSync) throw new NotConfiguredError("Instagram sync");
  const token = process.env.INSTAGRAM_ACCESS_TOKEN as string;

  const fields = "id,caption,media_type,permalink,thumbnail_url,timestamp";
  const res = await fetch(
    `https://graph.instagram.com/me/media?fields=${fields}&limit=25&access_token=${encodeURIComponent(token)}`,
    { cache: "no-store" },
  );
  if (!res.ok) throw new AppError("Instagram API request failed", 502, { status: res.status });
  const { data = [] } = (await res.json()) as { data?: IgMedia[] };

  const videos = data.filter((m) => m.media_type === "VIDEO");
  let created = 0;
  for (const m of videos) {
    // createIfNotExists: a reel staff have already tagged is never overwritten.
    const doc = await writeClient!.createIfNotExists({
      _id: `ig-${m.id}`,
      _type: "reel",
      platform: "instagram",
      url: m.permalink,
      caption: m.caption?.slice(0, 500),
      thumbnailUrl: m.thumbnail_url,
      publishedAt: m.timestamp,
      featured: false,
      inRotation: false,
      needsTagging: true,
    });
    if (doc._createdAt === doc._updatedAt) created += 1;
  }
  return { checked: videos.length, created };
}
