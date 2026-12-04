# SAK Exporters

Website for exporting construction machinery (excavators, loaders, dozers, trucks, cranes) from China worldwide.
Next.js 15 (App Router, TypeScript) · Supabase (Postgres + Storage) · deploys on Vercel.

Design: the **Manifest** theme — ink navy + container orange, Space Grotesk / Inter / JetBrains Mono, departures-board inventory, lot numbers and port codes, shipping-route graphics.

## Pages
Public: Home · Inventory (filters) · Machine detail + order form · How it works · About · Contact · Terms · Privacy · Payment & Refunds · Cookies
Admin (`/admin`, password protected): Dashboard · Inventory (add / edit / delete / status) · Orders & leads (CRM pipeline + notes) · Customers · Site content

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000 — runs on demo data, admin password: admin123
```

## Go live
1. **Supabase**: create a project, run `supabase/schema.sql` in the SQL editor.
2. **Vercel**: import this repo and set the env vars from `.env.example`
   (`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`).
3. Open `/admin` → Dashboard → **Import demo inventory** to load sample machines, then edit/delete them.

Without Supabase variables the site uses an in-memory demo store (resets on restart).
If Supabase is configured but unreachable or the tables are missing, public pages fall back to demo machines instead of crashing, and the admin dashboard shows the exact database error.

**New-lead e-mails:** set `RESEND_API_KEY` and `NOTIFY_EMAIL` (and `NOTIFY_FROM` on a verified domain) to get an e-mail for every order/enquiry.
In production, admin login is disabled until `ADMIN_PASSWORD` is set.

## Notes
- All database access is server-side with the service-role key; RLS is enabled with no public policies.
- Admin auth is a temporary shared password (signed httpOnly cookie). Replace with Supabase Auth later.
- Demo photos are hotlinked from Wikimedia Commons — replace with your own via the admin panel.
- Legal pages are templates: have a lawyer review before launch. Company address/phone/email are placeholders (Admin → Site content).
- Payment gateway: orders currently create a lead; the deposit is collected manually. Add the gateway in `app/actions/lead.ts` / a new `/pay/[ref]` page.
