import type { Metadata } from "next";
import Link from "next/link";
import { listProducts } from "@/lib/db";
import { CATEGORIES } from "@/lib/types";
import LotCard from "@/components/LotCard";

export const metadata: Metadata = { title: "Machinery inventory", description: "Excavators, loaders, bulldozers, trucks and cranes available now from China, with FOB prices in US dollars." };

type SP = Promise<Record<string, string | undefined>>;

export default async function Inventory({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const all = await listProducts();
  const brands = [...new Set(all.map((p) => p.brand))].filter(Boolean).sort();
  const q = (sp.q ?? "").toLowerCase().trim();
  const min = Number(sp.min) || 0;
  const max = Number(sp.max) || Infinity;
  const priced = min > 0 || max < Infinity;
  let list = all.filter(
    (p) =>
      (!sp.category || p.category === sp.category) &&
      (!sp.brand || p.brand === sp.brand) &&
      (!sp.status || p.status === sp.status) &&
      (!q || `${p.title} ${p.brand} ${p.model} ${p.location} ${p.category}`.toLowerCase().includes(q)) &&
      (!priced || (p.price_usd != null && p.price_usd >= min && p.price_usd <= max)),
  );
  const sort = sp.sort ?? "new";
  list = [...list].sort((a, b) =>
    sort === "low" ? (a.price_usd ?? 1e12) - (b.price_usd ?? 1e12)
    : sort === "high" ? (b.price_usd ?? 0) - (a.price_usd ?? 0)
    : sort === "year" ? (b.year ?? 0) - (a.year ?? 0)
    : sort === "hours" ? (a.hours ?? 1e9) - (b.hours ?? 1e9)
    : b.created_at.localeCompare(a.created_at));
  const filtered = Object.entries(sp).some(([k, v]) => k !== "sort" && v);
  const count = (c?: string) => all.filter((p) => !c || p.category === c).length;
  const catHref = (c?: string) => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries(sp)) if (v && k !== "category") u.set(k, v);
    if (c) u.set("category", c);
    const s = u.toString();
    return s ? `/inventory?${s}` : "/inventory";
  };

  return (
    <>
      <div className="page-head graticule">
        <div className="wrap">
          <span className="label o">Inventory · {all.length} lots</span>
          <h1>{sp.category ?? "All machinery"}</h1>
          <p>Every price is FOB China port in US dollars. Shipping to your port is quoted separately — just ask.</p>
          <div className="cats">
            <Link href={catHref()} className={!sp.category ? "on" : ""}>All <small>{count()}</small></Link>
            {CATEGORIES.map((c) => <Link key={c} href={catHref(c)} className={sp.category === c ? "on" : ""}>{c} <small>{count(c)}</small></Link>)}
          </div>
        </div>
      </div>
      <div className="wrap inv">
        <form className="filters form" method="get" role="search">
          <h3>Filter lots</h3>
          {sp.category && <input type="hidden" name="category" value={sp.category} />}
          <label htmlFor="q">Search</label>
          <input id="q" name="q" defaultValue={sp.q} placeholder="Komatsu, PC200, Tianjin…" />
          <label htmlFor="brand">Brand</label>
          <select id="brand" name="brand" defaultValue={sp.brand ?? ""}>
            <option value="">All brands</option>
            {brands.map((b) => <option key={b}>{b}</option>)}
          </select>
          <label>FOB price (US$)</label>
          <div className="row2">
            <input name="min" type="number" min={0} step={1000} placeholder="Min" defaultValue={sp.min} aria-label="Minimum price" />
            <input name="max" type="number" min={0} step={1000} placeholder="Max" defaultValue={sp.max} aria-label="Maximum price" />
          </div>
          <label htmlFor="status">Availability</label>
          <select id="status" name="status" defaultValue={sp.status ?? ""}>
            <option value="">Any</option><option value="available">Available</option><option value="reserved">Reserved</option><option value="sold">Sold</option>
          </select>
          <label htmlFor="sort">Sort by</label>
          <select id="sort" name="sort" defaultValue={sort}>
            <option value="new">Newest listed</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="year">Year: newest first</option><option value="hours">Hours: lowest first</option>
          </select>
          <button className="btn full">Apply filters</button>
          {filtered && <Link href="/inventory" className="btn ghost full" style={{ marginTop: 8 }}>Clear all</Link>}
        </form>
        <div>
          <div className="results-bar">
            <span className="label">{list.length} result{list.length === 1 ? "" : "s"}{q ? ` for “${sp.q}”` : ""}</span>
            <Link href="/contact" className="arrow-link small">Can&apos;t find it? Request a machine</Link>
          </div>
          {list.length === 0 ? (
            <div className="empty">
              <h3>No machines match those filters</h3>
              <p className="muted">Try clearing a filter, or tell us exactly what you need and we&apos;ll source it from our supplier yards.</p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                <Link href="/inventory" className="btn ghost">Clear filters</Link>
                <Link href="/contact" className="btn">Request a machine</Link>
              </div>
            </div>
          ) : (
            <div className="lots">{list.map((p) => <LotCard key={p.id} p={p} />)}</div>
          )}
        </div>
      </div>
    </>
  );
}
