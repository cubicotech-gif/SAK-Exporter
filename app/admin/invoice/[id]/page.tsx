import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getLead, getProduct, getSettings } from "@/lib/db";
import { isPart } from "@/lib/types";
import { fmt } from "@/lib/currency";
import { stockId } from "@/lib/catalog";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = { title: "Proforma invoice", robots: { index: false, follow: false } };

/** Reads the "Quote: …" line the order form stores, e.g. "Stock SA-123456 · Qty 2 · Ship to Mombasa, Kenya · Item US$9,800 · Freight US$1,350 · Total CIF US$11,300". */
function parseQuote(message: string) {
  const line = message.split("\n").find((l) => l.startsWith("Quote:"))?.slice(6).trim() ?? "";
  const parts = line.split(" · ");
  const money = (label: string) => {
    const p = parts.find((x) => x.startsWith(label));
    const m = p?.match(/([\d,]+)\s*$/);
    return m ? Number(m[1].replace(/,/g, "")) : null;
  };
  return {
    line,
    item: money("Item "),
    freight: money("Freight "),
    insurance: money("Insurance "),
    inspection: money("Inspection "),
    terms: parts.find((x) => x.startsWith("Total "))?.split(" ")[1] ?? "FOB",
    shipTo: parts.find((x) => x.startsWith("Ship to "))?.slice(8) ?? "",
  };
}

export default async function Invoice({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const l = await getLead(id);
  if (!l) notFound();
  const [s, p] = await Promise.all([getSettings(), l.product_id ? getProduct(l.product_id) : Promise.resolve(null)]);
  const q = parseQuote(l.message);
  const part = p ? isPart(p.category) : false;
  const qty = Math.max(1, l.quantity || 1);
  const item = q.item ?? (p?.price_usd != null ? p.price_usd * (part ? qty : 1) : null);
  const rows: [string, string, number | null][] = [
    [`${l.product_title || "Goods as agreed"}${p ? ` — stock ${stockId(p)}` : ""}`, part ? `${qty} pcs` : String(qty), item],
    ...(q.freight != null ? [[`Sea / courier freight to ${q.shipTo || [l.port, l.country].filter(Boolean).join(", ")}`, "1", q.freight] as [string, string, number]] : []),
    ...(q.insurance ? [["Marine insurance", "1", q.insurance] as [string, string, number]] : []),
    ...(q.inspection ? [["Pre-shipment inspection", "1", q.inspection] as [string, string, number]] : []),
  ];
  const total = rows.every((r) => r[2] != null) ? rows.reduce((a, r) => a + (r[2] ?? 0), 0) : null;
  const deposit = total != null && !part ? Math.round((total * s.deposit_percent) / 100) : null;
  const issued = new Date();
  const due = new Date(issued.getTime() + s.payment_days * 86400000);
  const d = (x: Date) => x.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  return (
    <div className="invoice-page">
      <div className="inv-tools">
        <Link href={`/admin/leads/${l.id}`} className="btn ghost sm">← Back to lead</Link>
        <PrintButton />
      </div>
      <article className="invoice">
        <header className="iv-head">
          <div>
            <h1>{s.company}</h1>
            <p>{s.address}<br />{s.phone} · {s.email}</p>
          </div>
          <div className="iv-title">
            <h2>Proforma invoice</h2>
            <table><tbody>
              <tr><th>Invoice no.</th><td className="mono">PI-{l.ref.replace(/^SAK-/, "")}</td></tr>
              <tr><th>Your reference</th><td className="mono">{l.ref}</td></tr>
              <tr><th>Date</th><td>{d(issued)}</td></tr>
              <tr><th>Valid until</th><td>{d(due)}</td></tr>
            </tbody></table>
          </div>
        </header>
        <section className="iv-parties">
          <div><small>Bill to</small><b>{l.name}</b>{l.company && <span>{l.company}</span>}<span>{l.email}</span><span>{l.phone}</span><span>{l.country}</span></div>
          <div><small>Delivery</small><b>{q.terms} {l.port || q.shipTo || "—"}</b><span>{[l.port, l.country].filter(Boolean).join(", ") || "FOB port of origin"}</span>{p && <span>Ships from {p.location}</span>}</div>
        </section>
        <table className="iv-lines">
          <thead><tr><th>Description</th><th>Qty</th><th>Amount (US$)</th></tr></thead>
          <tbody>
            {rows.map(([desc, n, amt]) => <tr key={desc}><td>{desc}</td><td>{n}</td><td>{amt != null ? fmt(amt) : "To be confirmed"}</td></tr>)}
          </tbody>
          <tfoot>
            <tr><th colSpan={2}>Total {q.terms}</th><td>{total != null ? fmt(total) : "To be confirmed"}</td></tr>
            {deposit != null && <tr className="dep-row"><th colSpan={2}>Deposit due by {d(due)} ({s.deposit_percent}%)</th><td>{fmt(deposit)}</td></tr>}
            {deposit != null && total != null && <tr><th colSpan={2}>Balance due after inspection, before shipping</th><td>{fmt(total - deposit)}</td></tr>}
            {deposit == null && total != null && <tr className="dep-row"><th colSpan={2}>Amount due by {d(due)}</th><td>{fmt(total)}</td></tr>}
          </tfoot>
        </table>
        <section className="iv-foot">
          <div>
            <h3>Bank details</h3>
            {s.invoice_bank ? <p style={{ whiteSpace: "pre-line" }}>{s.invoice_bank}</p> : <p className="iv-warn">Add your bank details under Admin → Content → “Bank details for proforma invoices” before sending this invoice.</p>}
            <p className="small">Please quote <b className="mono">{l.ref}</b> as the payment reference and send us the transfer slip.</p>
          </div>
          <div>
            <h3>Terms</h3>
            <p className="small">{p?.terms || s.payment_terms}</p>
            <p className="small">This proforma invoice is valid until {d(due)}. If payment is not received by then, the item may be released for sale. Import duty, port charges and clearing at destination are not included.</p>
          </div>
        </section>
      </article>
    </div>
  );
}
