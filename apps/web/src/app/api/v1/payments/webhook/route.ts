import { createHmac, timingSafeEqual } from "node:crypto";
import { NotConfiguredError, UnauthorisedError } from "@/server/exceptions/errors";
import { ok, withErrorHandling } from "@/server/exceptions/handlers";

export const runtime = "nodejs";

/**
 * POST /api/v1/payments/webhook — PHASE 2 STUB (off until RAZORPAY_WEBHOOK_SECRET is set).
 * Verifies Razorpay's HMAC signature on the raw body before trusting anything. To build:
 * check the amount against the saree's price on the server, then mark it Reserved / Sold.
 * Card details never reach this server — the gateway's hosted checkout handles them.
 */
export const POST = withErrorHandling(async (req: Request) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) throw new NotConfiguredError("Payments");

  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  const valid = signature.length === expected.length && timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!valid) throw new UnauthorisedError("Invalid signature");

  const event = JSON.parse(raw) as { event?: string };
  if (event.event === "payment.captured" || event.event === "order.paid") {
    // TODO(phase 2): look up the order → verify amount → mark saree reserved/sold → notify shop.
  }
  return ok({ received: true }, "Webhook received");
});
