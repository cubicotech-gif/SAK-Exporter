import type { Metadata } from "next";
import Link from "next/link";
import { IMG } from "@/lib/images";
import { getSettings } from "@/lib/db";
import Icon from "@/components/Icons";

export const metadata: Metadata = { title: "About us", description: "Who we are and how we move construction machinery from China to buyers worldwide." };

export default async function About() {
  const s = await getSettings();
  return (
    <>
      <div className="page-head graticule"><div className="wrap narrow">
        <span className="label o">About</span>
        <h1>We find the machine. We check it. We ship it.</h1>
        <p>{s.company} buys, inspects and exports construction machinery out of China for contractors, quarries and fleet owners worldwide.</p>
      </div></div>
      <section className="block"><div className="wrap two">
        <div className="prose">
          <h2>China is where the machines are</h2>
          <p>China builds more construction machinery than anywhere else, and its secondary market is full of well-maintained excavators, loaders and trucks that contractors elsewhere struggle to find at fair prices.</p>
          <p>We connect those machines to buyers in Africa, the Middle East, Asia and Latin America. We list what is actually in stock, show the price up front, and take care of inspection, paperwork and shipping so you don&apos;t need a local agent in China.</p>
          <p>We currently ship through established export partners while our own export licence is being finalised, so your paperwork and shipments are handled by licensed exporters from day one.</p>
        </div>
        <img className="photo" src={IMG["komatsu-pc138"]} alt="Excavator at work on a city road" loading="lazy" decoding="async" />
      </div></section>
      <section className="block alt"><div className="wrap">
        <div className="sec-head"><div><span className="label o">How we work</span><h2>Three promises on every order</h2></div></div>
        <div className="pledges">
          <div className="pledge"><div className="n">01</div><h3>Honest listings</h3><p>Hours, year and condition are written as they are. If a machine has a weak point, we say so up front.</p></div>
          <div className="pledge"><div className="n">02</div><h3>Inspect before you pay</h3><p>You see the report and the video of the actual unit before the balance is due.</p></div>
          <div className="pledge"><div className="n">03</div><h3>A person you can call</h3><p>You get a named contact on WhatsApp, phone and email — not a ticket number.</p></div>
        </div>
      </div></section>
      <section className="cta-band"><div className="wrap"><div><h2>Ready to talk machines?</h2><p>{s.hours}</p></div><Link href="/contact" className="btn">Contact our team <Icon n="arrow" size={16} /></Link></div></section>
    </>
  );
}
