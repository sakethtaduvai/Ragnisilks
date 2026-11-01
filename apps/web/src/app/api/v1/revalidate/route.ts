import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { revalidateTag } from "next/cache";
import { AppError, NotConfiguredError, UnauthorisedError } from "@/server/exceptions/errors";
import { ok, withErrorHandling } from "@/server/exceptions/handlers";

export const runtime = "nodejs";

const KNOWN_TYPES = new Set(["category", "style", "saree", "reel", "siteSettings", "siteContent", "policy"]);

/**
 * POST /api/v1/revalidate — Sanity webhook. Refreshes cached pages within seconds
 * of staff pressing Publish. In Sanity: API → Webhooks → URL https://<site>/api/v1/revalidate,
 * projection {_type}, secret = SANITY_REVALIDATE_SECRET.
 */
export const POST = withErrorHandling(async (req: Request) => {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) throw new NotConfiguredError("Revalidation");

  const body = await req.text();
  const signature = req.headers.get(SIGNATURE_HEADER_NAME) ?? "";
  if (!(await isValidSignature(body, signature, secret))) throw new UnauthorisedError("Invalid signature");

  let type: string | undefined;
  try {
    type = (JSON.parse(body) as { _type?: string })._type;
  } catch {
    throw new AppError("Invalid body", 400);
  }
  if (!type || !KNOWN_TYPES.has(type)) return ok({ revalidated: false, type: type ?? null }, "Ignored");

  revalidateTag(type, "max");
  return ok({ revalidated: true, type }, "Revalidated");
});
