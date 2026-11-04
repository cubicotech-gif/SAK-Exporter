import type { Metadata } from "next";
import Legal from "@/components/Legal";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function Cookies() {
  return (
    <Legal title="Cookie Policy">
      <p>Cookies are small text files stored on your device. This site keeps its use of them to a minimum.</p>
      <h2>Cookies we use</h2>
      <table><thead><tr><th>Purpose</th><th>Type</th><th>Details</th></tr></thead><tbody>
        <tr><td>Staff login to the admin area</td><td>Strictly necessary</td><td>Set only when staff sign in; expires after 12 hours.</td></tr>
        <tr><td>Hosting &amp; security</td><td>Strictly necessary</td><td>Set by our hosting provider to deliver the site securely.</td></tr>
      </tbody></table>
      <p>We do not currently use advertising or tracking cookies. If we add analytics later we will update this page and ask for consent where the law requires it.</p>
      <h2>Managing cookies</h2>
      <p>You can block or delete cookies in your browser settings. Blocking essential cookies will not affect browsing the inventory.</p>
    </Legal>
  );
}
