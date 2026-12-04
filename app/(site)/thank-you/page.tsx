import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/db";
import Icon from "@/components/Icons";

export const metadata: Metadata = { title: "Request received", robots: { index: false } };

export default async function Thanks({ searchParams }: { searchParams: Promise<{ ref?: string; t?: string }> }) {
  const { ref, t } = await searchParams;
  const s = await getSettings();
  const cleanRef = ref && /^SAK-[A-Z0-9-]{4,20}$/.test(ref) ? ref : null;
  const steps: [string, string][] =
    t === "order" ? [
      ["Order received", "Your order is with our export desk."],
      ["Proforma invoice — within 1 working day", "Final price, bank details and payment due date by email."],
      [`Pay ${s.deposit_percent}% deposit within ${s.payment_days} days`, "Parts are paid in full. Send us the transfer slip."],
      ["Inspection report & video", "See the actual unit before paying the balance."],
      ["Shipping & documents", "Vessel booked, tracking sent, B/L and export certificate couriered."],
    ] : t === "part_request" ? [
      ["Request received", "Our parts buyers have your VIN / part number."],
      ["Matching & prices — usually within 48 h", "Genuine, aftermarket and used options with photos."],
      ["Proforma invoice", "Pay by bank transfer once you choose."],
      ["Dispatch", "Courier to you, or packed with your vehicle or machine."],
    ] : [
      ["Request received", "Our team has your details."],
      ["Reply within 1 working day", "By email or WhatsApp, with matching stock or questions."],
    ];
  return (
    <section className="block"><div className="wrap narrow">
      <div className="receipt">
        <div className="r-head">
          <div><div className="ok"><Icon n="check" size={28} /></div><h1>Thank you — we&apos;ve got it.</h1><p className="muted" style={{ margin: "8px 0 0" }}>No payment has been taken.</p></div>
          {cleanRef && <div className="ref"><small>Your reference</small><b>{cleanRef}</b></div>}
        </div>
        <div className="r-body">
          <ol className="track">{steps.map(([b, sp], i) => <li key={b} className={i === 0 ? "done" : ""}><div><b>{b}</b><span>{sp}</span></div></li>)}</ol>
          <div className="note" style={{ marginBottom: 22 }}><b>Stay safe:</b> {s.bank_details}</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/inventory" className="btn">Keep browsing <Icon n="arrow" size={16} /></Link>
            {s.whatsapp && <a href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(`Hi, my reference is ${cleanRef ?? ""}`)}`} target="_blank" rel="noopener" className="btn ghost">Message us on WhatsApp</a>}
          </div>
        </div>
      </div>
    </div></section>
  );
}
