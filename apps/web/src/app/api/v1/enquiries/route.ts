import { clientIp, rateLimit } from "@/lib/security/rate-limit";
import { assertJsonContentType, assertSameOrigin, readJsonBody } from "@/lib/security/request-guard";
import { RateLimitError } from "@/server/exceptions/errors";
import { ok, withErrorHandling } from "@/server/exceptions/handlers";
import { submitEnquiry } from "@/server/services/enquiry.service";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 8 * 1024;
const LIMIT = { limit: 5, windowMs: 10 * 60_000 }; // 5 enquiries per 10 minutes per visitor

/** POST /api/v1/enquiries — request checks here, business rules in enquiry.service. */
export const POST = withErrorHandling(async (req: Request) => {
  assertSameOrigin(req);
  assertJsonContentType(req);

  const ip = clientIp(req.headers);
  if (!(await rateLimit(`enquiry:${ip}`, LIMIT))) throw new RateLimitError();

  const body = await readJsonBody(req, MAX_BODY_BYTES);
  const result = await submitEnquiry(body, { ip, userAgent: req.headers.get("user-agent") ?? "" });
  return ok({ received: true }, "Enquiry received", result.status === "saved" ? 201 : 200);
});
