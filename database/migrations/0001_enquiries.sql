-- Enquiries submitted from the website.
-- Run in Supabase: SQL editor → paste → Run (or `supabase db push` with the CLI).

create table if not exists public.enquiries (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 2 and 80),
  phone        text not null check (char_length(phone) between 10 and 15),
  saree_code   text check (char_length(saree_code) <= 32),
  reel_url     text check (char_length(reel_url) <= 300),
  saree_type   text check (char_length(saree_type) <= 60),
  occasion     text check (char_length(occasion) <= 40),
  message      text check (char_length(message) <= 1000),
  reply_via    text not null default 'whatsapp' check (reply_via in ('whatsapp', 'call')),
  source_path  text check (char_length(source_path) <= 200),
  ip_hint      text,          -- first two octets only (data minimisation)
  user_agent   text check (char_length(user_agent) <= 200),
  status       text not null default 'new' check (status in ('new', 'contacted', 'converted', 'closed')),
  handled_by   text,
  notes        text
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);

-- ---------------------------------------------------------------------------
-- Access control
-- Row-level security ON with no policies, AND table privileges revoked from the
-- public roles: the browser (anon key) and signed-in Supabase users can do nothing.
-- Only the website's server, using the service-role key, can insert or read.
-- ---------------------------------------------------------------------------
alter table public.enquiries enable row level security;
alter table public.enquiries force row level security;
revoke all on table public.enquiries from anon, authenticated;

-- ---------------------------------------------------------------------------
-- Retention (DPDP Act, 2023: keep personal data only as long as needed).
-- Agree the period with the shop owner, then enable the pg_cron extension
-- (Database → Extensions → pg_cron) and run:
--
--   select cron.schedule(
--     'delete-old-enquiries', '30 20 * * *',      -- 02:00 IST daily
--     $$ delete from public.enquiries where created_at < now() - interval '12 months' $$
--   );
-- ---------------------------------------------------------------------------
