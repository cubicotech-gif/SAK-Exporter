import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Payment & Refund Policy" };

export default async function Refunds() {
  const s = await getSettings();
  const d = s.deposit_percent;
  return (
    <Legal title="Payment & Refund Policy">
      <h2>Payment schedule</h2>
      <table><thead><tr><th>Stage</th><th>Amount</th><th>When</th></tr></thead><tbody>
        <tr><td>Deposit</td><td>{d}% of the machine price</td><td>After our written order confirmation; reserves the machine</td></tr>
        <tr><td>Balance</td><td>{100 - d}% plus freight/insurance if quoted CIF</td><td>After inspection report and before release for shipping</td></tr>
      </tbody></table>
      <p>We will never ask you to pay to a personal account or to a payment link that our team has not confirmed with you directly. If in doubt, call us.</p>
      <h2>When your deposit is refunded in full</h2>
      <ul>
        <li>We cannot supply the machine (for example it was sold or damaged before shipping).</li>
        <li>The inspection shows the machine is materially different from the listing and you decide not to proceed.</li>
        <li>We cancel the order for any reason other than your breach.</li>
      </ul>
      <p>Refunds are made to the account that paid, within 14 working days. Bank charges on your side are not refundable.</p>
      <h2>If you cancel</h2>
      <ul>
        <li><b>Before inspection starts:</b> we keep a small administration fee of up to 3% of the machine price and refund the rest.</li>
        <li><b>After inspection or once export paperwork has started:</b> the deposit is non-refundable, because we have held the machine off the market and incurred costs, unless the machine differs materially from the listing.</li>
        <li><b>After the balance is paid and the machine is shipped:</b> orders cannot be cancelled.</li>
      </ul>
      <h2>Machine differs from the listing</h2>
      <p>Tell us before the balance is paid. We will offer a price adjustment, a replacement or a refund.</p>
      <h2>After delivery</h2>
      <p>Used machinery is sold as inspected. Please inspect the machine on arrival, record any shipping damage with the port or carrier, and tell us within 7 days so we can help with the insurance claim where cover applies.</p>
      <h2>Disputes</h2>
      <p>Contact {s.email} with your order reference. We aim to respond within 2 working days.</p>
    </Legal>
  );
}
