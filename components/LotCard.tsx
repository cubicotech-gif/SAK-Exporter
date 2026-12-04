import Link from "next/link";
import type { Product } from "@/lib/types";
import { compact, lotNo, money, portCode } from "@/lib/format";
import Icon from "./Icons";

export default function LotCard({ p }: { p: Product }) {
  return (
    <Link href={`/inventory/${p.slug}`} className="lot">
      <div className="lot-top"><span>LOT <b>{lotNo(p.slug)}</b></span><span>{portCode(p.location)}</span></div>
      <div className="ph">
        {p.images[0] && <img src={p.images[0]} alt={p.title} loading="lazy" decoding="async" />}
        {p.status !== "available" && <span className={`stamp ${p.status}`}>{p.status}</span>}
        <span className="cat">{p.category}</span>
      </div>
      <div className="body">
        <h3>{p.title}</h3>
        <div className="specs">
          <div><small>Year</small><span>{p.year ?? "—"}</span></div>
          <div><small>Hours</small><span>{p.hours != null ? compact(p.hours) : "—"}</span></div>
          <div><small>Cond.</small><span>{p.condition}</span></div>
        </div>
        <div className="foot">
          <div className="price">{money(p.price_usd)}{p.price_usd != null && <small>FOB {p.location.toUpperCase()}</small>}</div>
          <span className="go"><Icon n="arrow" size={18} /></span>
        </div>
      </div>
    </Link>
  );
}
