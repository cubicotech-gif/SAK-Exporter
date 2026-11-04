import { saveSettingsAction } from "@/app/actions/admin";
import { getSettings } from "@/lib/db";

export default async function Content({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [sp, s] = await Promise.all([searchParams, getSettings()]);
  const F = (id: keyof typeof s, label: string, big = false) => (
    <>
      <label htmlFor={id}>{label}</label>
      {big ? <textarea id={id} name={id} defaultValue={String(s[id])} /> : <input id={id} name={id} defaultValue={String(s[id])} />}
    </>
  );
  return (
    <>
      <h1>Site content</h1>
      {sp.saved && <div className="notice">Saved. The website is updated.</div>}
      <form action={saveSettingsAction} className="form admin-form panel">
        <h3>Home page</h3>
        {F("hero_title", "Headline")}
        {F("hero_sub", "Sub-headline", true)}
        {F("announcement", "Top bar message")}
        <h3 style={{ marginTop: 24 }}>Company &amp; contact</h3>
        {F("company", "Company name")}
        {F("tagline", "Tagline")}
        <div className="row2"><div>{F("phone", "Phone")}</div><div>{F("whatsapp", "WhatsApp number (digits only, with country code)")}</div></div>
        {F("email", "Email")}
        {F("address", "Office address")}
        {F("hours", "Opening hours")}
        <h3 style={{ marginTop: 24 }}>Payment</h3>
        {F("deposit_percent", "Deposit % to confirm an order")}
        {F("payment_terms", "Default terms shown on machines and legal pages", true)}
        <button className="btn" style={{ marginTop: 18 }}>Save changes</button>
      </form>
    </>
  );
}
