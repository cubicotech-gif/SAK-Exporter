import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Contact", description: "Tell us the machine you need and where it's going. Our team replies within one working day." };

export default async function Contact() {
  const s = await getSettings();
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>Contact us</h1><p className="muted" style={{ margin: 0 }}>Tell us what you need — we usually reply within one working day.</p></div></div>
      <section className="block"><div className="wrap two" style={{ alignItems: "start" }}>
        <div>
          <h2>Talk to a person</h2>
          <p>Looking for a specific model, a bulk order or a quote including shipping? Send the form or reach us directly.</p>
          <table className="facts"><tbody>
            <tr><th>WhatsApp</th><td><a href={`https://wa.me/${s.whatsapp}`}>{s.phone}</a></td></tr>
            <tr><th>Phone</th><td><a href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a></td></tr>
            <tr><th>Email</th><td><a href={`mailto:${s.email}`}>{s.email}</a></td></tr>
            <tr><th>Office</th><td>{s.address}</td></tr>
            <tr><th>Hours</th><td>{s.hours}</td></tr>
          </tbody></table>
        </div>
        <div className="panel" style={{ background: "var(--card)" }}><LeadForm mode="inquiry" /></div>
      </div></section>
    </>
  );
}
