# Architecture

```
Customer (phone / desktop)
        │
        ▼
Vercel CDN ── Next.js (apps/web)
        ├─ Pages: rendered on the server, cached; refreshed by the Sanity webhook or hourly
        └─ /api/v1/*: enquiries · revalidate · cron/instagram-sync · payments/webhook
                │
                ▼
        server/services  (business rules + data access)
          │           │            │              │
          ▼           ▼            ▼              ▼
       Sanity      Supabase      Resend      Instagram API
    (catalogue,  (enquiries,   (email to     (new reels → admin;
     reels,       RLS locked)   the shop)     video embeds load on tap)
     settings)
```

## Load

About 1 lakh visitors/day is roughly 1–2 requests a second on average. Pages are cached at Vercel's edge and
Sanity reads are tagged and cached, so the CMS is called only when content changes. Only enquiries reach
Supabase. Reels play from Instagram/YouTube, so video traffic never touches our servers.

## Flows

**Browsing** — page → `server/services/catalogue.service.ts` → Sanity (cached) or sample data → components.
Filters live in the URL (`?style=meenakari&fabric=pure-pattu&page=2`), validated in `lib/url.ts`.

**Enquiry** — `EnquiryForm` → `api/clients/enquiries.ts` → `POST /api/v1/enquiries`:
same-origin → rate limit (5 / 10 min / IP) → size + JSON → `enquiry.service`: Zod validation, honeypot,
Turnstile → insert into Supabase → email alert (best-effort). Response:
`{ success, message, data, error }`; validation errors carry `error.fields`.

**Reels** — staff paste links, or the hourly cron imports new Instagram reels (`createIfNotExists`, never
overwrites staff edits). `selectHeroReel()`: featured → today's rotation (IST) → newest.

**Publishing** — Sanity Publish → signed webhook → `/api/v1/revalidate` → `revalidateTag(type)`.

## Payments (phase 2)

Price and stock fields already exist. Create the Razorpay order on the server (amount read from Sanity, never
from the browser), open hosted checkout, and let the signed webhook mark the saree Reserved / Sold. Fill in the
policy pages first — gateways check them.
