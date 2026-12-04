"use client";
import { useActionState } from "react";
import { submitLead, type FormState } from "@/app/actions/lead";
import { COUNTRIES } from "@/lib/format";

export default function LeadForm({ productId, mode, deposit, cta }: { productId?: string; mode: "order" | "inquiry"; deposit?: number; cta?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitLead, {});
  const id = (k: string) => `${mode}-${k}`;
  return (
    <form action={action} className="form">
      <input type="hidden" name="type" value={mode} />
      {productId && <input type="hidden" name="product_id" value={productId} />}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label htmlFor={id("name")}>Full name *</label>
      <input id={id("name")} name="name" required autoComplete="name" />
      <div className="row2">
        <div><label htmlFor={id("email")}>Email *</label><input id={id("email")} name="email" type="email" required autoComplete="email" /></div>
        <div><label htmlFor={id("phone")}>WhatsApp / phone *</label><input id={id("phone")} name="phone" required autoComplete="tel" placeholder="+234 …" /></div>
      </div>
      <div className="row2">
        <div>
          <label htmlFor={id("country")}>Country *</label>
          <select id={id("country")} name="country" required defaultValue="">
            <option value="" disabled>Select…</option>
            {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div><label htmlFor={id("port")}>Destination port</label><input id={id("port")} name="port" placeholder="e.g. Mombasa" /></div>
      </div>
      {mode === "order" ? (
        <div className="row2">
          <div><label htmlFor={id("company")}>Company</label><input id={id("company")} name="company" autoComplete="organization" /></div>
          <div><label htmlFor={id("quantity")}>Quantity</label><input id={id("quantity")} name="quantity" type="number" min={1} max={999} defaultValue={1} /></div>
        </div>
      ) : (
        <><label htmlFor={id("company")}>Company (optional)</label><input id={id("company")} name="company" autoComplete="organization" /></>
      )}
      <label htmlFor={id("message")}>{mode === "order" ? "Notes (optional)" : "What do you need? *"}</label>
      <textarea id={id("message")} name="message" required={mode === "inquiry"} placeholder={mode === "inquiry" ? "Machine type, model, budget, quantity and where it's going." : "Delivery deadline, CIF quote, extra attachments…"} />
      {state.error && <p className="err" role="alert">{state.error}</p>}
      <button className="btn full" disabled={pending}>{pending ? "Sending…" : cta ?? (mode === "order" ? "Send order request" : "Send request")}</button>
      <p className="fineprint">{mode === "order" ? `Free and no obligation. Nothing is charged online — our team replies within one working day with a final quote${deposit ? ` and details for the ${deposit}% deposit` : ""}.` : "We reply within one working day by email or WhatsApp."} By sending you agree to our <a href="/privacy" style={{ textDecoration: "underline" }}>privacy policy</a>.</p>
    </form>
  );
}
