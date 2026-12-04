import { thumb } from "@/lib/images";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getSettings, listProducts } from "@/lib/db";
import { prefs } from "@/lib/prefs";
import { fmt } from "@/lib/currency";
import { FEATURE_OPTIONS, PART_FIELDS, STRUCTURED_KEYS, VEHICLE_FIELDS, divisionOf, isPart, isVehicle, SPEC_FITS, SPEC_ALT_NOS } from "@/lib/types";
import { SCOPES, features, findDest, flag, mileage, originCountry, parseFreight, quote, scopeOf, sizeClass, spec, specNum, stockId } from "@/lib/catalog";
import { siteUrl } from "@/lib/notify";
import Gallery from "@/components/Gallery";
import OrderPanel from "@/components/OrderPanel";
import { ProductCard } from "@/components/ProductCard";
import { FavButton, SavedList, ShareButtons, TrackView } from "@/components/client";
import Icon from "@/components/Icons";

type P = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const p = await getProductBySlug((await params).slug);
  if (!p) return { title: "Item not found" };
  return {
    title: `${p.title}${p.year ? ` ${p.year}` : ""} — ${stockId(p)}`,
    description: `${fmt(p.price_usd)} ${p.price_note || "FOB"} · ${p.description}`.slice(0, 158),
    openGraph: { images: p.images[0] ? [p.images[0]] : [] },
  };
}

const mask = (v: string) => (v.length > 8 ? v.slice(0, v.length - 6) + "••••••" : v);

