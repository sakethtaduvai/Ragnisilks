import "server-only";
import { enquirySchema, type Enquiry } from "@ragni/shared";
import { features, isProduction } from "@/lib/env";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { getLogger } from "@/server/core/logger";
import { AppError, StorageError, ValidationError } from "@/server/exceptions/errors";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { notifyNewEnquiry } from "./notification.service";

const logger = getLogger("enquiry");

export type SubmitResult = { status: "saved" } | { status: "ignored" };

/**
 * Validates, bot-checks, stores and announces an enquiry.
 * Throws ValidationError (422), AppError (400) or StorageError (503).
 */
export async function submitEnquiry(body: unknown, meta: { ip: string; userAgent: string }): Promise<SubmitResult> {
  // 1. Validate every field on the server — never trust the browser.
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    // Honeypot filled → report success so bots learn nothing.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return { status: "ignored" };
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) fields[String(issue.path[0] ?? "form")] ??= issue.message;
    throw new ValidationError(fields);
  }
  const enquiry: Enquiry = parsed.data;

  // 2. Bot check (only when Turnstile is configured).
  if (!(await verifyTurnstile(enquiry.turnstileToken, meta.ip))) {
    throw new AppError("Please complete the security check.", 400);
  }

  // 3. Store.
  const row = {
    name: enquiry.name,
    phone: enquiry.phone,
    saree_code: enquiry.sareeCode || null,
    reel_url: enquiry.reelUrl || null,
    saree_type: enquiry.sareeType || null,
    occasion: enquiry.occasion || null,
    message: enquiry.message || null,
    reply_via: enquiry.replyVia,
    source_path: enquiry.sourcePath || null,
    // Coarse network hint only, never the full IP (data minimisation).
    ip_hint: meta.ip.split(".").slice(0, 2).join(".") || null,
    user_agent: meta.userAgent.slice(0, 200) || null,
  };

  if (features.supabase) {
    const { error } = await supabaseAdmin().from("enquiries").insert(row);
    if (error) throw new StorageError(undefined, { reason: error.message });
  } else if (isProduction) {
    // Never silently drop a customer's enquiry in production.
    throw new StorageError(undefined, { reason: "Supabase is not configured" });
  } else {
    logger.info("enquiry received (dev, Supabase not configured)", { sareeCode: row.saree_code, replyVia: row.reply_via });
  }

  // 4. Alert the shop (best-effort).
  await notifyNewEnquiry(enquiry);
  return { status: "saved" };
}
