import "server-only";

/**
 * Per-visitor rate limiting.
 *
 * - With UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN set (free Upstash tier is plenty),
 *   the count is shared by every Vercel instance — a real limit in production.
 * - Without them it falls back to memory, which only counts per instance (fine for local dev).
 *
 * If Redis is unreachable we fail OPEN (allow the request): losing a genuine customer
 * enquiry is worse than letting a few extra through. The Vercel Firewall rule on
 * /api/v1/enquiries (see SECURITY.md) is the outer safety net.
 */

export interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

const memory = new Map<string, number[]>();

function memoryLimit(key: string, { limit, windowMs }: RateLimitOptions): boolean {
  const now = Date.now();
  const recent = (memory.get(key) ?? []).filter((t) => now - t < windowMs);
  const allowed = recent.length < limit;
  if (allowed) recent.push(now);
  memory.set(key, recent);
  if (memory.size > 10_000) {
    for (const [k, v] of memory) if (v.every((t) => now - t >= windowMs)) memory.delete(k);
  }
  return allowed;
}

async function redisLimit(key: string, { limit, windowMs }: RateLimitOptions): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL as string;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN as string;
  // Fixed window: one counter per key per window.
  const bucket = `rl:${key}:${Math.floor(Date.now() / windowMs)}`;
  const res = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify([
      ["INCR", bucket],
      ["PEXPIRE", bucket, String(windowMs)],
    ]),
    cache: "no-store",
    signal: AbortSignal.timeout(1500),
  });
  if (!res.ok) throw new Error(`Upstash responded ${res.status}`);
  const [incr] = (await res.json()) as [{ result?: number; error?: string }, unknown];
  if (typeof incr?.result !== "number") throw new Error(incr?.error ?? "Unexpected Upstash reply");
  return incr.result <= limit;
}

export const sharedRateLimitEnabled = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
);

/** Returns true when the request is allowed. */
export async function rateLimit(key: string, options: RateLimitOptions): Promise<boolean> {
  if (!sharedRateLimitEnabled) return memoryLimit(key, options);
  try {
    return await redisLimit(key, options);
  } catch (err) {
    console.warn(JSON.stringify({ level: "warn", scope: "security", message: "rate limiter unavailable, allowing", error: String(err) }));
    return true;
  }
}

/**
 * The visitor's IP. On Vercel, x-real-ip / x-forwarded-for are set by Vercel's edge and
 * cannot be forged by the visitor. Elsewhere, put the site behind a proxy that sets them.
 */
export function clientIp(headers: Headers): string {
  return headers.get("x-real-ip") || headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}
