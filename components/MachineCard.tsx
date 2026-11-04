import Link from "next/link";
import type { Product } from "@/lib/types";
import { money, num } from "@/lib/format";
import Icon from "./Icons";

export default function MachineCard({ p }: { p: Product }) {
  return (
    <Link href={`/inventory/${p.slug}`} className="mcard">
      <div className="ph">
        {p.images[0] && <img src={p.images[0]} alt={p.title} loading="lazy" />}
        {p.status !== "available" && <span className={`badge ${p.status}`}>{p.status}</span>}
        <span className="cat-tag">{p.category}</span>
      </div>
      <div className="body">
        <h3>{p.title}</h3>
        <div className="chips">
          {p.year && <span><Icon n="cal" size={14} />{p.year}</span>}
          {p.hours != null && <span><Icon n="clock" size={14} />{num(p.hours)} h</span>}
          {p.location && <span><Icon n="pin" size={14} />{p.location}</span>}
        </div>
        <div className="price-row">
          <div className="price">{money(p.price_usd)}{p.price_usd != null && <small>FOB</small>}</div>
          <span className="go"><Icon n="arrow" size={18} /></span>
        </div>
      </div>
    </Link>
  );
}
