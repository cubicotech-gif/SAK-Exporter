import type { Metadata } from "next";
import Link from "next/link";
import { listProducts } from "@/lib/db";
import { CATEGORIES } from "@/lib/types";
import MachineCard from "@/components/MachineCard";

export const metadata: Metadata = { title: "Machinery inventory", description: "Excavators, loaders, bulldozers, trucks and cranes available now from China." };

type SP = Promise<Record<string, string | undefined>>;

export default async function Inventory({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const all = await listProducts();
  const brands = [...new Set(all.map((p) => p.brand))].filter(Boolean).sort();
  const q = (sp.q ?? "").toLowerCase().trim();
  const min = Number(sp.min) || 0;
  const max = Number(sp.max) || Infinity;
  let list = all.filter(
    (p) =>
      (!sp.category || p.category === sp.category) &&
      (!sp.brand || p.brand === sp.brand) &&
      (!sp.status || p.status === sp.status) &&
      (!q || `${p.title} ${p.brand} ${p.model} ${p.location}`.toLowerCase().includes(q)) &&
      ((p.price_usd ?? 0) >= min) && ((p.price_usd ?? 0) <= max),
  );
  const sort = sp.sort ?? "new";
  list = [...list].sort((a, b) =>
    sort === "low" ? (a.price_usd ?? 1e12) - (b.price_usd ?? 1e12)
    : sort === "high" ? (b.price_usd ?? 0) - (a.price_usd ?? 0)
    : sort === "year" ? (b.year ?? 0) - (a.year ?? 0)
    : b.created_at.localeCompare(a.created_at));
  const filtered = Object.entries(sp).some(([k, v]) => k !== "sort" && v);

  return (
    <>
      <div className="page-head"><div className="wrap">
        <h1>Machinery inventory</h1>
        <p className="muted" style={{ margin: 0 }}>{all.length} machines listed · prices are FOB China port in US dollars</p>
        <div className="chipbar">
          <Link href="/inventory" className={!sp.category ? "on" : ""}>All</Link>
          {CATEGORIES.map((c) => <Link key={c} href={`/inventory?category=${encodeURIComponent(c)}`} className={sp.category === c ? "on" : ""}>{c}</Link>)}
        </div>
      </div></div>
      <div className="wrap inv">
        <form className="filters" method="get">
          <label htmlFor="q">Search</label>
          <input id="q" name="q" defaultValue={sp.q} placeholder="Komatsu, loader, Tianjin…" />
          <label htmlFor="category">Type</label>
          <select id="category" name="category" defaultValue={sp.category ?? ""}>
            <option value="">All types</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <label htmlFor="brand">Brand</label>
          <select id="brand" name="brand" defaultValue={sp.brand ?? ""}>
            <option value="">All brands</option>
            {brands.map((b) => <option key={b}>{b}</option>)}
          </select>
          <label>Price (US$)</label>
          <div className="row2">
            <input name="min" type="number" min={0} placeholder="Min" defaultValue={sp.min} />
            <input name="max" type="number" min={0} placeholder="Max" defaultValue={sp.max} />
          </div>
          <label htmlFor="status">Availability</label>
          <select id="status" name="status" defaultValue={sp.status ?? ""}>
            <option value="">Any</option><option value="available">Available</option><option value="reserved">Reserved</option><option value="sold">Sold</option>
          </select>
          <label htmlFor="sort">Sort by</label>
          <select id="sort" name="sort" defaultValue={sort}>
            <option value="new">Newest listed</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="year">Year: newest</option>
          </select>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button className="btn sm">Apply</button>
            {filtered && <Link href="/inventory" className="btn sm ghost">Clear</Link>}
          </div>
        </form>
        <div>
          {list.length === 0 ? (
            <div className="empty"><p><b>No machines match those filters.</b></p><p>Try clearing them, or <Link href="/contact"><u>tell us what you need</u></Link> and we&apos;ll source it.</p></div>
          ) : (
            <><p className="muted small">{list.length} result{list.length > 1 ? "s" : ""}</p><div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))" }}>{list.map((p) => <MachineCard key={p.id} p={p} />)}</div></>
          )}
        </div>
      </div>
    </>
  );
}
