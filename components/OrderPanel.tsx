"use client";
import { useMemo, useState } from "react";
import { fmt } from "@/lib/currency";
import type { Destination, SizeClass } from "@/lib/catalog";
import LeadForm from "./LeadForm";

interface Props {
  productId: string; stock: string; status: "available" | "reserved" | "sold";
  fob: number | null; priceNote: string; cls: SizeClass; weightKg: number; isPart: boolean; maxQty: number;
  dests: Destination[]; insurancePct: number; inspectionFee: number; depositPct: number; paymentDays: number;
  country?: string; port?: string; cur: string;
}

export default function OrderPanel(p: Props) {
  const [country, setCountry] = useState(p.country ?? "");
  const [port, setPort] = useState(p.port ?? "");
  const [ins, setIns] = useState(true);
  const [qty, setQty] = useState(1);
  const [mode, setMode] = useState<"order" | "inquiry">(p.status === "available" ? "order" : "inquiry");
  const countries = useMemo(() => [...new Set(p.dests.map((d) => d.country))].sort(), [p.dests]);
  const ports = p.dests.filter((d) => d.country === country);
  const dest = ports.find((d) => d.port === port) ?? ports[0] ?? null;
  const required = Boolean(dest?.inspection) && !p.isPart;
  const [inspOpt, setInsp] = useState(false);
  const insp = required || inspOpt;

  const item = p.fob != null ? p.fob * (p.isPart ? qty : 1) : null;
  let freight: number | null = null;
  if (dest && p.cls !== "quote") freight = p.cls === "part" ? Math.max(35, Math.round(p.weightKg * qty * dest.partKg)) : dest[p.cls] || null;
  const insurance = ins && item != null && freight != null ? Math.round(((item + freight) * p.insurancePct) / 100) : 0;
  const inspection = insp && !p.isPart ? p.inspectionFee : 0;
  const total = item != null && freight != null ? item + freight + insurance + inspection : null;
  const terms = !dest ? "FOB" : ins ? "CIF" : "C&F";
  const method = p.cls === "part" ? "Courier / consolidated cargo" : p.cls === "car" || p.cls === "suv" ? "RoRo (roll-on/roll-off)" : p.cls === "mach_s" ? "Container / flat rack" : p.cls === "quote" ? "Heavy-lift — quoted individually" : "Flat rack or RoRo";
  const deposit = !p.isPart && total != null ? Math.round((total * p.depositPct) / 100) : null;
  const quoteText = [
    `Stock ${p.stock}`,
    p.isPart ? `Qty ${qty}` : "",
    dest ? `Ship to ${dest.port}, ${dest.country}` : "FOB only",
    item != null ? `Item ${fmt(item)}` : "Price on request",
    freight != null ? `Freight ${fmt(freight)}` : dest ? "Freight on request" : "",
    insurance ? `Insurance ${fmt(insurance)}` : "",
    inspection ? `Inspection ${fmt(inspection)}` : "",
    total != null ? `Total ${terms} ${fmt(total)}` : "",
  ].filter(Boolean).join(" · ");

  return (
    <>
      <div className="calc">
        <h3>Total price calculator</h3>
        <div className="calc-grid">
          <label><span>Destination country</span>
            <select value={country} onChange={(e) => { setCountry(e.target.value); setPort(p.dests.find((d) => d.country === e.target.value)?.port ?? ""); setInsp(false); }}>
              <option value="">Select country</option>{countries.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label><span>Port</span>
            <select value={dest?.port ?? ""} onChange={(e) => setPort(e.target.value)} disabled={!ports.length}>
              {!ports.length && <option value="">—</option>}{ports.map((d) => <option key={d.port}>{d.port}</option>)}
            </select>
          </label>
          {p.isPart && (
            <label><span>Quantity</span><input type="number" min={1} max={p.maxQty || 999} value={qty} onChange={(e) => setQty(Math.max(1, Math.min(p.maxQty || 999, Number(e.target.value) || 1)))} /></label>
          )}
        </div>
        <div className="opts">
          <label className="check"><input type="checkbox" checked={ins} onChange={(e) => setIns(e.target.checked)} /> Marine insurance ({p.insurancePct}%)</label>
          {!p.isPart && (
            <label className="check"><input type="checkbox" checked={insp} disabled={required} onChange={(e) => setInsp(e.target.checked)} /> Pre-shipment inspection{required ? " (required for this country)" : ""}</label>
          )}
        </div>
        <dl className="breakdown">
          <div><dt>{p.isPart ? `Item price × ${qty}` : "Item price (FOB)"}</dt><dd>{fmt(item, p.cur)}</dd></div>
          <div><dt>Freight <small>{method}</small></dt><dd>{!dest ? "Select destination" : freight != null ? fmt(freight, p.cur) : "On request"}</dd></div>
          {ins && dest && <div><dt>Insurance</dt><dd>{freight != null ? fmt(insurance, p.cur) : "—"}</dd></div>}
          {inspection > 0 && <div><dt>Inspection</dt><dd>{fmt(inspection, p.cur)}</dd></div>}
          <div className="tot"><dt>Total price <small>{terms}{dest ? ` ${dest.port}` : ""}</small></dt><dd>{total != null ? fmt(total, p.cur) : item != null ? fmt(item, p.cur) : "Ask for price"}</dd></div>
        </dl>
        {deposit != null && (
          <div className="dep">
            <div><small>Deposit {p.depositPct}% to reserve</small><b>{fmt(deposit, p.cur)}</b></div>
            <div><small>Balance after inspection</small><b>{fmt(total! - deposit, p.cur)}</b></div>
          </div>
        )}
        <p className="fineprint">Freight is an estimate and is confirmed on your proforma invoice. Import duty, port charges and clearing at destination are not included. {p.cur !== "USD" && "Converted prices are approximate; invoices are in US$."}</p>
      </div>

      <div className="ob-body">
        {p.status === "sold" ? (
          <>
            <h3>This item has been sold</h3>
            <p className="muted">Similar units arrive every week. Tell us what you need and we&apos;ll come back within 48 hours.</p>
            <LeadForm mode="inquiry" cta="Find me something similar" defaultCountry={country} defaultPort={dest?.port} extra={{ quote: `Sold item ${p.stock} — looking for similar` }} />
          </>
        ) : (
          <>
            <div className="seg full" role="tablist">
              <button type="button" className={mode === "order" ? "on" : ""} onClick={() => setMode("order")} disabled={p.status !== "available"}>Buy now</button>
              <button type="button" className={mode === "inquiry" ? "on" : ""} onClick={() => setMode("inquiry")}>Ask a question</button>
            </div>
            {mode === "order" && p.status === "available" ? (
              <>
                <ol className="mini-steps">
                  <li>Send this order — <b>no payment now</b></li>
                  <li>Get your proforma invoice within 1 working day</li>
                  <li>Pay {p.isPart ? "in full" : `the ${p.depositPct}% deposit`} within {p.paymentDays} days to secure it</li>
                </ol>
                <LeadForm key="o" productId={p.productId} mode="order" deposit={p.isPart ? undefined : p.depositPct} cta="Send order — get proforma invoice" defaultCountry={country} defaultPort={dest?.port} defaultQty={p.isPart ? qty : 1} extra={{ quote: quoteText }} />
              </>
            ) : (
              <LeadForm key="i" productId={p.productId} mode="inquiry" cta={p.status === "reserved" ? "Notify me if it becomes available" : "Send question"} defaultCountry={country} defaultPort={dest?.port} extra={{ quote: quoteText }} />
            )}
          </>
        )}
      </div>
    </>
  );
}
