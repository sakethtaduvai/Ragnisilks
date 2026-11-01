import type { ApiResponse, EnquiryInput } from "@ragni/shared";

export type EnquiryResult =
  | { ok: true }
  | { ok: false; message: string; fields?: Record<string, string> };

/** Browser-side client for POST /api/v1/enquiries. Reads the standard { success, message, data, error } envelope. */
export async function sendEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  try {
    const res = await fetch("/api/v1/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const body = (await res.json().catch(() => null)) as ApiResponse<{ received: boolean }> | null;
    if (res.ok && body?.success) return { ok: true };
    return {
      ok: false,
      message: body?.message ?? "Something went wrong. Please WhatsApp us instead.",
      fields: (body?.error?.fields as Record<string, string> | undefined) ?? undefined,
    };
  } catch {
    return { ok: false, message: "No connection. Please WhatsApp us instead." };
  }
}
