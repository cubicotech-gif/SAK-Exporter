"use client";
import { useActionState, useState } from "react";
import { submitLead, type FormState } from "@/app/actions/lead";
import { COUNTRIES } from "@/lib/format";

/** Sourcing request for a part (or vehicle) by VIN, part number or make/model/year. */
export default function PartRequestForm({ vin = "", partNo = "", vehicle = "", country = "", port = "" }: { vin?: string; partNo?: string; vehicle?: string; country?: string; port?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitLead, {});
  const [v, setV] = useState(vin);
  const clean = v.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const vinState = !clean ? "" : clean.length !== 17 ? `${clean.length}/17 characters` : /[IOQ]/.test(clean) ? "VINs never contain I, O or Q" : "Looks like a valid VIN ✓";
  const countries = country && !COUNTRIES.includes(country) ? [country, ...COUNTRIES] : COUNTRIES;
  return (
    <form action={action} className="form">
      <input type="hidden" name="type" value="part_request" />
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="row2">
        <div>
          <label htmlFor="pr-vin">VIN / chassis number</label>
          <input id="pr-vin" name="vin" className="mono-in" maxLength={20} value={v} onChange={(e) => setV(e.target.value)} placeholder="17 characters" />
          {vinState && <small className={vinState.endsWith("✓") ? "ok-text" : "muted"}>{vinState}</small>}
        </div>
        <div><label htmlFor="pr-pn">Part number (if known)</label><input id="pr-pn" name="part_no" className="mono-in" defaultValue={partNo} placeholder="e.g. 04465-0K290" /></div>
      </div>
      <label htmlFor="pr-veh">Vehicle (make, model, year, engine)</label>
      <input id="pr-veh" name="vehicle" defaultValue={vehicle} placeholder="e.g. Toyota Hilux 2018 2.8 diesel" />
      <label htmlFor="pr-msg">Which part(s) do you need? *</label>
      <textarea id="pr-msg" name="message" required placeholder="e.g. Front brake pads and discs, genuine or good aftermarket. Photos of the old part help." />
      <div className="row2">
        <div><label htmlFor="pr-qty">Quantity</label><input id="pr-qty" name="quantity" type="number" min={1} defaultValue={1} /></div>
        <div><label htmlFor="pr-phone">WhatsApp / phone *</label><input id="pr-phone" name="phone" required autoComplete="tel" /></div>
      </div>
      <div className="row2">
        <div><label htmlFor="pr-name">Full name *</label><input id="pr-name" name="name" required autoComplete="name" /></div>
        <div><label htmlFor="pr-email">Email *</label><input id="pr-email" name="email" type="email" required autoComplete="email" /></div>
      </div>
      <div className="row2">
        <div>
          <label htmlFor="pr-country">Country *</label>
          <select id="pr-country" name="country" required defaultValue={country}>
            <option value="" disabled>Select…</option>{countries.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div><label htmlFor="pr-port">Port / city</label><input id="pr-port" name="port" defaultValue={port} /></div>
      </div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      <button className="btn full" disabled={pending}>{pending ? "Sending…" : "Send sourcing request"}</button>
      <p className="fineprint">Free. Our buyers check stock in Japan, the UAE, Korea, Germany, Thailand and China and reply with prices — usually within 48 hours.</p>
    </form>
  );
}
