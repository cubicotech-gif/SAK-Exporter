import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Contact", description: "Tell us the machine you need and where it's going. Our team replies within one working day." };

export default async function Contact() {
  const s = await getSettings();
  return (
    <>
      <div className="page-head graticule"><div className="wrap">
        <span className="label o">Contact · sourcing desk</span>
        <h1>Tell us what you need.</h1>
        <p>Looking for a specific model, a fleet order or a CIF quote to your port? We usually reply within one working day.</p>
      </div></div>
      <section className="block"><div className="wrap two" style={{ alignItems: "start" }}>
        <div>
          <h2>Talk to a person</h2>
          <p className="muted">Send the form, or reach the export desk directly. WhatsApp is fastest during China business hours.</p>
          <div className="contact-list">
            {s.whatsapp && <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener"><span className="label">WhatsApp</span><b>+{s.whatsapp}</b></a>}
            <a href={`tel:${s.phone.replace(/\s/g, "")}`}><span className="label">Phone</span><b>{s.phone}</b></a>
            <a href={`mailto:${s.email}`}><span className="label">Email</span><b>{s.email}</b></a>
            <div><span className="label">Office</span><span>{s.address}</span></div>
            <div><span className="label">Hours</span><span>{s.hours}</span></div>
          </div>
        </div>
        <div className="panel"><h3 style={{ marginBottom: 0 }}>Sourcing request</h3><LeadForm mode="inquiry" /></div>
      </div></section>
    </>
  );
}
