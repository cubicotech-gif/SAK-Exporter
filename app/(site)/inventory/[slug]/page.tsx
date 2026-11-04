import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getSettings, listProducts } from "@/lib/db";
import { money, num } from "@/lib/format";
import Gallery from "@/components/Gallery";
import LeadForm from "@/components/LeadForm";
import MachineCard from "@/components/MachineCard";
import Icon from "@/components/Icons";

type P = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const p = await getProductBySlug((await params).slug);
  return p ? { title: p.title, description: p.description.slice(0, 155), openGraph: { images: p.images[0] ? [p.images[0]] : [] } } : {};
}

export default async function Machine({ params }: { params: P }) {
  const { slug } = await params;
  const [p, s, all] = await Promise.all([getProductBySlug(slug), getSettings(), listProducts()]);
  if (!p) notFound();
  const related = all.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 3);
  const deposit = p.price_usd ? Math.round((p.price_usd * s.deposit_percent) / 100) : null;
  const rows: [string, string][] = [
    ["Brand / model", [p.brand, p.model].filter(Boolean).join(" ")],
    ["Year", p.year ? String(p.year) : "—"],
    ["Condition", p.condition],
    ["Working hours", p.hours != null ? num(p.hours) + " h" : "—"],
    ["Located at", p.location || "—"],
    ["Category", p.category],
  ];
  const specs = Object.entries(p.specs ?? {});
  return (
    <div className="wrap detail-pad">
      <div className="crumbs"><Link href="/inventory">Inventory</Link> / <Link href={`/inventory?category=${encodeURIComponent(p.category)}`}>{p.category}</Link> / {p.title}</div>
      <div className="detail">
        <div>
          <Gallery images={p.images} alt={p.title} />
          <h1 style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", marginTop: 28 }}>{p.title}</h1>
          <p style={{ whiteSpace: "pre-line" }}>{p.description}</p>
          <h3>Key facts</h3>
          <table className="facts"><tbody>{rows.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
          {specs.length > 0 && (<><h3>Specifications</h3><table className="facts"><tbody>{specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table></>)}
          <h3>Terms for this machine</h3>
          <p>{p.terms || s.payment_terms}</p>
          <div className="note">Photos are of the actual unit or a representative unit of the same model. Ask us for a live video walk-around before you commit.</div>
        </div>
        <aside className="pricebox" id="order">
          <span className={`pill ${p.status}`}>{p.status === "available" ? "Available" : p.status === "reserved" ? "Reserved" : "Sold"}</span>
          <div className="big" style={{ marginTop: 10 }}>{money(p.price_usd)}</div>
          {p.price_usd != null && <p className="muted small" style={{ margin: "4px 0 0" }}>{p.price_note || "FOB China port"}</p>}
          {deposit != null && <p className="small" style={{ margin: "12px 0 0" }}>Deposit to confirm ({s.deposit_percent}%): <b>{money(deposit)}</b></p>}
          <hr style={{ border: 0, borderTop: "1px solid var(--line)", margin: "18px 0" }} />
          {p.status === "sold" ? (
            <p>This machine has been sold. <Link href="/contact"><u>Ask us for something similar</u></Link>.</p>
          ) : (
            <>
              <h3 style={{ fontSize: "1.2rem" }}>{p.status === "reserved" ? "Join the waiting list" : "Place an order request"}</h3>
              <LeadForm productId={p.id} mode="order" deposit={s.deposit_percent} cta={p.status === "reserved" ? "Ask about this machine" : "Place order request"} />
            </>
          )}
          <ul className="perks">
            <li><Icon n="shield" size={18} />Inspection report &amp; video before the balance</li>
            <li><Icon n="doc" size={18} />Invoice, packing list &amp; bill of lading included</li>
            <li><Icon n="lock" size={18} />Only {s.deposit_percent}% to confirm your order</li>
          </ul>
          <p className="small" style={{ marginTop: 16 }}>Prefer chat? <a href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent("Hi, I'm interested in: " + p.title)}`} target="_blank" rel="noopener"><u>WhatsApp us about this machine</u></a></p>
        </aside>
      </div>
      {p.status !== "sold" && (
        <div className="mbar"><div><b>{money(p.price_usd)}</b><small>{p.price_usd != null ? "FOB China" : "Ask for a quote"}</small></div><a href="#order" className="btn sm">Order this machine</a></div>
      )}
      {related.length > 0 && (<section style={{ padding: "0 0 64px" }}><h2>Similar machines</h2><div className="grid">{related.map((r) => <MachineCard key={r.id} p={r} />)}</div></section>)}
    </div>
  );
}
