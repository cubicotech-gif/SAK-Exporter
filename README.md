# SAK Exporters

Export marketplace with two divisions:
1. **Heavy machinery**: excavators, loaders, dozers, trucks and cranes (mostly from China).
2. **Cars & auto parts**: vehicles and parts sourced from any country (Japan, UAE, Korea, Germany, Thailand, China…). Customers can search by **VIN**, **OEM part number** (with or without dashes, including cross-reference numbers), **stock ID**, make or model.
Next.js 15 (App Router, TypeScript) · Supabase (Postgres + Storage) · deploys on Vercel.

Design: our own rounded, soft-surface theme (Plus Jakarta Sans / Inter / JetBrains Mono). Machinery is orange and cars & parts are blue.

### How buying works (a used-car exporter workflow, in our own design)
- Top bar: live stock count, **Ship to** (country and port) and **currency**, all saved in cookies.
- Header search with modes: Everything / Stock ID / VIN / Part number. Typing a stock ID (e.g. `SA-471610`) jumps straight to the item.
- Listings: advanced search with a live match count, filters, shop by make, price band or origin country, list or grid view, sorting and paging. When a destination is set, every listing shows the **total price to your port**.
- Item page: gallery, stock ID, quick facts, full spec sheet (chassis number masked), features checklist, part fitment and cross-references, favourites, share and print.
- **Total price calculator**: FOB + freight (by vehicle or machine size, or parts by weight) + marine insurance + pre-shipment inspection (required automatically where the country needs it), with the deposit and balance split.
- **Buy now** sends an order (no payment online). Admin opens the lead and prints a **proforma invoice** (`/admin/invoice/[id]`) with the quote, due date and bank details.
- Parts finder (VIN decode via the free NHTSA vPIC API, with an offline fallback), part sourcing requests, shipping schedule, favourites and recently viewed (stored in the browser).

## Pages
Public: Home · Machinery · Cars · Parts · All stock · Item detail and order · Search (VIN / part no. / stock ID) · Parts finder · Shipping schedule · Favourites · How to buy · About · Contact · legal pages
Admin (`/admin`, password protected): Dashboard · Inventory (structured vehicle and part fields, features) · Orders & leads (pipeline, notes, proforma invoice) · Customers · Content & settings (freight table, shipping schedule, insurance %, inspection fee, payment days, invoice bank details)

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000 — runs on demo data, admin password: admin123
```

## Go live
1. **Supabase**: create a project, run `supabase/schema.sql` in the SQL editor.
2. **Vercel**: import this repo and set the env vars from `.env.example`
   (`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`).
3. Open `/admin` → Dashboard → **Import demo inventory** to load sample machines, vehicles and parts, then edit or delete them.
4. Admin → Content: enter your real **freight table**, **shipping schedule** and **bank details for proforma invoices**.

No database change is needed for the cars & parts division: vehicle and part details are stored in the product's `specs` JSON, and the new settings live in the `settings` JSON.

Without Supabase variables the site uses an in-memory demo store (resets on restart).
If Supabase is configured but unreachable or the tables are missing, public pages fall back to demo machines instead of crashing, and the admin dashboard shows the exact database error.

**New-lead e-mails:** set `RESEND_API_KEY` and `NOTIFY_EMAIL` (and `NOTIFY_FROM` on a verified domain) to get an e-mail for every order/enquiry.
In production, admin login is disabled until `ADMIN_PASSWORD` is set.

## Notes
- All database access is server-side with the service-role key; RLS is enabled with no public policies.
- Admin auth is a temporary shared password (signed httpOnly cookie). Replace with Supabase Auth later.
- Demo photos are hotlinked from Wikimedia Commons. Replace them with your own via the admin panel.
- Demo part numbers, fitment, prices, freight rates and sailings are examples only. Check them before using real stock.
- Legal pages are templates: have a lawyer review before launch. Company address/phone/email are placeholders (Admin → Site content).
- Payment gateway: orders currently create a lead; the deposit is collected manually. Add the gateway in `app/actions/lead.ts` / a new `/pay/[ref]` page.
