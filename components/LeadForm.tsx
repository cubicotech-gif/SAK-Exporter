"use client";
import { useActionState } from "react";
import { submitLead, type FormState } from "@/app/actions/lead";
import { COUNTRIES } from "@/lib/format";

interface Props {
  productId?: string; mode: "order" | "inquiry"; deposit?: number; cta?: string;
  defaultCountry?: string; defaultPort?: string; defaultQty?: number; extra?: Record<string, string>;
}

export default function LeadForm({ productId, mode, deposit, cta, defaultCountry, defaultPort, defaultQty, extra }: Props) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitLead, {});
  const id = (k: string) => `${mode}-${k}`;
  const countries = defaultCountry && !COUNTRIES.includes(defaultCountry) ? [defaultCountry, ...COUNTRIES] : COUNTRIES;
  return (
    <form action={action} className="form">
      <input type="hidden" name="type" value={mode} />
      {productId && <input type="hidden" name="product_id" value={productId} />}
      {Object.entries(extra ?? {}).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label htmlFor={id("name")}>Full name *</label>
      <input id={id("name")} name="name" required autoComplete="name" />
      <div className="row2">
        <div><label htmlFor={id("email")}>Email *</label><input id={id("email")} name="email" type="email" required autoComplete="email" /></div>
        <div><label htmlFor={id("phone")}>WhatsApp / phone *</label><input id={id("phone")} name="phone" required autoComplete="tel" placeholder="+254 …" /></div>
      </div>
      <div className="row2">
        <div>
          <label htmlFor={id("country")}>Country *</label>
          <select id={id("country")} name="country" required defaultValue={defaultCountry ?? ""} key={defaultCountry}>
            <option value="" disabled>Select…</option>
            {countries.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div><label htmlFor={id("port")}>Destination port</label><input id={id("port")} name="port" defaultValue={defaultPort} key={defaultPort} placeholder="e.g. Mombasa" /></div>
      </div>
      {mode === "order" ? (
        <div className="row2">
          <div><label htmlFor={id("company")}>Company</label><input id={id("company")} name="company" autoComplete="organization" /></div>
          <div><label htmlFor={id("quantity")}>Quantity</label><input id={id("quantity")} name="quantity" type="number" min={1} max={999} defaultValue={defaultQty ?? 1} key={defaultQty} /></div>
        </div>
      ) : (
        <><label htmlFor={id("company")}>Company (optional)</label><input id={id("company")} name="company" autoComplete="organization" /></>
      )}
      <label htmlFor={id("message")}>{mode === "order" ? "Notes (optional)" : productId ? "Your question *" : "What do you need? *"}</label>
      <textarea id={id("message")} name="message" required={mode === "inquiry"} placeholder={mode === "inquiry" ? (productId ? "Condition, extra photos, shipping date, payment…" : "Machine / vehicle / part, model, budget, quantity and where it's going.") : "Delivery deadline, consignee name, extra parts…"} />
      {state.error && <p className="err" role="alert">{state.error}</p>}
      <button className="btn full" disabled={pending}>{pending ? "Sending…" : cta ?? (mode === "order" ? "Send order request" : "Send request")}</button>
      <p className="fineprint">{mode === "order" ? `Free and no obligation — nothing is charged online. We email your proforma invoice${deposit ? ` with details for the ${deposit}% deposit` : ""} within one working day.` : "We reply within one working day by email or WhatsApp."} By sending you agree to our <a href="/privacy" style={{ textDecoration: "underline" }}>privacy policy</a>.</p>
    </form>
  );
}
