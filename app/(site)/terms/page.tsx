import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default async function Terms() {
  const s = await getSettings();
  return (
    <Legal title="Terms & Conditions">
      <p>These terms govern your use of this website and any purchase of machinery from {s.company} (&quot;we&quot;, &quot;us&quot;). By placing an order request you agree to them.</p>
      <h2>1. Who we are</h2>
      <p>{s.company} sells and exports construction machinery from China to buyers worldwide. Contact: {s.email}, {s.phone}. Registered office: {s.address}. Where shipments are carried out through our export partners, those partners act as the exporter of record.</p>
      <h2>2. Listings and prices</h2>
      <ul>
        <li>Prices are in US dollars and, unless stated, are FOB a Chinese port. They exclude sea freight, insurance, import duties, taxes and port charges.</li>
        <li>Listings describe the machine as accurately as we can. Photos may show the actual unit or a representative unit of the same model. Specifications are confirmed in the inspection report.</li>
        <li>Machines are sold subject to availability. An order request is not a contract until we confirm it in writing and receive the deposit.</li>
        <li>We may correct pricing or listing errors before confirmation.</li>
      </ul>
      <h2>3. Orders and payment</h2>
      <p>{s.payment_terms}</p>
      <ul>
        <li>The deposit ({s.deposit_percent}%) reserves the machine for you. The balance is due before the machine is released for shipping.</li>
        <li>Payment is by bank transfer or by the online payment methods we provide. Pay only to the accounts and links that our team confirms in writing; we are not responsible for payments sent elsewhere.</li>
        <li>Bank fees and currency conversion charges are paid by the buyer.</li>
      </ul>
      <h2>4. Inspection</h2>
      <p>Before the balance is due we provide photos, a video walk-around and an inspection report. You may appoint your own inspector at the yard at your cost. If you accept the balance request, you accept the machine&apos;s condition as shown in the report.</p>
      <h2>5. Shipping, delivery and risk</h2>
      <ul>
        <li>For FOB sales, risk passes to you when the machine is loaded on board the vessel. For CIF sales, risk passes on loading, and we arrange freight and minimum insurance to the named port.</li>
        <li>Shipping dates are estimates. We are not liable for delays caused by carriers, weather, port congestion, customs or events outside our control.</li>
        <li>You are responsible for import licences, permits, duties, taxes and clearance at the destination. Please confirm that the machine is permitted in your country before ordering.</li>
      </ul>
      <h2>6. Cancellation and refunds</h2>
      <p>See our <a href="/payment-and-refunds"><u>Payment &amp; Refund Policy</u></a>.</p>
      <h2>7. Warranty</h2>
      <p>Used machinery is sold as inspected, without warranty unless a written warranty is given in the quote. Statutory rights that cannot be excluded by law are not affected.</p>
      <h2>8. Limitation of liability</h2>
      <p>To the extent permitted by law, we are not liable for indirect or consequential losses, loss of profit or loss of use. Our total liability for any order is limited to the amount you paid us for that order.</p>
      <h2>9. Intellectual property</h2>
      <p>Brand names and model names belong to their respective owners and are used only to identify machines for sale. We are not affiliated with or endorsed by those manufacturers unless stated.</p>
      <h2>10. Website use</h2>
      <p>You agree not to misuse this website, attempt to access admin areas, scrape it at a harmful rate, or submit false information.</p>
      <h2>11. Governing law and disputes</h2>
      <p>These terms are governed by the laws of the People&apos;s Republic of China (excluding conflict-of-law rules), unless a signed sales contract states otherwise. We will try to settle any dispute by friendly negotiation first.</p>
      <h2>12. Changes</h2>
      <p>We may update these terms. The version published when you place your order applies to that order.</p>
      <h2>13. Contact</h2>
      <p>Questions about these terms: {s.email}.</p>
    </Legal>
  );
}
