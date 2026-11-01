/**
 * Runs once when a server instance starts (Next.js instrumentation hook).
 * Logs configuration problems so they show up in Vercel's logs at deploy time.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { auditEnv } = await import("@/lib/security/env-audit");
  const production = process.env.VERCEL_ENV === "production" || (process.env.NODE_ENV === "production" && !process.env.VERCEL_ENV);
  for (const finding of auditEnv(process.env, production)) {
    const line = JSON.stringify({ time: new Date().toISOString(), level: finding.level, scope: "config", message: finding.message });
    if (finding.level === "error") console.error(line);
    else console.warn(line);
  }
}
