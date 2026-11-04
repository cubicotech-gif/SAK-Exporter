import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

export default async function Thanks({ searchParams }: { searchParams: Promise<{ ref?: string; t?: string }> }) {
  const { ref, t } = await searchParams;
  const s = await getSettings();
  const order = t === "order";
  return (
    <section className="block"><div className="wrap narrow prose">
      <span className="eyebrow">{order ? "Order request received" : "Message received"}</span>
      <h1>Thank you — we&apos;ve got it.</h1>
      {ref && <p>Your reference: <b>{ref}</b></p>}
      {order ? (
        <>
          <p>No payment has been taken. Here&apos;s what happens next:</p>
          <ol>
            <li>Our team contacts you within one working day with the final quote.</li>
            <li>You pay the {s.deposit_percent}% deposit to confirm the order.</li>
            <li>We inspect the machine and send you the report and video.</li>
            <li>You pay the balance and we ship.</li>
          </ol>
        </>
      ) : <p>Our team will reply by email or WhatsApp within one working day.</p>}
      <p><Link href="/inventory" className="btn">Keep browsing</Link></p>
    </div></section>
  );
}
