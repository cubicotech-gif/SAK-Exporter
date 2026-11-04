import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = { title: "How buying works", description: "From choosing a machine to delivery at your port: payment, inspection, shipping and documents explained." };

export default async function How() {
  const s = await getSettings();
  const d = s.deposit_percent;
  return (
    <>
      <div className="page-head"><div className="wrap narrow"><h1>How buying from us works</h1><p className="muted" style={{ margin: 0 }}>Everything you need to know, in plain language, before you place an order.</p></div></div>
      <section className="block"><div className="wrap narrow prose">
        <h2>Step by step</h2>
        <ol>
          <li><b>Choose a machine.</b> Browse the <Link href="/inventory"><u>inventory</u></Link>. Each listing shows the year, hours, location, specs and an FOB price.</li>
          <li><b>Send an order request.</b> It&apos;s free and no payment is taken. Tell us your destination port.</li>
          <li><b>We confirm and quote.</b> Within one working day our team contacts you by phone, WhatsApp or email with the final quote: machine + shipping to your port (if you want CIF), plus any attachments.</li>
          <li><b>Pay the {d}% deposit.</b> This confirms the order. We take the machine off the market and begin inspection and paperwork.</li>
          <li><b>Inspection &amp; video.</b> You receive an inspection report, photos and a video walk-around. You may also send your own inspector to the yard.</li>
          <li><b>Pay the balance ({100 - d}%).</b> Once you are happy, pay the remainder. We then release the machine for export.</li>
          <li><b>Shipping &amp; documents.</b> We load the machine, book the vessel and send you tracking. Original documents follow for customs clearance at your port.</li>
        </ol>

        <h2>Prices and payment</h2>
        <p>{s.payment_terms}</p>
        <table><thead><tr><th>Term</th><th>What it means for you</th></tr></thead><tbody>
          <tr><td><b>FOB</b> (Free On Board)</td><td>Price includes the machine, local transport and export clearance up to loading on the ship at a Chinese port. You pay sea freight, insurance and import costs.</td></tr>
          <tr><td><b>CIF</b> (Cost, Insurance, Freight)</td><td>We quote the machine plus sea freight and basic insurance to your destination port. You pay import duty, port charges and delivery from the port.</td></tr>
        </tbody></table>
        <p>Payments are currently arranged with our team by bank transfer. Online card/gateway payments are being added soon.</p>

        <h2>Inspection and condition</h2>
        <p>Every machine is checked before the balance is due: engine, hydraulics, undercarriage or tyres, cab and electrics. You get photos, a video walk-around and a written report. If anything differs from the listing, we tell you before you pay the balance.</p>

        <h2>Shipping</h2>
        <ul>
          <li><b>Container</b> — small machines (mini excavators, skid steers) fit in 20ft/40ft containers.</li>
          <li><b>Flat rack / open top</b> — mid-size excavators and loaders.</li>
          <li><b>RoRo or break-bulk</b> — large dozers, cranes and mining trucks.</li>
        </ul>
        <p>Typical sea transit from China is 3–6 weeks depending on the destination and season. We give you the exact schedule when the vessel is booked.</p>

        <h2>Documents you receive</h2>
        <ul>
          <li>Commercial invoice and packing list</li>
          <li>Bill of lading</li>
          <li>Certificate of origin (when required)</li>
          <li>Export declaration and inspection report</li>
        </ul>
        <div className="note"><b>Check your import rules first.</b> Some countries restrict the age or condition of used machinery, require pre-shipment inspection certificates, or charge higher duty. Tell us your country and we&apos;ll tell you what we normally provide — but you remain responsible for import compliance.</div>

        <h2>Common questions</h2>
        <Faq items={[
          ["Is the deposit refundable?", "If we cannot supply the machine, or it differs materially from the listing, your deposit is refunded. See the Payment & Refund Policy for the details."],
          ["Can I buy more than one machine?", "Yes. Multiple units often ship together and can reduce the freight cost per machine. Tell us the quantity when you order."],
          ["Do you offer spare parts?", "Yes — buckets, tracks, filters and common wear parts can be added to the same shipment. Ask for a quote."],
        ]} />
        <p style={{ marginTop: 28 }}><Link href="/inventory" className="btn">Browse machines</Link></p>
      </div></section>
    </>
  );
}
