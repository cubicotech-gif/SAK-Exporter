import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSettings, listProducts } from "@/lib/db";
import { prefs } from "@/lib/prefs";
import { classify, searchProducts } from "@/lib/search";
import { decodeVin } from "@/lib/vin";
import { findDest, normStock, quote, stockId } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import PartRequestForm from "@/components/PartRequestForm";
import HeaderSearch from "@/components/HeaderSearch";
import Icon from "@/components/Icons";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string; by?: string }> }) {
  const { q = "", by = "all" } = await searchParams;
  const query = q.trim().slice(0, 120);
  const [all, s, pf] = await Promise.all([listProducts(), getSettings(), prefs()]);

  // Stock ID → straight to the item
  const ns = normStock(query);
  if (/^S[MAP]\d{6}$/.test(ns)) {
    const hit = all.find((p) => normStock(stockId(p)) === ns);
    if (hit) redirect(`/inventory/${hit.slug}`);
  }

  const kind = by === "vin" ? "vin" : by === "part" ? "part" : by === "stock" ? "stock" : classify(query);
  const vin = kind === "vin" ? await decodeVin(query) : null;
  const hits = query ? searchProducts(all, query, { vin }) : [];
  const dest = findDest(s, pf.country, pf.port);
  const vehicle = vin ? [vin.make, vin.model, vin.year].filter(Boolean).join(" ") : "";

  return (
    <div className="auto-theme">
      <div className="page-head">
        <div className="wrap">
          <span className="eyebrow dark"><span className="dot" />{kind === "vin" ? "VIN search" : kind === "part" ? "Part number search" : kind === "stock" ? "Stock ID search" : "Search"}</span>
          <h1>{query ? <>Results for <span className="mono" style={{ fontSize: ".8em" }}>“{query}”</span></> : "Search our stock"}</h1>
          <div style={{ maxWidth: 720, marginTop: 22 }}><HeaderSearch initial={query} mode={by} /></div>
        </div>
      </div>
      <section className="block tight">
        <div className="wrap">
          {vin && (
            <div className={`vin-card ${vin.valid ? "" : "bad"}`}>
              <div className="ic"><Icon n={vin.valid ? "car" : "x"} size={28} /></div>
              <div>
                <small className="muted mono">{vin.vin}</small>
                {vin.valid ? (
                  <>
                    <h2>{vehicle || "Vehicle identified"}{vin.trim ? <span className="muted" style={{ fontWeight: 500 }}> · {vin.trim}</span> : null}</h2>
                    <div className="facts-row">
                      {vin.make && <span>Make: <b>{vin.make}</b></span>}
                      {vin.model && <span>Model: <b>{vin.model}</b></span>}
                      {vin.year && <span>Model year: <b>{vin.years.length > 1 && vin.source === "offline" ? vin.years.join(" or ") : vin.year}</b></span>}
                      {vin.engine && <span>Engine: <b>{vin.engine}</b></span>}
                      {vin.body && <span>Body: <b>{vin.body}</b></span>}
                      <span>Built in: <b>{vin.origin}</b></span>
                    </div>
                  </>
                ) : (
                  <><h2>That doesn&apos;t look like a valid VIN</h2><p className="muted" style={{ margin: 0 }}>A VIN has exactly 17 letters and numbers and never contains I, O or Q. Japanese-market cars often have a shorter chassis number (e.g. GUN126-1234567) — send it to us below and we&apos;ll look it up.</p></>
                )}
              </div>
              <a href="#request" className="btn">Request parts for this vehicle</a>
            </div>
          )}

          {hits.length > 0 ? (
            <>
              <div className="results-bar"><div><b>{hits.length}</b> <span className="muted">matching item{hits.length === 1 ? "" : "s"}{vin?.make ? ` for ${vehicle}` : ""}</span></div></div>
              <div className="cards">{hits.slice(0, 48).map((h) => <ProductCard key={h.p.id} p={h.p} cur={pf.cur} q={quote(h.p, s, dest)} dest={dest?.port.split(" (")[0]} why={h.why} />)}</div>
            </>
          ) : query ? (
            <div className="empty">
              <div className="ic"><Icon n="search" size={28} /></div>
              <h3>No listed stock matches {kind === "part" ? "that part number" : kind === "vin" ? "this vehicle yet" : "your search"}</h3>
              <p className="muted">That&apos;s normal for parts — most are sourced to order. Send the request below and we&apos;ll quote within 48 hours.</p>
            </div>
          ) : null}

          <div id="request" className="two" style={{ alignItems: "start", marginTop: 48 }}>
            <div>
              <span className="eyebrow"><span className="dot" />Sourcing desk</span>
              <h2 style={{ marginTop: 14 }}>{hits.length ? "Didn't find the exact one?" : "Let our buyers find it"}</h2>
              <p className="muted">Tell us your VIN, part number or vehicle. We check genuine and aftermarket stock with suppliers in Japan, the UAE, Korea, Germany, Thailand and China, then send you prices and photos — usually within 48 hours.</p>
              <ul className="ticks">
                <li><Icon n="check" size={16} />Fitment checked against your VIN before you pay</li>
                <li><Icon n="check" size={16} />Genuine, OEM-quality and used options</li>
                <li><Icon n="check" size={16} />Ship by courier, or together with a vehicle or machine</li>
              </ul>
              <p><Link href="/parts" className="arrow-link">Browse parts in stock <Icon n="arrow" size={16} /></Link></p>
            </div>
            <div className="panel"><PartRequestForm vin={vin?.valid ? vin.vin : kind === "vin" ? query : ""} partNo={kind === "part" ? query : ""} vehicle={vehicle} country={pf.country} port={pf.port?.split(" (")[0]} /></div>
          </div>
        </div>
      </section>
    </div>
  );
}
