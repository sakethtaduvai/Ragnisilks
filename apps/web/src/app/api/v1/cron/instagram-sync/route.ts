import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { UnauthorisedError } from "@/server/exceptions/errors";
import { ok, withErrorHandling } from "@/server/exceptions/handlers";
import { syncInstagramReels } from "@/server/services/instagram.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorised(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const expected = Buffer.from(`Bearer ${secret}`);
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** GET /api/v1/cron/instagram-sync — hourly via Vercel Cron (Authorization: Bearer $CRON_SECRET). */
export const GET = withErrorHandling(async (req: Request) => {
  if (!authorised(req)) throw new UnauthorisedError();
  const result = await syncInstagramReels();
  if (result.created > 0) revalidateTag("reel", "max");
  return ok(result, "Instagram sync complete");
});