export default async function Item({ params }: { params: P }) {
  const { slug } = await params;
  const [p, s, all, pf] = await Promise.all([getProductBySlug(slug), getSettings(), listProducts(), prefs()]);
  if (!p) notFound();
  const div = divisionOf(p.category);
  const part = isPart(p.category);
  const vehicle = isVehicle(p.category);
  const scope = scopeOf(p);
  const sid = stockId(p);
  const km = mileage(p);
  const dest = findDest(s, pf.country, pf.port);
  const similar = all.filter((x) => x.id !== p.id && x.status !== "sold" && (x.category === p.category || (part && spec(x, SPEC_FITS) && spec(p, SPEC_FITS) && spec(x, SPEC_FITS).split(" ")[0] === spec(p, SPEC_FITS).split(" ")[0]))).slice(0, 4);
  const minis = all.map((x) => ({ slug: x.slug, title: x.title, img: thumb(x.images[0], 330), price: fmt(x.price_usd, pf.cur), id: stockId(x) }));

  const quick: [string, string][] = part
    ? [["Part no.", spec(p, "Part number") || spec(p, "Engine code") || "—"], ["Condition", spec(p, "Part condition") || p.condition], ["In stock", spec(p, "Quantity available") ? `${spec(p, "Quantity available")} pcs` : "Ask"], ["Ships from", originCountry(p)]]
    : [["Year", p.year ? String(p.year) : "—"], [km != null ? "Mileage" : "Hours", km != null ? `${km.toLocaleString("en-US")} km` : p.hours != null ? `${p.hours.toLocaleString("en-US")} h` : "—"], ...(vehicle ? [["Engine", spec(p, "Engine (cc)") ? `${Number(spec(p, "Engine (cc)")).toLocaleString("en-US")} cc` : "—"], ["Gearbox", spec(p, "Transmission") || "—"]] as [string, string][] : [["Condition", p.condition]] as [string, string][]), ["Ships from", originCountry(p)]];

  const main: [string, string][] = part
    ? [["Stock ID", sid], ["Category", p.category], ...PART_FIELDS.filter((f) => f.key !== SPEC_FITS && f.key !== SPEC_ALT_NOS && spec(p, f.key)).map((f) => [f.label.replace(/ \(.*\)/, ""), spec(p, f.key)] as [string, string]), ["Location", p.location]]
    : vehicle
      ? [["Stock ID", sid], ["Make", p.brand], ["Model", p.model], ["Year", p.year ? String(p.year) : "—"], ["Condition", p.condition], ...VEHICLE_FIELDS.filter((f) => spec(p, f.key)).map((f) => [f.label.replace(/ \(.*\)/, ""), f.key === "Chassis no." ? mask(spec(p, f.key)) : f.key === "Mileage (km)" ? `${Number(spec(p, f.key)).toLocaleString("en-US")} km` : f.key === "Engine (cc)" ? `${Number(spec(p, f.key)).toLocaleString("en-US")} cc` : spec(p, f.key)] as [string, string]), ["Location", p.location]]
      : [["Stock ID", sid], ["Brand", p.brand || "—"], ["Model", p.model || "—"], ["Year", p.year ? String(p.year) : "—"], ["Condition", p.condition], ["Working hours", p.hours != null ? `${p.hours.toLocaleString("en-US")} h` : "—"], ["Location", p.location]];
  const extra = Object.entries(p.specs ?? {}).filter(([k]) => !STRUCTURED_KEYS.has(k));
  const feats = features(p);
  const fits = spec(p, SPEC_FITS).split(";").map((x) => x.trim()).filter(Boolean);
  const xrefs = spec(p, SPEC_ALT_NOS);
  const q = quote(p, s, dest);
  const url = `${siteUrl()}/inventory/${p.slug}`;
  const jsonLd = {
    "@context": "https://schema.org", "@type": vehicle ? "Car" : "Product", name: p.title, image: p.images, sku: sid,
    brand: p.brand ? { "@type": "Brand", name: p.brand } : undefined, model: p.model || undefined, mpn: spec(p, "Part number") || undefined, description: p.description,
    vehicleIdentificationNumber: undefined,
    itemCondition: p.condition === "New" ? "https://schema.org/NewCondition" : p.condition === "Refurbished" ? "https://schema.org/RefurbishedCondition" : "https://schema.org/UsedCondition",
    offers: p.price_usd != null ? { "@type": "Offer", priceCurrency: "USD", price: p.price_usd, availability: p.status === "sold" ? "https://schema.org/SoldOut" : p.status === "reserved" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock" } : undefined,
  };

  return (
    <div className={`${div === "auto" ? "auto-theme" : ""} ${p.status !== "sold" ? "has-mbar" : ""}`}>
      <TrackView slug={p.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="wrap">
        <div className="crumbs">
          <Link href="/">Home</Link><span>/</span>
          <Link href={SCOPES[scope].href}>{SCOPES[scope].title}</Link><span>/</span>
          <Link href={`${SCOPES[scope].href}?cat=${encodeURIComponent(p.category)}`}>{p.category}</Link><span>/</span>
          <span className="mono">{sid}</span>
        </div>
        <div className="detail">
          <div>
            <Gallery images={p.images} alt={p.title} />
            <div className="d-title">
              <div className="row">
                <span className="sid big">{sid}</span>
                <span className={`tag ${div}`}>{p.category}</span>
                <span className={`badge ${p.status}`}>{p.status === "available" ? "Available" : p.status === "reserved" ? "Reserved" : "Sold"}</span>
              </div>
              <h1>{p.title}{p.year && !part ? <span className="yr"> {p.year}</span> : null}</h1>
              <div className="quick">{quick.map(([k, v]) => <div key={k}><small>{k}</small><b>{k === "Ships from" ? `${flag(v)} ${v}` : v}</b></div>)}</div>
              <div className="actions-row"><FavButton slug={p.slug} label /><ShareButtons title={`${p.title} (${sid})`} url={url} /></div>
            </div>

            <div className="sheet">
              <h3>{part ? "Part details" : vehicle ? "Vehicle specifications" : "Machine details"}</h3>
              <dl>{main.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className={k === "Stock ID" || k.includes("Chassis") || k.includes("Part") ? "mono" : undefined}>{v}</dd></div>)}</dl>
            </div>

            {part && fits.length > 0 && (
              <div className="sheet">
                <h3>Fits these vehicles</h3>
                <div className="fits">{fits.map((f) => <span key={f}>{f}</span>)}</div>
                {xrefs && <p className="terms small">Cross-reference / interchange numbers: <span className="mono">{xrefs}</span></p>}
                <p className="terms small muted">Not sure it fits? Send us your VIN in the question form and we&apos;ll confirm before you pay.</p>
              </div>
            )}

            {vehicle && (
              <div className="sheet">
                <h3>Features &amp; options</h3>
                <ul className="feat-grid">{FEATURE_OPTIONS.map((f) => <li key={f} className={feats.includes(f) ? "on" : ""}><Icon n={feats.includes(f) ? "check" : "x"} size={15} />{f}</li>)}</ul>
              </div>
            )}

            {extra.length > 0 && (
              <div className="sheet">
                <h3>{vehicle ? "More details" : "Specifications"}</h3>
                <dl>{extra.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </div>
            )}

            <div className="sheet">
              <h3>Description</h3>
              <p className="terms" style={{ whiteSpace: "pre-line" }}>{p.description}</p>
            </div>

            <div className="sheet">
              <h3>How to buy this {part ? "part" : vehicle ? "vehicle" : "machine"}</h3>
              <ol className="flow">
                <li><b>Order</b><span>Send the order form — free, no payment.</span></li>
                <li><b>Proforma invoice</b><span>Emailed within 1 working day with the final {dest ? "C&F/CIF" : "FOB or C&F"} price.</span></li>
                <li><b>Payment</b><span>{part ? "Pay in full" : `Pay the ${s.deposit_percent}% deposit`} by bank transfer within {s.payment_days} days.</span></li>
                {!part && <li><b>Inspection</b><span>Report, photos and video — then pay the balance.</span></li>}
                <li><b>Shipping</b><span>{part ? "Dispatched by courier or with your vehicle." : "Booked on the next vessel; tracking sent to you."}</span></li>
                <li><b>Documents</b><span>{part ? "Invoice and tracking number." : "B/L, invoice and export certificate couriered for clearing."}</span></li>
              </ol>
              <p className="terms small muted">{p.terms || s.payment_terms}</p>
            </div>
            <div className="note"><b>Stay safe:</b> {s.bank_details}</div>
          </div>

          <aside className="order-box" id="order">
            <div className="ob-head">
              <div className="row"><small>{part ? "Price" : "FOB price"} · {sid}</small><span className={`badge ${p.status}`}>{p.status}</span></div>
              <div className="big">{fmt(p.price_usd, pf.cur)}</div>
              <small>{p.price_usd == null ? "Send an inquiry for today's price" : p.price_note || `FOB ${p.location}`}{pf.cur !== "USD" && p.price_usd != null ? ` · ${fmt(p.price_usd)}` : ""}</small>
            </div>
            <OrderPanel
              productId={p.id} stock={sid} status={p.status} fob={p.price_usd} priceNote={p.price_note} cls={sizeClass(p)} weightKg={specNum(p, "Weight (kg)") ?? 5}
              isPart={part} maxQty={specNum(p, "Quantity available") ?? 999} dests={parseFreight(s.freight_table)} insurancePct={s.insurance_percent} inspectionFee={s.inspection_fee}
              depositPct={s.deposit_percent} paymentDays={s.payment_days} country={pf.country} port={pf.port} cur={pf.cur}
            />
            <ul className="perks">
              <li><Icon n="video" size={18} />{part ? "Fitment checked against your VIN" : "Inspection report & video before the balance"}</li>
              <li><Icon n="doc" size={18} />Proforma invoice, B/L and export documents</li>
              <li><Icon n="lock" size={18} />Nothing charged online — pay only on our invoice</li>
              {s.whatsapp && <li><Icon n="phone" size={18} /><a href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in ${sid}: ${p.title}`)}`} target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>WhatsApp us about {sid}</a></li>}
            </ul>
          </aside>
        </div>
      </div>

      {p.status !== "sold" && (
        <div className="mbar"><div><b>{fmt(q?.total ?? p.price_usd, pf.cur)}</b><small>{q?.total != null && dest ? `Total to ${dest.port}` : part ? "Price" : "FOB price"} · {sid}</small></div><a href="#order" className="btn sm">Buy now</a></div>
      )}

      {similar.length > 0 && (
        <section className="block tight white">
          <div className="wrap">
            <div className="sec-head"><h2 style={{ margin: 0 }}>Similar {part ? "parts" : "items"}</h2><Link href={`${SCOPES[scope].href}?cat=${encodeURIComponent(p.category)}`} className="arrow-link">See all {p.category.toLowerCase()} <Icon n="arrow" size={16} /></Link></div>
            <div className="cards">{similar.map((r) => <ProductCard key={r.id} p={r} cur={pf.cur} q={quote(r, s, dest)} dest={dest?.port.split(" (")[0]} />)}</div>
          </div>
        </section>
      )}
      <section className="block tight">
        <div className="wrap"><SavedList kind="recent" items={minis.filter((m) => m.slug !== p.slug)} title="Recently viewed" /></div>
      </section>
    </div>
  );
}
