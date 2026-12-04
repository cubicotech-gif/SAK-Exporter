import { saveSettingsAction } from "@/app/actions/admin";
import { getSettings } from "@/lib/db";

export default async function Content({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [sp, s] = await Promise.all([searchParams, getSettings()]);
  const F = (id: keyof typeof s, label: string, big = false, extra: React.TextareaHTMLAttributes<HTMLTextAreaElement> = {}) => (
    <>
      <label htmlFor={id}>{label}</label>
      {big ? <textarea id={id} name={id} defaultValue={String(s[id] ?? "")} {...extra} /> : <input id={id} name={id} defaultValue={String(s[id] ?? "")} />}
    </>
  );
  return (
    <>
      <h1>Site content &amp; settings</h1>
      {sp.saved && <div className="notice">Saved. The website is updated.</div>}
      <form action={saveSettingsAction} className="form admin-form panel">
        <h3>Home page</h3>
        {F("hero_title", "Headline")}
        {F("hero_sub", "Sub-headline", true)}
        {F("announcement", "Announcement bar (leave empty to hide)")}
        <h3>Company &amp; contact</h3>
        {F("company", "Company name")}
        {F("tagline", "Tagline")}
        <div className="row2"><div>{F("phone", "Phone")}</div><div>{F("whatsapp", "WhatsApp number (digits only, with country code)")}</div></div>
        {F("email", "Email")}
        {F("address", "Office address")}
        {F("hours", "Opening hours")}
        <h3>Payment &amp; ordering</h3>
        <div className="row3">
          <div>{F("deposit_percent", "Deposit % (machines & vehicles)")}</div>
          <div>{F("payment_days", "Days to pay a proforma invoice")}</div>
          <div>{F("insurance_percent", "Marine insurance % of C&F")}</div>
        </div>
        <div className="row3"><div>{F("inspection_fee", "Pre-shipment inspection fee (US$)")}</div></div>
        {F("payment_terms", "Default terms shown on items and legal pages", true)}
        {F("bank_details", "Payment safety note (shown publicly on item and thank-you pages)", true)}
        {F("invoice_bank", "Bank details for proforma invoices (printed on invoices only, never on the public site)", true, { placeholder: "Beneficiary: …\nBank: …\nAccount no. / IBAN: …\nSWIFT: …", rows: 6 })}
        <h3>Freight table</h3>
        <p className="small muted">One destination per line: <code>Country | Port | Car | SUV / van | Small machine | Large machine | Parts US$ per kg | Inspection required (yes/no)</code>. Prices are US$. Leave a price empty or 0 for “on request”. Lines starting with # are ignored.</p>
        <textarea id="freight_table" name="freight_table" defaultValue={s.freight_table} rows={14} className="mono" style={{ fontSize: ".82rem" }} />
        <h3>Shipping schedule</h3>
        <p className="small muted">One sailing per line: <code>Vessel | From | To | ETD (YYYY-MM-DD) | ETA (YYYY-MM-DD)</code>. Past sailings hide automatically.</p>
        <textarea id="shipping_schedule" name="shipping_schedule" defaultValue={s.shipping_schedule} rows={10} className="mono" style={{ fontSize: ".82rem" }} />
        <button className="btn" style={{ marginTop: 18 }}>Save changes</button>
      </form>
    </>
  );
}
