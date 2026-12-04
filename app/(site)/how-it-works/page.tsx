import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import Icon from "@/components/Icons";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = { title: "How to buy", description: "How ordering works: proforma invoice, payment, inspection, shipping and documents — for machinery, vehicles and parts." };

export default async function How() {
  const s = await getSettings();
  const d = s.deposit_percent;
  return (
    <>
      <div className="page-head"><div className="wrap narrow">
        <span className="eyebrow dark"><span className="dot" />Buyer&apos;s guide</span>
        <h1>How to buy from us</h1>
        <p>The same simple process for machinery, vehicles and parts — with no payment taken on this website.</p>
      </div></div>

      <section className="block"><div className="wrap narrow">
        <ol className="timeline-list">
          <li><h3>Find your item</h3><p>Use the search bar (keyword, stock ID, VIN or part number) or the advanced search. Set <b>Ship to</b> at the top of the page to see the total price to your port on every listing.</p></li>
          <li><h3>Check the total price</h3><p>On the item page, the calculator adds freight, marine insurance and pre-shipment inspection (where your country requires it) to the FOB price.</p></li>
          <li><h3>Send the order</h3><p>Click <b>Buy now</b> and send the form. It&apos;s free and reserves nothing yet — we first confirm availability.</p></li>
          <li><h3>Receive your proforma invoice</h3><p>Within one working day we email a proforma invoice with the final price, our bank details and the payment due date ({s.payment_days} days).</p></li>
          <li><h3>Pay {`${d}%`} deposit (parts: in full)</h3><p>Pay by bank transfer (T/T) and send us the transfer slip. The item is then reserved for you.</p></li>
          <li><h3>Inspection &amp; balance</h3><p>For vehicles and machines you receive the inspection report, photos and video. Happy? Pay the {100 - d}% balance.</p></li>
          <li><h3>Shipping &amp; documents</h3><p>We book the next vessel (see the <Link href="/shipping-schedule" style={{ textDecoration: "underline" }}>shipping schedule</Link>), send tracking, and courier the original B/L, invoice and export certificate for customs clearing.</p></li>
        </ol>
      </div></section>

      <section className="block white"><div className="wrap narrow prose">
        <h2>Price terms explained</h2>
        <table><thead><tr><th>Term</th><th>What&apos;s included</th></tr></thead><tbody>
          <tr><td><b>FOB</b></td><td>The item, local transport and export clearance up to loading at the port of origin.</td></tr>
          <tr><td><b>C&amp;F</b></td><td>FOB plus sea freight to your destination port.</td></tr>
          <tr><td><b>CIF</b></td><td>C&amp;F plus marine insurance ({s.insurance_percent}% of the C&amp;F value).</td></tr>
        </tbody></table>
        <p>{s.payment_terms}</p>
        <h2>How it ships</h2>
        <table><thead><tr><th>Method</th><th>Used for</th></tr></thead><tbody>
          <tr><td><b>RoRo</b></td><td>Cars, SUVs, vans, trucks and self-driving machines</td></tr>
          <tr><td><b>Container / flat rack</b></td><td>Mini excavators, skid steers, attachments; containers can be shared to save cost</td></tr>
          <tr><td><b>Courier / consolidation</b></td><td>Auto parts — door delivery, or packed inside your vehicle or container</td></tr>
        </tbody></table>
        <div className="note"><b>Check your import rules.</b> Some countries limit vehicle age or steering side, or require pre-shipment inspection. Tell us your country and we&apos;ll advise — the buyer remains responsible for import compliance.</div>
      </div></section>

      <section className="block"><div className="wrap narrow">
        <h2>Common questions</h2>
        <Faq items={[
          ["Is the deposit refundable?", "If we cannot supply the item, or it differs materially from the listing, your deposit is refunded. See the Payment & Refund Policy."],
          ["How long do I have to pay?", `The proforma invoice is valid for ${s.payment_days} days. If payment isn't received, the item returns to stock.`],
          ["Can I combine parts with my vehicle?", "Yes — parts can be packed in the same container or inside the vehicle where allowed, which saves courier cost."],
          ["Can I buy several units?", "Yes. Multiple units usually ship together and lower the freight per unit."],
        ]} />
        <p style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap" }}><Link href="/cars" className="btn">Browse vehicles <Icon n="arrow" size={16} /></Link><Link href="/machinery" className="btn ghost">Machinery</Link><Link href="/parts-finder" className="btn ghost">Find a part</Link></p>
      </div></section>
    </>
  );
}
