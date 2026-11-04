import Link from "next/link";
import type { Product } from "@/lib/types";
import { money, num } from "@/lib/format";

export default function MachineCard({ p }: { p: Product }) {
  return (
    <Link href={`/inventory/${p.slug}`} className="mcard">
      <div className="ph">
        {p.images[0] && <img src={p.images[0]} alt={p.title} loading="lazy" />}
        {p.status !== "available" && <span className={`badge ${p.status}`}>{p.status}</span>}
      </div>
      <div className="body">
        <h3>{p.title}</h3>
        <div className="meta">
          {[p.year, p.hours != null ? `${num(p.hours)} h` : null, p.location].filter(Boolean).join(" · ")}
        </div>
        <div className="price">{money(p.price_usd)}{p.price_usd != null && <small>FOB</small>}</div>
      </div>
    </Link>
  );
}
