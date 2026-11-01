# Ragni Silks — website

Pattu saree website for **Ragni Silks, KPHB Hyderabad**: Kanchipuram pattu in every style, reels from
Instagram & YouTube, one-tap enquiries to WhatsApp. Sized for about 1 lakh visitors a day on **Vercel** —
pages are cached and refreshed on publish, so traffic is served from the CDN, not the database.

| Part | Tech | Folder |
| --- | --- | --- |
| Website + backend API | Next.js 16 (React 19, TypeScript), Tailwind CSS 4 | `apps/web` |
| Admin panel (sarees, reels, settings) | Sanity Studio | `apps/studio` |
| Shared types, catalogue, validation, reel rules | TypeScript + Zod | `packages/shared` |
| Enquiries database | Supabase Postgres (row-level security) | `database` |

## Quick start

```bash
nvm use            # Node 22
corepack enable    # provides pnpm
pnpm install
pnpm dev:web       # http://localhost:3000 — runs with SAMPLE data, no accounts needed
pnpm dev:studio    # http://localhost:3333 — admin panel (needs a Sanity project id)
pnpm test          # unit + API tests
```

Without keys the site uses sample sarees and reels and logs enquiries to the console. Each service turns
on when its keys are set (`apps/web/.env.example`, flags in `src/lib/env.ts`).

## Folder structure

```
ragni-silks/
├─ .github/                       ci.yml (audit, type-check, test, build) · dependabot.yml
├─ apps/
│  ├─ web/                         Next.js website + backend (deploys to Vercel)
│  │  ├─ public/brand/             Logo files
│  │  └─ src/
│  │     ├─ app/(site)/            Pages
│  │     │  ├─ page.tsx            Home
│  │     │  ├─ collections/[category]/  Category + Kanchipuram styles, 10 sarees per page
│  │     │  ├─ sarees/[code]/      Saree detail + enquiry
│  │     │  ├─ reels/  reels/[id]/ Reels grid · reel viewer with enquiry
│  │     │  ├─ enquire/            General enquiry form
│  │     │  └─ policies/[slug]/    Privacy, terms, refund, shipping
│  │     ├─ app/api/v1/            Backend API (thin handlers)
│  │     │  ├─ enquiries/          POST enquiry
│  │     │  ├─ revalidate/         Sanity webhook → refresh pages in seconds
│  │     │  ├─ cron/instagram-sync/  Hourly: new Instagram reels → "Reels to tag"
│  │     │  └─ payments/webhook/   Razorpay (phase 2, off)
│  │     ├─ server/
│  │     │  ├─ services/           Business logic + data access: catalogue, reel, settings,
│  │     │  │                      enquiry, notification, instagram
│  │     │  ├─ exceptions/         AppError types + { success, message, data, error } envelope
│  │     │  └─ core/               Logger
│  │     ├─ api/clients/           Browser → API calls (enquiries)
│  │     ├─ components/            UI by feature: layout, home, catalogue, saree, reels, enquiry, ui
│  │     ├─ lib/security/          request guard, rate limit, Turnstile, env audit
│  │     ├─ lib/                   env flags, Sanity, Supabase, URL helpers
│  │     └─ instrumentation.ts     start-up config/secret checks
│  └─ studio/                      Sanity admin: schemaTypes/ (saree, reel, category, style, siteSettings)
├─ packages/shared/src/            types · catalogue · site (business details) · schemas · reels · sample-data
├─ database/migrations/            0001_enquiries.sql
├─ tests/unit/ · tests/api/        Vitest
└─ docs/                           ARCHITECTURE.md · OWNER-CHECKLIST.md
```

**Rules**
- Pages and API routes stay thin: they call `server/services`, never Sanity or Supabase directly.
- Services throw `AppError`s; `withErrorHandling` turns them into the standard JSON envelope.
- Anything the website and admin both need lives in `packages/shared`.
- Server files import `server-only`, so secrets can never reach the browser bundle.

## Updating the shop's details

| What | Where |
| --- | --- |
| Phone, WhatsApp, address, timings, social links, show prices | Admin → **Site settings** (defaults: `packages/shared/src/site.ts`) |
| Categories and Kanchipuram styles | Admin → Categories / Styles (defaults: `packages/shared/src/catalogue.ts`) |
| Sarees, photos, prices, stock | Admin → Sarees |
| Reels, featured, schedule, rotation | Admin → Reels |
| Policy text | `apps/web/src/app/(site)/policies/[slug]/page.tsx` |
| Logo | `apps/web/public/brand/` |

## Adding an API (same steps every time)

1. Validation schema in `packages/shared/src/schemas.ts`.
2. Logic in `apps/web/src/server/services/<name>.service.ts`; throw `AppError` for controlled failures.
3. Route in `apps/web/src/app/api/v1/<name>/route.ts` wrapped in `withErrorHandling`, returning `ok(data)`.
4. Browser call in `apps/web/src/api/clients/<name>.ts`.
5. Test in `tests/api/`.

## Changing reels day by day

From the admin panel, no developer needed (rules in `packages/shared/src/reels.ts`):
**automatic** hourly Instagram import → *Reels to tag*; **Featured** pins the home hero; **Show from / until**
schedules; **In daily rotation** changes the hero at midnight IST; **Manual order** sorts. Publish refreshes
the site within seconds.

## Deploying to Vercel

1. Push to GitHub (repo owned by the business). Vercel → New Project → Import, Root Directory `apps/web`.
2. Add env vars from `apps/web/.env.example` (Production and Preview separately).
3. Supabase: run `database/migrations/0001_enquiries.sql`; copy the URL + service-role key (server only).
4. Sanity: create the project, set `SANITY_STUDIO_PROJECT_ID`, run `pnpm --filter @ragni/studio deploy`.
   Webhook → `https://<site>/api/v1/revalidate`, projection `{_type}`, shared secret.
5. Upgrade to **Vercel Pro** before launch (Hobby is non-commercial only; hourly cron needs Pro).
6. Work through the owner checklist in `SECURITY.md` (firewall rule, Upstash, Turnstile, 2-step verification).

## Security

Full details, owner checklist and incident steps: **[SECURITY.md](SECURITY.md)**. In short: HTTPS + strict
security headers, an enquiry API that rejects cross-site and oversized requests, a shared rate limit,
server-side validation, a database only the server can touch, signed webhooks, a start-up audit of secrets,
and dependency scanning in CI.
