import "server-only";
import { AppError, ForbiddenError } from "@/server/exceptions/errors";

/**
 * Checks for browser-facing POST endpoints (the enquiry form).
 * Together they stop other websites from submitting into our API (CSRF)
 * and stop oversized payloads before they are read into memory.
 */

/** Rejects requests sent from another website. */
export function assertSameOrigin(req: Request): void {
  // Modern browsers say where the request came from.
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") throw new ForbiddenError();

  const origin = req.headers.get("origin");
  if (!origin) return; // non-browser clients; still subject to rate limits and validation
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  let originHost: string | null = null;
  try {
    originHost = new URL(origin).host;
  } catch {
    // fall through
  }
  if (!originHost || originHost !== host) throw new ForbiddenError();
}

/**
 * Requires a JSON body. HTML forms on other sites can only send form-encoded or
 * text/plain bodies without a CORS preflight, so this closes that CSRF route too.
 */
export function assertJsonContentType(req: Request): void {
  const type = req.headers.get("content-type") ?? "";
  if (!type.toLowerCase().startsWith("application/json")) {
    throw new AppError("Content-Type must be application/json", 415);
  }
}

/** Reads and parses a JSON body, refusing anything larger than `maxBytes` (checked before and after reading). */
export async function readJsonBody(req: Request, maxBytes: number): Promise<unknown> {
  const declared = Number(req.headers.get("content-length") ?? "0");
  if (declared > maxBytes) throw new AppError("Request too large", 413);
  const text = await req.text();
  if (new TextEncoder().encode(text).length > maxBytes) throw new AppError("Request too large", 413);
  try {
    return JSON.parse(text);
  } catch {
    throw new AppError("Invalid request", 400);
  }
}
