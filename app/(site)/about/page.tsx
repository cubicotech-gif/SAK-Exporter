import type { Metadata } from "next";
import Link from "next/link";
import { IMG } from "@/lib/images";
import { getSettings } from "@/lib/db";

export const metadata: Metadata = { title: "About us", description: "Who we are and how we move construction machinery from China to buyers worldwide." };

export default async function About() {
  const s = await getSettings();
  return (
    <>
      <div className="page-head"><div className="wrap narrow"><h1>About {s.company}</h1><p className="muted" style={{ margin: 0 }}>We buy, inspect and ship construction machinery out of China.</p></div></div>
      <section className="block"><div className="wrap two">
        <div className="prose">
          <h2>China is where the machines are</h2>
          <p>China builds more construction machinery than anywhere else, and its secondary market is full of well-maintained excavators, loaders and trucks that contractors elsewhere struggle to find at fair prices.</p>
          <p>We connect those machines to buyers in Africa, the Middle East, Asia and Latin America. We list what is actually in stock, show the price up front, and take care of inspection, paperwork and shipping so you don&apos;t need a local agent in China.</p>
          <p>We currently ship through established export partners while our own export licence is being finalised, so your paperwork and shipments are handled by licensed exporters from day one.</p>
        </div>
        <img className="photo" src={IMG["komatsu-pc138"]} alt="Excavator at work" loading="lazy" />
      </div></section>
      <section className="block tint"><div className="wrap">
        <h2>How we work</h2>
        <div className="steps" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
          <div className="step"><h3>Honest listings</h3><p>Hours, year and condition are written as they are. If a machine has a weak point, we say so.</p></div>
          <div className="step"><h3>Inspect before you pay</h3><p>You see the report and the video before the balance is due.</p></div>
          <div className="step"><h3>A person you can call</h3><p>You get a named contact on WhatsApp, phone and email — not a ticket number.</p></div>
        </div>
      </div></section>
      <section className="cta-band"><div className="wrap"><h2>Ready to talk?</h2><Link href="/contact" className="btn">Contact our team</Link></div></section>
    </>
  );
}
