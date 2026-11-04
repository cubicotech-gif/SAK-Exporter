"use client";
import { useActionState } from "react";
import { submitLead, type FormState } from "@/app/actions/lead";
import { COUNTRIES } from "@/lib/format";

export default function LeadForm({ productId, mode, deposit, cta }: { productId?: string; mode: "order" | "inquiry"; deposit?: number; cta?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitLead, {});
  return (
    <form action={action} className="form">
      <input type="hidden" name="type" value={mode} />
      {productId && <input type="hidden" name="product_id" value={productId} />}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label htmlFor="name">Full name *</label>
      <input id="name" name="name" required autoComplete="name" />
      <div className="row2">
        <div><label htmlFor="email">Email *</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
        <div><label htmlFor="phone">Phone / WhatsApp *</label><input id="phone" name="phone" required autoComplete="tel" placeholder="+234 …" /></div>
      </div>
      <label htmlFor="company">Company (optional)</label>
      <input id="company" name="company" autoComplete="organization" />
      <div className="row2">
        <div>
          <label htmlFor="country">Your country *</label>
          <select id="country" name="country" required defaultValue="">
            <option value="" disabled>Select…</option>
            {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div><label htmlFor="port">Destination port</label><input id="port" name="port" placeholder="e.g. Mombasa" /></div>
      </div>
      {mode === "order" && (<><label htmlFor="quantity">Quantity</label><input id="quantity" name="quantity" type="number" min={1} defaultValue={1} /></>)}
      <label htmlFor="message">{mode === "order" ? "Anything we should know? (optional)" : "How can we help? *"}</label>
      <textarea id="message" name="message" required={mode === "inquiry"} placeholder={mode === "inquiry" ? "Tell us what machine you need, your budget and where it's going." : "Delivery deadline, CIF quote, extra attachments…"} />
      {state.error && <p className="err">{state.error}</p>}
      <button className="btn block" disabled={pending}>{pending ? "Sending…" : cta ?? (mode === "order" ? "Place order request" : "Send message")}</button>
      {mode === "order" && <p className="small muted" style={{ marginTop: 10 }}>No payment now. Our team contacts you within one working day with a final quote and payment details{deposit ? ` for the ${deposit}% deposit` : ""}.</p>}
    </form>
  );
}
