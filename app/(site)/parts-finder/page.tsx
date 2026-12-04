import type { Metadata } from "next";
import Link from "next/link";
import { listProducts } from "@/lib/db";
import { prefs } from "@/lib/prefs";
import { countBy, facets, scopeOf } from "@/lib/catalog";
import { fitsOf } from "@/lib/search";
import { PART_CATEGORIES } from "@/lib/types";
import PartRequestForm from "@/components/PartRequestForm";
import SearchPanel from "@/components/SearchPanel";
import Icon from "@/components/Icons";
import { thumb } from "@/lib/images";

export const metadata: Metadata = { title: "Parts finder — search by VIN or part number", description: "Find car parts by VIN, OEM part number, or make and model. Genuine and aftermarket parts sourced worldwide." };

export default async function PartsFinder() {
  const [all, pf] = await Promise.all([listProducts(), prefs()]);
  const parts = all.filter((p) => scopeOf(p) === "parts");
  const makes = countBy(parts, (p) => fitsOf(p).split(" ")[0] || p.brand);
  return (
    <div className="auto-theme">
      <div className="page-head">
        <div className="wrap">
          <span className="eyebrow dark"><span className="dot" />Parts finder</span>
          <h1>Find the exact part for your vehicle</h1>
          <p>Search by VIN, by the number on your old part, or by make and model. Not in stock? Our buyers source it worldwide.</p>
          <div className="finder-tabs">
            <form action="/search" className="ft">
              <input type="hidden" name="by" value="vin" />
              <label htmlFor="ft-vin"><Icon n="car" size={18} /> Search by VIN</label>
              <div className="ss-row"><input id="ft-vin" name="q" className="mono" placeholder="17-character VIN" maxLength={20} required /><button className="btn">Decode &amp; search</button></div>
              <small>On your registration card, the windscreen (driver&apos;s side) or the door pillar.</small>
            </form>
            <form action="/search" className="ft">
              <input type="hidden" name="by" value="part" />
              <label htmlFor="ft-pn"><Icon n="tag" size={18} /> Search by part number</label>
              <div className="ss-row"><input id="ft-pn" name="q" className="mono" placeholder="e.g. 04465-0K290 or 90915-YZZD4" required /><button className="btn">Find part</button></div>
              <small>Dashes and spaces don&apos;t matter. We also match cross-reference numbers.</small>
            </form>
          </div>
        </div>
      </div>

      <section className="block tight">
        <div className="wrap">
          <SearchPanel facets={facets(all)} initial="parts" fixed />
        </div>
      </section>

      <section className="block tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><h2 style={{ margin: 0 }}>Shop parts by category</h2></div>
          <div className="tiles">
            {PART_CATEGORIES.map((c) => {
              const n = parts.filter((p) => p.category === c).length;
              const img = parts.find((p) => p.category === c && p.images[0])?.images[0];
              return <Link key={c} href={`/parts?cat=${encodeURIComponent(c)}`} className="tile">{img ? <img src={thumb(img, 330)} alt="" loading="lazy" /> : <div className="tile-ph"><Icon n="gear" size={30} /></div>}<b>{c}</b><span>{n ? `${n} in stock` : "Sourced to order"}</span></Link>;
            })}
          </div>
          {makes.length > 0 && (
            <>
              <h3 style={{ marginTop: 36 }}>Parts for popular makes</h3>
              <div className="origins">{makes.map(([m, n]) => <Link key={m} href={`/parts?make=${encodeURIComponent(m)}`}>{m}<small>{n}</small></Link>)}</div>
            </>
          )}
        </div>
      </section>

      <section className="block white">
        <div className="wrap two" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow"><span className="dot" />Sourcing request</span>
            <h2 style={{ marginTop: 14 }}>Can&apos;t find it? We&apos;ll source it.</h2>
            <p className="muted">Most parts are sourced to order. Send your VIN or part number and we&apos;ll reply with genuine, aftermarket and used options, prices and delivery time.</p>
            <ol className="flow">
              <li><b>Send your request</b><span>VIN, part number or a photo of the old part.</span></li>
              <li><b>We match &amp; quote</b><span>Fitment checked; prices from several countries.</span></li>
              <li><b>Pay the invoice</b><span>Bank transfer — nothing charged online.</span></li>
              <li><b>Delivered</b><span>Courier to your door, or shipped with your vehicle.</span></li>
            </ol>
          </div>
          <div className="panel"><PartRequestForm country={pf.country} port={pf.port?.split(" (")[0]} /></div>
        </div>
      </section>
    </div>
  );
}
