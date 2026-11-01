# Database (Supabase Postgres)

Only customer **enquiries** live here. Sarees, reels and settings live in the Sanity admin panel.

| Folder | Contents |
| --- | --- |
| `migrations/` | SQL run in order, once per environment. `0001_enquiries.sql` creates the table and turns on row-level security. |

Apply a migration: Supabase dashboard → SQL editor → paste the file → Run.
(With the Supabase CLI: `supabase db push`, after linking the project.)

Row-level security is on with **no** public policies, so the browser can never read or write enquiries —
only the website's server, using the service-role key, can.
