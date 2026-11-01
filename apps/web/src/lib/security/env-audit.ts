/**
 * Checks the server's configuration at start-up and reports problems in the logs.
 * It never prints secret values — only the names of variables.
 */

export interface AuditFinding {
  level: "error" | "warn";
  message: string;
}

/** Public (browser-visible) variables that are allowed to exist. */
const ALLOWED_PUBLIC = new Set([
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  "NEXT_PUBLIC_SANITY_DATASET",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
]);

const SECRET_WORDS = /SECRET|TOKEN|PASSWORD|SERVICE_ROLE|PRIVATE|API_KEY/i;

export function auditEnv(env: Record<string, string | undefined>, production: boolean): AuditFinding[] {
  const findings: AuditFinding[] = [];

  // 1. A secret accidentally named NEXT_PUBLIC_* would be shipped to every browser.
  for (const name of Object.keys(env)) {
    if (name.startsWith("NEXT_PUBLIC_") && !ALLOWED_PUBLIC.has(name) && SECRET_WORDS.test(name)) {
      findings.push({ level: "error", message: `${name} looks like a secret but is public (NEXT_PUBLIC_). Rename it and rotate the value.` });
    }
  }

  if (!production) return findings;

  // 2. Production needs these, or customers' enquiries cannot be saved.
  const required: [string, string][] = [
    ["NEXT_PUBLIC_SITE_URL", "canonical links and sitemap"],
    ["SUPABASE_URL", "saving enquiries"],
    ["SUPABASE_SERVICE_ROLE_KEY", "saving enquiries"],
  ];
  for (const [name, why] of required) {
    if (!env[name]) findings.push({ level: "error", message: `${name} is missing (needed for ${why}).` });
  }

  if (env.NEXT_PUBLIC_SITE_URL && !env.NEXT_PUBLIC_SITE_URL.startsWith("https://")) {
    findings.push({ level: "error", message: "NEXT_PUBLIC_SITE_URL must use https:// in production." });
  }

  // 3. Recommended protections.
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) {
    findings.push({ level: "warn", message: "Upstash Redis not set: the enquiry rate limit only counts per server instance." });
  }
  if (Boolean(env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) !== Boolean(env.TURNSTILE_SECRET_KEY)) {
    findings.push({ level: "error", message: "Set both NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY, or neither." });
  } else if (!env.TURNSTILE_SECRET_KEY) {
    findings.push({ level: "warn", message: "Turnstile not set: the enquiry form relies on the honeypot and rate limit only." });
  }
  if (env.NEXT_PUBLIC_SANITY_PROJECT_ID && !env.SANITY_REVALIDATE_SECRET) {
    findings.push({ level: "warn", message: "SANITY_REVALIDATE_SECRET not set: published changes appear only after the hourly refresh." });
  }
  if (env.INSTAGRAM_ACCESS_TOKEN && !env.CRON_SECRET) {
    findings.push({ level: "error", message: "CRON_SECRET is missing, so the Instagram sync cannot run." });
  }
  for (const name of ["SANITY_REVALIDATE_SECRET", "CRON_SECRET", "RAZORPAY_WEBHOOK_SECRET"]) {
    const value = env[name];
    if (value && value.length < 32) findings.push({ level: "error", message: `${name} is too short — use at least 32 random characters.` });
  }

  return findings;
}
