import Link from "next/link";
import type { Product } from "@/lib/types";
import { divisionOf, isPart } from "@/lib/types";
import { fmt } from "@/lib/currency";
import { isNew, mileage, originCountry, flag, spec, stockId, type Quote } from "@/lib/catalog";
import { partNumberOf } from "@/lib/search";
import { FavButton } from "./client";
import Icon from "./Icons";
import { thumb } from "@/lib/images";

function metaChips(p: Product): string[] {
  if (isPart(p.category)) return [spec(p, "Part condition") || p.condition, spec(p, "Brand / maker")].filter(Boolean);
  const km = mileage(p);
  return [
    p.year ? String(p.year) : "",
    km != null ? `${km.toLocaleString("en-US")} km` : p.hours != null ? `${p.hours.toLocaleString("en-US")} h` : "",
    spec(p, "Engine (cc)") ? `${Number(spec(p, "Engine (cc)")).toLocaleString("en-US")} cc` : "",
    spec(p, "Transmission"),
    spec(p, "Fuel"),
    spec(p, "Steering") ? `${spec(p, "Steering") === "Right" ? "RHD" : "LHD"}` : "",
  ].filter(Boolean);
}

function Price({ p, cur, q, dest }: { p: Product; cur: string; q?: Quote | null; dest?: string }) {
  return (
    <div className="price">
      {fmt(p.price_usd, cur)}
      <small>{p.price_usd == null ? "Send an inquiry" : isPart(p.category) ? p.price_note || "per piece" : "FOB price"}</small>
      {q?.total != null && dest && <span className="total">Total to {dest}: <b>{fmt(q.total, cur)}</b></span>}
    </div>
  );
}

export function ProductCard({ p, cur, q, dest, why }: { p: Product; cur: string; q?: Quote | null; dest?: string; why?: string }) {
  const d = divisionOf(p.category);
  const pn = partNumberOf(p);
  return (
    <Link href={`/inventory/${p.slug}`} className={`card ${d}`}>
      <div className="ph">
        {p.images[0] ? <img src={thumb(p.images[0])} alt={p.title} loading="lazy" decoding="async" /> : <span className="noimg"><Icon n="box" size={34} /></span>}
        <span className={`tag ${d}`}>{p.category}</span>
        <FavButton slug={p.slug} />
        {p.status !== "available" ? <span className={`badge ${p.status} corner`}>{p.status}</span> : isNew(p) ? <span className="badge plain corner newb">New arrival</span> : null}
      </div>
      <div className="body">
        <div className="sid-row"><span className="sid">{stockId(p)}</span><span className="from">{flag(originCountry(p))} {originCountry(p)}</span></div>
        <h3>{p.title}</h3>
        {pn && <span className="pn">Part no. {pn}</span>}
        {why && <span className="why"><Icon n="check" size={14} />{why}</span>}
        <div className="meta">{metaChips(p).slice(0, 4).map((m) => <span key={m}>{m}</span>)}</div>
        <div className="foot"><Price p={p} cur={cur} q={q} dest={dest} /><span className="go"><Icon n="arrow" size={18} /></span></div>
      </div>
    </Link>
  );
}

/** Wide list row with the full spec line, like a stock-list view. */
export function ProductRow({ p, cur, q, dest, why }: { p: Product; cur: string; q?: Quote | null; dest?: string; why?: string }) {
  const d = divisionOf(p.category);
  const part = isPart(p.category);
  const km = mileage(p);
  const cells: [string, string][] = part
    ? [["Part no.", partNumberOf(p) || spec(p, "Engine code") || "—"], ["Condition", spec(p, "Part condition") || p.condition], ["Fits", (spec(p, "Fits").split(";")[0] || "—").trim()], ["Stock", spec(p, "Quantity available") ? `${spec(p, "Quantity available")} pcs` : "—"]]
    : [
      ["Year", p.year ? String(p.year) + (spec(p, "Registration") ? ` (${spec(p, "Registration").slice(5)})` : "") : "—"],
      [km != null ? "Mileage" : "Hours", km != null ? `${km.toLocaleString("en-US")} km` : p.hours != null ? `${p.hours.toLocaleString("en-US")} h` : "—"],
      ["Engine", spec(p, "Engine (cc)") ? `${Number(spec(p, "Engine (cc)")).toLocaleString("en-US")} cc` : spec(p, "Engine") || "—"],
      ["Trans.", spec(p, "Transmission") || "—"],
      ["Fuel", spec(p, "Fuel") || "—"],
      ["Steering", spec(p, "Steering") || "—"],
      ["Drive", spec(p, "Drive") || "—"],
      ["Model code", spec(p, "Model code") || p.model || "—"],
    ];
  return (
    <Link href={`/inventory/${p.slug}`} className={`row-card ${d}`}>
      <div className="ph">
        {p.images[0] ? <img src={thumb(p.images[0])} alt={p.title} loading="lazy" decoding="async" /> : <span className="noimg"><Icon n="box" size={30} /></span>}
        {p.status !== "available" && <span className={`badge ${p.status} corner`}>{p.status}</span>}
        {p.images.length > 1 && <span className="count-ph">{p.images.length} photos</span>}
      </div>
      <div className="mid">
        <div className="sid-row"><span className="sid">{stockId(p)}</span><span className={`tag ${d}`}>{p.category}</span>{isNew(p) && <span className="badge plain newb">New</span>}</div>
        <h3>{p.title}</h3>
        {why && <span className="why"><Icon n="check" size={14} />{why}</span>}
        <dl className="specline">{cells.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="loc"><Icon n="pin" size={14} />{flag(originCountry(p))} {p.location}</div>
      </div>
      <div className="side">
        <Price p={p} cur={cur} q={q} dest={dest} />
        {q && q.total == null && dest && q.freight == null && <small className="muted">Freight to {dest} on request</small>}
        <span className="btn sm">View details</span>
        <FavButton slug={p.slug} label />
      </div>
    </Link>
  );
}
