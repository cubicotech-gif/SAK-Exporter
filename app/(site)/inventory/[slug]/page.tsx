import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getSettings, listProducts } from "@/lib/db";
import { lotNo, money, num, portCode } from "@/lib/format";
import Gallery from "@/components/Gallery";
import LeadForm from "@/components/LeadForm";
import LotCard from "@/components/LotCard";
import Icon from "@/components/Icons";

type P = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const p = await getProductBySlug((await params).slug);
  if (!p) return { title: "Machine not found" };
  return {
    title: `${p.title}${p.year ? ` (${p.year})` : ""}`,
    description: `${money(p.price_usd)} ${p.price_note || "FOB China"} · ${p.description}`.slice(0, 158),
    openGraph: { images: p.images[0] ? [p.images[0]] : [] },
  };
}

export default async function Machine({ params }: { params: P }) {
  const { slug } = await params;
  const [p, s, all] = await Promise.all([getProductBySlug(slug), getSettings(), listProducts()]);
  if (!p) notFound();
  const related = all.filter((x) => x.id !== p.id && x.category === p.category && x.status !== "sold").slice(0, 3);
  const deposit = p.price_usd ? Math.round((p.price_usd * s.deposit_percent) / 100) : null;
  const facts: [string, string][] = [
    ["Brand", p.brand || "—"],
    ["Model", p.model || "—"],
    ["Year", p.year ? String(p.year) : "—"],
    ["Condition", p.condition],
    ["Working hours", p.hours != null ? num(p.hours) + " h" : "—"],
    ["Loading port", p.location ? `${p.location} · ${portCode(p.location)}` : "—"],
  ];
  const specs = Object.entries(p.specs ?? {});
  const statusLabel = p.status === "available" ? "Available" : p.status === "reserved" ? "Reserved" : "Sold";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    image: p.images,
    brand: p.brand ? { "@type": "Brand", name: p.brand } : undefined,
    model: p.model || undefined,
    description: p.description,
    itemCondition: p.condition === "New" ? "https://schema.org/NewCondition" : p.condition === "Refurbished" ? "https://schema.org/RefurbishedCondition" : "https://schema.org/UsedCondition",
    offers: p.price_usd != null ? {
      "@type": "Offer", priceCurrency: "USD", price: p.price_usd,
      availability: p.status === "sold" ? "https://schema.org/SoldOut" : p.status === "reserved" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
    } : undefined,
  };

  return (
    <div className={p.status !== "sold" ? "has-mbar" : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="wrap">
        <div className="crumbs">
          <Link href="/inventory">Inventory</Link><span>/</span>
          <Link href={`/inventory?category=${encodeURIComponent(p.category)}`}>{p.category}</Link><span>/</span>
          LOT {lotNo(p.slug)}
        </div>
        <div className="detail">
          <div>
            <Gallery images={p.images} alt={p.title} />
            <div className="d-title">
              <div className="label"><span>LOT {lotNo(p.slug)}</span><span>{portCode(p.location)}</span><span>{p.category}</span></div>
              <h1>{p.title}</h1>
            </div>
            <p className="d-desc">{p.description}</p>

            <div className="sheet">
              <h3><span>Key facts</span><span>Manifest</span></h3>
              <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
            {specs.length > 0 && (
              <div className="sheet">
                <h3><span>Specifications</span><span>{specs.length} items</span></h3>
                <dl>{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </div>
            )}
            <div className="sheet">
              <h3><span>Terms for this machine</span></h3>
              <p className="terms">{p.terms || s.payment_terms}</p>
            </div>
            <div className="note">Photos show the actual unit or a representative unit of the same model. Ask us for a live video walk-around before you commit.</div>
          </div>

          <aside className="order-box on-dark" id="order">
            <div className="ob-head">
              <div className="row"><span className="label">FOB price · USD</span><span className={`stamp ${p.status}`}>{statusLabel}</span></div>
              <div className="big">{money(p.price_usd)}</div>
              <div className="muted">{p.price_usd != null ? (p.price_note || `FOB ${p.location || "China port"}`) : "Send a request for the current price"}</div>
              {deposit != null && (
                <div className="split">
                  <div><small>Deposit {s.deposit_percent}%</small><b>{money(deposit)}</b></div>
                  <div><small>Balance after inspection</small><b>{money(p.price_usd! - deposit)}</b></div>
                </div>
              )}
            </div>
            <div className="ob-body">
              {p.status === "sold" ? (
                <>
                  <h3>This machine has been sold</h3>
                  <p className="muted">We often have similar units coming in. Tell us what you need and we&apos;ll come back within 48 hours.</p>
                  <Link href="/contact" className="btn full">Find me something similar</Link>
                </>
              ) : (
                <>
                  <h3>{p.status === "reserved" ? "Join the waiting list" : "Request this machine"}</h3>
                  <LeadForm productId={p.id} mode="order" deposit={s.deposit_percent} cta={p.status === "reserved" ? "Notify me if it frees up" : "Send order request"} />
                </>
              )}
            </div>
            <ul className="perks">
              <li><Icon n="video" size={18} />Inspection report &amp; video before the balance</li>
              <li><Icon n="doc" size={18} />Invoice, packing list &amp; bill of lading included</li>
              <li><Icon n="lock" size={18} />Only {s.deposit_percent}% to reserve — nothing charged online</li>
              {s.whatsapp && <li><Icon n="phone" size={18} /><a href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in LOT ${lotNo(p.slug)}: ${p.title}`)}`} target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>Ask about this lot on WhatsApp</a></li>}
            </ul>
          </aside>
        </div>
      </div>

      {p.status !== "sold" && (
        <div className="mbar"><div><b>{money(p.price_usd)}</b><small>{p.price_usd != null ? `FOB · LOT ${lotNo(p.slug)}` : "Ask for a quote"}</small></div><a href="#order" className="btn sm">Request</a></div>
      )}

      {related.length > 0 && (
        <section className="block alt">
          <div className="wrap">
            <div className="sec-head"><div><span className="label o">Same bay</span><h2>Similar machines</h2></div><Link href={`/inventory?category=${encodeURIComponent(p.category)}`} className="arrow-link">All {p.category.toLowerCase()} <Icon n="arrow" size={16} /></Link></div>
            <div className="lots">{related.map((r) => <LotCard key={r.id} p={r} />)}</div>
          </div>
        </section>
      )}
    </div>
  );
}
