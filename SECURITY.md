# Security — Ragni Silks website

What protects the site, what the owner must switch on, and what to do if something goes wrong.

## Built into the code

| Area | Protection | Where |
| --- | --- | --- |
| Transport | HTTPS only, HSTS (2 years, preload) | `apps/web/next.config.ts` |
| Browser | Content-Security-Policy (frames only Instagram, YouTube, Google Maps, Turnstile), `frame-ancestors 'none'`, nosniff, strict referrer, no camera/mic/location, COOP | `next.config.ts` |
| Enquiry API | Same-origin + `Sec-Fetch-Site` check, JSON-only (blocks cross-site HTML forms), 8 KB body limit, rate limit 5 / 10 min per visitor, server-side validation (Zod), honeypot, optional Cloudflare Turnstile | `app/api/v1/enquiries`, `lib/security/*` |
| Rate limit | Shared across all servers via Upstash Redis; per-instance memory fallback | `lib/security/rate-limit.ts` |
| Errors | Standard envelope; no stack traces or internals sent to the browser; API responses `no-store` | `server/exceptions/handlers.ts` |
| Webhooks & cron | Sanity webhook signature, Razorpay HMAC (timing-safe), cron `Bearer CRON_SECRET` (timing-safe) | `app/api/v1/*` |
| Secrets | Server-only modules (`server-only`), no secrets in `NEXT_PUBLIC_*`, start-up audit logs misconfiguration | `instrumentation.ts`, `lib/security/env-audit.ts` |
| Customer data | Only name, phone, message stored; IP reduced to 2 octets; phone never logged; consent checkbox + privacy policy (DPDP Act, 2023) | `enquiry.service.ts`, `/policies/privacy` |
| Database | RLS forced on, no policies, privileges revoked from `anon` / `authenticated` — only the server's service-role key can read or write | `database/migrations/0001_enquiries.sql` |
| Reels | Embeds built only for instagram.com / youtube.com links, loaded on tap, sandboxed iframes, YouTube no-cookie domain | `packages/shared/src/reels.ts`, `ReelPlayer.tsx` |
| Payments (later) | Gateway-hosted checkout only (card data never touches our server); verify webhook signature and amount server-side | `app/api/v1/payments/webhook` |
| Supply chain | `pnpm audit` in CI, Dependabot weekly, lockfile, patched-version overrides | `.github/`, `pnpm-workspace.yaml` |
| Reporting | `/.well-known/security.txt` | `apps/web/public/.well-known/` |

## Owner checklist before launch

- [ ] Every account in the **business's name** with **2-step verification**: Vercel, GitHub, domain registrar, Sanity, Supabase, Upstash, Resend, Cloudflare, Meta, Google.
- [ ] Vercel: Production env vars set; the start-up log shows no `"scope":"config"` errors.
- [ ] Vercel Firewall: rate-limit rule on `/api/v1/enquiries` (e.g. 20 requests / minute / IP → deny).
- [ ] Upstash Redis: create a free database, add `UPSTASH_REDIS_REST_URL` + `_TOKEN`.
- [ ] Cloudflare Turnstile: add the site key and secret (both or neither).
- [ ] Secrets (`CRON_SECRET`, `SANITY_REVALIDATE_SECRET`, `RAZORPAY_WEBHOOK_SECRET`): 32+ random characters each — `openssl rand -hex 32`.
- [ ] Sanity: invite staff individually (no shared login); give shop staff the **Editor** role, owners **Administrator**; in API → CORS origins allow only the studio URL and the website; use a dedicated robot token with Editor rights for the Instagram sync.
- [ ] Supabase: run the migration; never put the service-role key in the browser or in GitHub; turn on Point-in-Time Recovery or daily backups; set the retention job (end of the migration).
- [ ] GitHub: protect `main` (pull requests + CI must pass); enable secret scanning and Dependabot alerts.
- [ ] Replace the contact in `security.txt` with a security email.

## If something goes wrong

1. **A key or password leaked** — rotate it at the provider first, update it in Vercel, redeploy. For the Supabase service-role key, rotate the JWT secret in Supabase.
2. **Spam flood on the enquiry form** — turn on Vercel Firewall *Attack Challenge Mode*, tighten the firewall rule, check Turnstile is set.
3. **Defaced content** — in Sanity, open the document's history and restore the previous version; remove the user who made the change.
4. **Suspected data breach** — preserve logs (Vercel, Supabase), rotate keys, and assess with a lawyer whether the DPDP Act requires notifying the Data Protection Board and affected customers.
5. **Ex-developer or ex-staff** — remove them from every account above the same day and rotate shared secrets.

## Reviewed regularly

- Monthly: Dependabot PRs, `pnpm audit`, the two ignored advisories in `pnpm-workspace.yaml` (Sanity CLI only, no fix yet).
- Every 60 days: refresh the Instagram long-lived token.
- Yearly: renew `security.txt` `Expires`, review who has access to each account.
