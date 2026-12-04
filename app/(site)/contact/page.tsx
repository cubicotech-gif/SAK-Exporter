import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import Icon, { WhatsAppIcon } from "@/components/Icons";
import { getSettings } from "@/lib/db";
import { prefs } from "@/lib/prefs";

export const metadata: Metadata = { title: "Contact", description: "Tell us the machine, vehicle or part you need and where it's going. We reply within one working day." };

export default async function Contact() {
  const [s, pf] = await Promise.all([getSettings(), prefs()]);
  return (
    <>
      <div className="page-head"><div className="wrap">
        <span className="eyebrow dark"><span className="dot" />Contact &amp; sourcing</span>
        <h1>Tell us what you need.</h1>
        <p>A specific machine, a vehicle, a fleet order or a CIF quote to your port — we usually reply within one working day. Looking for a part? Use the <Link href="/parts-finder" style={{ textDecoration: "underline" }}>parts finder</Link>.</p>
      </div></div>
      <section className="block"><div className="wrap two" style={{ alignItems: "start" }}>
        <div>
          <h2>Talk to a person</h2>
          <p className="muted">WhatsApp is fastest during business hours.</p>
          <div className="contact-list">
            {s.whatsapp && <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener"><span className="ic"><WhatsAppIcon size={20} /></span><div><small>WhatsApp</small><b>+{s.whatsapp}</b></div></a>}
            <a href={`tel:${s.phone.replace(/\s/g, "")}`}><span className="ic"><Icon n="phone" size={20} /></span><div><small>Phone</small><b>{s.phone}</b></div></a>
            <a href={`mailto:${s.email}`}><span className="ic"><Icon n="mail" size={20} /></span><div><small>Email</small><b>{s.email}</b></div></a>
            <div><span className="ic"><Icon n="pin" size={20} /></span><div><small>Office</small><b>{s.address}</b></div></div>
            <div><span className="ic"><Icon n="clock" size={20} /></span><div><small>Hours</small><b>{s.hours}</b></div></div>
          </div>
        </div>
        <div className="panel"><h3 style={{ marginBottom: 0 }}>Sourcing request</h3><LeadForm mode="inquiry" defaultCountry={pf.country} defaultPort={pf.port?.split(" (")[0]} /></div>
      </div></section>
    </>
  );
}
