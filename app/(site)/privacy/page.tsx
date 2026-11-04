import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Privacy Policy" };

export default async function Privacy() {
  const s = await getSettings();
  return (
    <Legal title="Privacy Policy">
      <p>This policy explains what personal data {s.company} collects through this website, why, and the choices you have.</p>
      <h2>1. What we collect</h2>
      <ul>
        <li><b>Details you give us:</b> name, email, phone/WhatsApp, company, country, destination port, machines of interest and your messages.</li>
        <li><b>Order and payment records:</b> order references, quotes, invoices and payment confirmations. Card details are never stored by us; they are handled by the payment provider once online payments launch.</li>
        <li><b>Technical data:</b> IP address, browser type and pages visited, collected through server logs and essential cookies.</li>
      </ul>
      <h2>2. How we use it</h2>
      <ul>
        <li>To reply to enquiries and process orders, quotes, payments, shipping and customs documents.</li>
        <li>To keep records required by law (tax, customs and anti-fraud).</li>
        <li>To keep the website secure and working.</li>
        <li>To contact you about your order. We only send marketing if you agree, and you can opt out at any time.</li>
      </ul>
      <h2>3. Legal basis</h2>
      <p>Where data protection law (such as the GDPR) applies, we rely on performance of a contract, legitimate interests (running and securing our business), legal obligations, and consent where we ask for it.</p>
      <h2>4. Who we share it with</h2>
      <ul>
        <li>Export and logistics partners, shipping lines, freight forwarders and customs brokers, only as needed to ship your order.</li>
        <li>Service providers that host our website and database (e.g. Vercel, Supabase), payment providers and banks.</li>
        <li>Authorities when required by law.</li>
      </ul>
      <p>We do not sell your personal data.</p>
      <h2>5. International transfers</h2>
      <p>Because we export from China to many countries, your data may be processed in China, the destination country and wherever our hosting providers operate. We take reasonable steps to protect it wherever it goes.</p>
      <h2>6. Retention</h2>
      <p>We keep enquiry data for up to 2 years and order and financial records for as long as the law requires (usually at least 5–7 years).</p>
      <h2>7. Your rights</h2>
      <p>Depending on where you live, you may ask to access, correct, delete or export your data, object to or restrict its use, or withdraw consent. Email {s.email} and we will respond within 30 days.</p>
      <h2>8. Security</h2>
      <p>We use encrypted connections, restricted admin access and trusted hosting providers. No system is perfectly secure, so please do not send sensitive documents by unencrypted channels.</p>
      <h2>9. Cookies</h2>
      <p>See our <a href="/cookies"><u>Cookie Policy</u></a>.</p>
      <h2>10. Children</h2>
      <p>Our services are for businesses and adults. We do not knowingly collect data from children.</p>
      <h2>11. Changes and contact</h2>
      <p>We may update this policy; the date above shows the latest version. Questions: {s.email}, {s.address}.</p>
    </Legal>
  );
}
