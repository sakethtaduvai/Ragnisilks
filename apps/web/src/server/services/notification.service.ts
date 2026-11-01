import "server-only";
import { formatIndianPhone, whatsappUrl, type Enquiry } from "@ragni/shared";
import { features, siteUrl } from "@/lib/env";
import { getLogger } from "@/server/core/logger";

const logger = getLogger("notification");
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Emails the shop about a new enquiry (Resend). Never throws: a missed alert
 * must not fail the enquiry that triggered it. WhatsApp Business API can be added here later.
 */
export async function notifyNewEnquiry(enquiry: Enquiry): Promise<void> {
  if (!features.email) return;
  try {
    const customerNumber = `91${enquiry.phone.replace(/\D/g, "").slice(-10)}`;
    const replyLink = whatsappUrl(customerNumber, `Hi ${enquiry.name}, this is Ragni Silks about your enquiry.`);
    const lines: [string, string | undefined][] = [
      ["Name", enquiry.name],
      ["Phone", formatIndianPhone(enquiry.phone)],
      ["Reply via", enquiry.replyVia === "whatsapp" ? "WhatsApp" : "Phone call"],
      ["Saree code", enquiry.sareeCode ? `${enquiry.sareeCode} — ${siteUrl}/sarees/${enquiry.sareeCode}` : undefined],
      ["Reel", enquiry.reelUrl || undefined],
      ["Saree type", enquiry.sareeType],
      ["Occasion", enquiry.occasion],
      ["Message", enquiry.message],
      ["From page", enquiry.sourcePath],
    ];
    const html = `<h2>New enquiry — Ragni Silks</h2><table cellpadding="6">${lines
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td><b>${escape(k)}</b></td><td>${escape(v ?? "")}</td></tr>`)
      .join("")}</table><p><a href="${escape(replyLink)}">Reply on WhatsApp</a></p>`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL || "Ragni Silks <onboarding@resend.dev>",
        to: [process.env.ENQUIRY_NOTIFY_EMAIL],
        subject: `New enquiry${enquiry.sareeCode ? ` — ${enquiry.sareeCode}` : ""} from ${enquiry.name}`,
        html,
      }),
    });
    if (!res.ok) logger.warn("email alert failed", { status: res.status });
  } catch (err) {
    logger.warn("email alert failed", { error: String(err) });
  }
}
