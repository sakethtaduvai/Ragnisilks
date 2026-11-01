import "server-only";
import { NextResponse } from "next/server";
import type { ApiResponse } from "@ragni/shared";
import { clientIp } from "@/lib/security/rate-limit";
import { getLogger } from "@/server/core/logger";
import { AppError } from "./errors";

const logger = getLogger("api");
const security = getLogger("security");

/** API responses are never cached by browsers or CDNs. */
const NO_STORE = { "Cache-Control": "no-store" };

/** Standard success envelope: { success: true, message, data, error: null }. */
export function ok<T>(data: T, message = "OK", status = 200) {
  return NextResponse.json<ApiResponse<T>>({ success: true, message, data, error: null }, { status, headers: NO_STORE });
}

/** Standard error envelope: { success: false, message, data: null, error }. */
export function fail(message: string, status: number, error: Record<string, unknown> | null = null) {
  return NextResponse.json<ApiResponse<null>>({ success: false, message, data: null, error }, { status, headers: NO_STORE });
}

/** Status codes that usually mean abuse or probing — logged so they can be alerted on. */
const SECURITY_STATUSES = new Set([401, 403, 413, 415, 429]);

/** Masks an IP for logs: 203.0.113.45 → 203.0.x.x (enough to spot a pattern, not to identify a person). */
function maskIp(ip: string): string {
  const parts = ip.split(".");
  return parts.length === 4 ? `${parts[0]}.${parts[1]}.x.x` : ip.slice(0, 9) + "…";
}

type Handler<C> = (req: Request, ctx: C) => Promise<Response>;

/**
 * Wraps a route handler: AppErrors become their status + envelope; anything
 * unexpected is logged and returned as a generic 500 (no internals leaked).
 */
export function withErrorHandling<C = unknown>(handler: Handler<C>): Handler<C> {
  return async (req, ctx) => {
    const path = new URL(req.url).pathname;
    try {
      return await handler(req, ctx);
    } catch (err) {
      if (err instanceof AppError) {
        if (err.statusCode >= 500) {
          logger.error(err.message, { name: err.name, path, details: err.details });
        } else if (SECURITY_STATUSES.has(err.statusCode)) {
          security.warn("request blocked", { status: err.statusCode, reason: err.name, path, ip: maskIp(clientIp(req.headers)) });
        }
        // Only validation details go back to the browser; everything else stays in the logs.
        const exposed = err.statusCode === 422 ? (err.details ?? null) : null;
        return fail(err.message, err.statusCode, exposed);
      }
      logger.error("unexpected error", { path, error: String(err) });
      return fail("Unexpected server error", 500);
    }
  };
}
