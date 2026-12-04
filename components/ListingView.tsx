import Link from "next/link";
import { getSettings, listProducts } from "@/lib/db";
import { prefs } from "@/lib/prefs";
import { SCOPES, SORTS, PRICE_BANDS, applyFilters, sortList, countBy, scopeOf, originCountry, flag, facets, findDest, quote, spec, type Params, type Scope } from "@/lib/catalog";
import { ProductCard, ProductRow } from "./ProductCard";
import SearchPanel from "./SearchPanel";
import Icon from "./Icons";

const PER_PAGE = 24;

export default async function ListingView({ scope, sp, intro }: { scope: Scope; sp: Params; intro?: string }) {
  const [all, s, pf] = await Promise.all([listProducts(), getSettings(), prefs()]);
  const S = SCOPES[scope];
  const scoped = scope === "all" ? all : all.filter((p) => scopeOf(p) === scope);
  const filtered = sortList(applyFilters(all, sp, scope), sp.sort);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const page = Math.min(Math.max(1, Number(sp.page) || 1), pages);
  const list = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const view = sp.view === "grid" ? "grid" : "list";
  const dest = findDest(s, pf.country, pf.port);
  const destLabel = dest ? dest.port.split(" (")[0] : undefined;

  const href = (patch: Params) => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...sp, ...patch })) if (v) u.set(k, v);
    if (!("page" in patch)) u.delete("page");
    const q = u.toString();
    return `${S.href}${q ? `?${q}` : ""}`;
  };
  const active = Object.entries(sp).filter(([k, v]) => v && !["sort", "view", "page"].includes(k));
  const labels: Record<string, string> = { cat: "Type", make: "Make", model: "Model", steer: "Steering", fuel: "Fuel", trans: "Transmission", from: "Ships from", pf: "Min $", pt: "Max $", yf: "From", yt: "To", km: "Max km", q: "Keyword", status: "Status", cond: "Condition" };

  const makes = countBy(scoped, (p) => p.brand);
  const types = countBy(scoped, (p) => p.category);
  const origins = countBy(scoped, (p) => originCountry(p));
  const isCars = scope === "cars";
  const fuels = isCars ? countBy(scoped, (p) => spec(p, "Fuel")) : [];
  const trans = isCars ? countBy(scoped, (p) => spec(p, "Transmission")) : [];

  return (
    <div className={scope === "cars" || scope === "parts" ? "auto-theme" : undefined}>
      <div className="page-head">
        <div className="wrap">
          <span className="eyebrow dark"><span className="dot" />{scoped.filter((p) => p.status !== "sold").length} {S.noun} in stock</span>
          <h1>{sp.make ? `${sp.make} ` : ""}{sp.model ? `${sp.model} ` : ""}{sp.cat ?? S.title}</h1>
          <p>{intro ?? "Prices are FOB the port of origin in US dollars. Choose your destination at the top of the page to see the total price delivered to your port."}</p>
          <div className="cats">
            <Link href={href({ cat: undefined })} className={!sp.cat ? "on" : ""}>All <small>{scoped.length}</small></Link>
            {types.map(([c, n]) => <Link key={c} href={href({ cat: c })} className={sp.cat === c ? "on" : ""}>{c} <small>{n}</small></Link>)}
          </div>
        </div>
      </div>

      {scope !== "all" && (
        <div className="wrap" style={{ marginTop: -36, position: "relative", zIndex: 2 }}>
          <SearchPanel facets={facets(all)} initial={scope} fixed sp={sp} />
        </div>
      )}

      <div className="wrap inv">
        <aside className="side-col">
          <form className="filters form" method="get">
            <h3>Refine</h3>
            {Object.entries(sp).filter(([k, v]) => v && ["cat", "make", "model", "sort", "view"].includes(k)).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
            <label htmlFor="f-q">Keyword, stock ID or part no.</label>
            <input id="f-q" name="q" defaultValue={sp.q} placeholder={scope === "parts" ? "04465-0K290, brake pads…" : "Hilux, PC200, SA-123456…"} />
            {isCars && (
              <>
                <label htmlFor="f-steer">Steering</label>
                <select id="f-steer" name="steer" defaultValue={sp.steer ?? ""}><option value="">Any</option><option value="Right">Right-hand drive</option><option value="Left">Left-hand drive</option></select>
                <div className="row2">
                  <div><label htmlFor="f-fuel">Fuel</label><select id="f-fuel" name="fuel" defaultValue={sp.fuel ?? ""}><option value="">Any</option>{fuels.map(([f]) => <option key={f}>{f}</option>)}</select></div>
                  <div><label htmlFor="f-trans">Gearbox</label><select id="f-trans" name="trans" defaultValue={sp.trans ?? ""}><option value="">Any</option>{trans.map(([f]) => <option key={f}>{f}</option>)}</select></div>
                </div>
                <label htmlFor="f-km">Max mileage (km)</label>
                <select id="f-km" name="km" defaultValue={sp.km ?? ""}><option value="">Any</option>{[30000, 50000, 80000, 100000, 150000, 200000].map((k) => <option key={k} value={k}>{k.toLocaleString("en-US")} km</option>)}</select>
              </>
            )}
            {scope === "parts" && (
              <>
                <label htmlFor="f-cond">Condition</label>
                <select id="f-cond" name="cond" defaultValue={sp.cond ?? ""}><option value="">Any</option><option value="New">New</option><option value="Used">Used</option><option value="Reconditioned">Reconditioned</option></select>
              </>
            )}
            <label htmlFor="f-from">Ships from</label>
            <select id="f-from" name="from" defaultValue={sp.from ?? ""}><option value="">Any country</option>{origins.map(([c, n]) => <option key={c} value={c}>{c} ({n})</option>)}</select>
            <label>Price (US$)</label>
            <div className="row2">
              <input name="pf" type="number" min={0} placeholder="Min" defaultValue={sp.pf} aria-label="Minimum price" />
              <input name="pt" type="number" min={0} placeholder="Max" defaultValue={sp.pt} aria-label="Maximum price" />
            </div>
            {scope !== "parts" && (
              <>
                <label>Year</label>
                <div className="row2">
                  <input name="yf" type="number" min={1980} max={2030} placeholder="From" defaultValue={sp.yf} aria-label="Year from" />
                  <input name="yt" type="number" min={1980} max={2030} placeholder="To" defaultValue={sp.yt} aria-label="Year to" />
                </div>
              </>
            )}
            <label htmlFor="f-status">Availability</label>
            <select id="f-status" name="status" defaultValue={sp.status ?? ""}><option value="">Any (hide sold last)</option><option value="available">Available only</option><option value="reserved">Reserved</option><option value="sold">Sold</option></select>
            <button className="btn full">Apply filters</button>
          </form>

          <div className="side-box">
            <h4>Shop by make</h4>
            <ul className="make-list">{makes.slice(0, 16).map(([m, n]) => <li key={m}><Link href={href({ make: m, model: undefined })} className={sp.make === m ? "on" : ""}><span>{m}</span><small>{n}</small></Link></li>)}</ul>
          </div>
          <div className="side-box">
            <h4>Shop by price</h4>
            <ul className="make-list">{PRICE_BANDS.map(([l, a, b]) => {
              const n = scoped.filter((p) => p.price_usd != null && p.price_usd >= a && p.price_usd < b).length;
              return n ? <li key={l}><Link href={href({ pf: String(a), pt: b < 1e9 ? String(b) : undefined })}><span>{l}</span><small>{n}</small></Link></li> : null;
            })}</ul>
          </div>
          <div className="side-box">
            <h4>Ships from</h4>
            <div className="flags">{origins.map(([c, n]) => <Link key={c} href={href({ from: c })} className={sp.from === c ? "on" : ""}>{flag(c)} {c} <small>{n}</small></Link>)}</div>
          </div>
        </aside>

        <div>
          <div className="results-bar">
            <div>
              <b>{filtered.length.toLocaleString("en-US")}</b> <span className="muted">result{filtered.length === 1 ? "" : "s"}{dest ? ` · totals shown to ${dest.port}, ${dest.country}` : ""}</span>
            </div>
            <div className="rb-tools">
              <form method="get" className="sortf">
                {Object.entries(sp).filter(([k, v]) => v && k !== "sort" && k !== "page").map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
                <select name="sort" defaultValue={sp.sort ?? "new"} aria-label="Sort">{SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
                <button className="btn ghost sm">Sort</button>
              </form>
              <div className="seg sm">
                <Link href={href({ view: "list" })} className={view === "list" ? "on" : ""} aria-label="List view">List</Link>
                <Link href={href({ view: "grid" })} className={view === "grid" ? "on" : ""} aria-label="Grid view">Grid</Link>
              </div>
            </div>
          </div>
          {active.length > 0 && (
            <div className="active-f">
              {active.map(([k, v]) => <Link key={k} href={href({ [k]: undefined })} className="chip-btn">{labels[k] ?? k}: {v} ✕</Link>)}
              <Link href={S.href} className="clear">Clear all</Link>
            </div>
          )}
          {!dest && <div className="dest-hint"><Icon n="ship" size={18} /> Select <b>Ship to</b> at the top of the page to see the total price (C&amp;F) to your port on every item.</div>}

          {list.length === 0 ? (
            <div className="empty">
              <div className="ic"><Icon n="search" size={28} /></div>
              <h3>No items match those filters</h3>
              <p className="muted">Clear a filter, or send us a request and our sourcing team will find it for you — usually within 48 hours.</p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                <Link href={S.href} className="btn ghost">Clear filters</Link>
                <Link href={scope === "parts" || scope === "cars" ? "/parts-finder" : "/contact"} className="btn">Request it</Link>
              </div>
            </div>
          ) : view === "grid" ? (
            <div className="cards">{list.map((p) => <ProductCard key={p.id} p={p} cur={pf.cur} q={quote(p, s, dest)} dest={destLabel} />)}</div>
          ) : (
            <div className="rows">{list.map((p) => <ProductRow key={p.id} p={p} cur={pf.cur} q={quote(p, s, dest)} dest={destLabel} />)}</div>
          )}

          {pages > 1 && (
            <nav className="pager" aria-label="Pages">
              {page > 1 && <Link href={href({ page: String(page - 1) })}>← Prev</Link>}
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => <Link key={n} href={href({ page: String(n) })} className={n === page ? "on" : ""}>{n}</Link>)}
              {page < pages && <Link href={href({ page: String(page + 1) })}>Next →</Link>}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
