import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import Icon from "@/components/Icons";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = { title: "How buying works", description: "From choosing a machine to delivery at your port: payment, inspection, shipping and documents explained." };

export default async function How() {
  const s = await getSettings();
  const d = s.deposit_percent;
  return (
    <>
      <div className="page-head graticule"><div className="wrap narrow">
        <span className="label o">Buyer&apos;s guide</span>
        <h1>How buying from us works</h1>
        <p>Everything you need to know, in plain language, before you place an order.</p>
      </div></div>

      <section className="block"><div className="wrap narrow">
        <ol className="steps-list">
          <li><div><h3>Choose a machine</h3><p>Browse the <Link href="/inventory" style={{ textDecoration: "underline" }}>inventory</Link>. Every listing shows the year, hours, loading port, specifications and an FOB price in US dollars.</p></div></li>
          <li><div><h3>Send an order request</h3><p>It&apos;s free and nothing is charged online. Tell us your destination port and any deadline.</p></div></li>
          <li><div><h3>We confirm and quote</h3><p>Within one working day we contact you by WhatsApp, phone or email with the final quote — the machine, plus sea freight to your port if you want CIF, plus any attachments or spare parts.</p></div></li>
          <li><div><h3>Pay the {d}% deposit</h3><p>This confirms the order. We take the machine off the market and begin inspection and export paperwork.</p></div></li>
          <li><div><h3>Inspection &amp; video</h3><p>You receive an inspection report, photos and a video walk-around. You may also send your own inspector to the yard.</p></div></li>
          <li><div><h3>Pay the {100 - d}% balance</h3><p>Once you&apos;re happy, pay the remainder. We then release the machine for export and book the vessel.</p></div></li>
          <li><div><h3>Shipping &amp; documents</h3><p>We load the machine and send you tracking. Original documents follow for customs clearance at your port.</p></div></li>
        </ol>
      </div></section>

      <section className="block alt"><div className="wrap narrow prose">
        <h2>Prices and payment</h2>
        <p>{s.payment_terms}</p>
        <table><thead><tr><th>Term</th><th>What it means for you</th></tr></thead><tbody>
          <tr><td><b>FOB</b> · Free On Board</td><td>The machine, inland transport and export clearance up to loading on the ship at a Chinese port. You pay sea freight, insurance and import costs.</td></tr>
          <tr><td><b>CIF</b> · Cost, Insurance, Freight</td><td>We quote the machine plus sea freight and basic insurance to your destination port. You pay import duty, port charges and delivery from the port.</td></tr>
        </tbody></table>
        <p>Payments are arranged with our team by bank transfer (T/T). We never ask for payment to a personal account — always check the bank details on your signed proforma invoice.</p>

        <h2>Inspection and condition</h2>
        <p>Every machine is checked before the balance is due: engine, hydraulics, undercarriage or tyres, cab and electrics. You get photos, a video walk-around and a written report. If anything differs from the listing, we tell you before you pay the balance.</p>

        <h2>How it ships</h2>
        <table><thead><tr><th>Method</th><th>Typical machines</th></tr></thead><tbody>
          <tr><td><b>Container</b> 20ft / 40ft HC</td><td>Mini excavators, skid steers, compact track loaders, spare parts</td></tr>
          <tr><td><b>Flat rack / open top</b></td><td>Mid-size excavators and wheel loaders</td></tr>
          <tr><td><b>RoRo / break-bulk</b></td><td>Large dozers, cranes, trucks and mining equipment</td></tr>
        </tbody></table>
        <p>Typical sea transit from China is 1–7 weeks depending on destination and season. We give you the exact schedule when the vessel is booked.</p>

        <h2>Documents you receive</h2>
        <ul>
          <li>Commercial invoice and packing list</li>
          <li>Bill of lading</li>
          <li>Certificate of origin (when required)</li>
          <li>Export declaration and inspection report</li>
        </ul>
        <div className="note"><b>Check your import rules first.</b> Some countries restrict the age of used machinery, require pre-shipment inspection certificates, or charge higher duty. Tell us your country and we&apos;ll tell you what we normally provide — but you remain responsible for import compliance.</div>
      </div></section>

      <section className="block"><div className="wrap narrow">
        <span className="label o">More questions</span>
        <h2 style={{ marginTop: 10 }}>Common questions</h2>
        <Faq items={[
          ["Is the deposit refundable?", "If we cannot supply the machine, or it differs materially from the listing, your deposit is refunded. See the Payment & Refund Policy for the details."],
          ["Can I buy more than one machine?", "Yes. Multiple units often ship together and can reduce the freight cost per machine. Tell us the quantity when you order."],
          ["Do you offer spare parts?", "Yes — buckets, tracks, filters and common wear parts can be added to the same shipment. Ask for a quote."],
          ["Can you deliver beyond the port?", "We can introduce you to clearing agents at most major ports who handle customs and inland delivery for you."],
        ]} />
        <p style={{ marginTop: 32, display: "flex", gap: 10, flexWrap: "wrap" }}><Link href="/inventory" className="btn">Browse machines <Icon n="arrow" size={16} /></Link><Link href="/contact" className="btn ghost">Talk to our team</Link></p>
      </div></section>
    </>
  );
}
