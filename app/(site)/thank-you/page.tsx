import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/db";
import Icon from "@/components/Icons";

export const metadata: Metadata = { title: "Request received", robots: { index: false } };

export default async function Thanks({ searchParams }: { searchParams: Promise<{ ref?: string; t?: string }> }) {
  const { ref, t } = await searchParams;
  const s = await getSettings();
  const order = t === "order";
  const cleanRef = ref && /^SAK-[A-Z0-9-]{4,20}$/.test(ref) ? ref : null;
  return (
    <section className="block"><div className="wrap narrow">
      <div className="receipt">
        <div className="r-head">
          <div><span className="label o">{order ? "Order request received" : "Request received"}</span><h1>Thank you — we&apos;ve got it.</h1></div>
          {cleanRef && <div className="ref"><span className="label">Your reference</span><b>{cleanRef}</b></div>}
        </div>
        <div className="r-body">
          <p className="muted">No payment has been taken. Keep your reference handy when you speak to our team.</p>
          {order ? (
            <ol className="track">
              <li className="done"><div><b>Request received</b><span>Your order request is with our export desk.</span></div></li>
              <li><div><b>Final quote — within one working day</b><span>We confirm availability and send the price, FOB or CIF to your port.</span></div></li>
              <li><div><b>{s.deposit_percent}% deposit</b><span>Reserves the machine and starts inspection and paperwork.</span></div></li>
              <li><div><b>Inspection report &amp; video</b><span>You see the actual unit before paying the balance.</span></div></li>
              <li><div><b>Balance &amp; shipping</b><span>We book the vessel and send tracking and documents.</span></div></li>
            </ol>
          ) : (
            <ol className="track">
              <li className="done"><div><b>Request received</b><span>Our sourcing team has your details.</span></div></li>
              <li><div><b>Reply within one working day</b><span>By email or WhatsApp, with matching machines or questions.</span></div></li>
            </ol>
          )}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/inventory" className="btn">Keep browsing <Icon n="arrow" size={16} /></Link>
            {s.whatsapp && <a href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(`Hi, my reference is ${cleanRef ?? ""}`)}`} target="_blank" rel="noopener" className="btn ghost">Message us on WhatsApp</a>}
          </div>
        </div>
      </div>
    </div></section>
  );
}
