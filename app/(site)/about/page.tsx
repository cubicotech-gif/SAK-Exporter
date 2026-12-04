import type { Metadata } from "next";
import Link from "next/link";
import { IMG } from "@/lib/images";
import { getSettings } from "@/lib/db";
import Icon from "@/components/Icons";

export const metadata: Metadata = { title: "About us", description: "Who we are: machinery, vehicles and auto parts sourced worldwide and shipped to your port." };

export default async function About() {
  const s = await getSettings();
  return (
    <>
      <div className="page-head"><div className="wrap narrow">
        <span className="eyebrow dark"><span className="dot" />About {s.company}</span>
        <h1>We find it, check it and ship it — from wherever it is.</h1>
        <p>{s.company} sources heavy machinery, vehicles and auto parts for contractors, dealers, garages and families in Africa, the Middle East, Asia and beyond.</p>
      </div></div>
      <section className="block"><div className="wrap two">
        <div className="prose">
          <h2>Two divisions, one export desk</h2>
          <p><b>Heavy machinery</b> — excavators, loaders, dozers, trucks and cranes, mostly from China&apos;s large secondary market.</p>
          <p><b>Cars &amp; parts</b> — vehicles from Japan, the UAE, Korea, Thailand and Europe, and genuine or aftermarket parts sourced wherever the right part is in stock.</p>
          <p>Whatever you buy, you deal with one team: one proforma invoice, one shipment, one set of documents.</p>
        </div>
        <img className="photo" src={IMG.ship} alt="Container ship at a port terminal" loading="lazy" decoding="async" />
      </div></section>
      <section className="block white"><div className="wrap">
        <div className="features">
          <div className="feature"><div className="ic"><Icon n="tag" size={22} /></div><h3>Honest listings</h3><p>Year, mileage or hours and condition as they are. If something has a weak point, we say so.</p></div>
          <div className="feature blue"><div className="ic"><Icon n="video" size={22} /></div><h3>See it before the balance</h3><p>Inspection report and video before you pay the remainder. Parts are fitment-checked against your VIN.</p></div>
          <div className="feature green"><div className="ic"><Icon n="phone" size={22} /></div><h3>A person you can call</h3><p>A named contact on WhatsApp, phone and email — not a ticket number.</p></div>
        </div>
      </div></section>
      <section className="block tight"><div className="wrap"><div className="cta"><div><h2>Ready to talk?</h2><p>{s.hours}</p></div><Link href="/contact" className="btn ink">Contact our team <Icon n="arrow" size={16} /></Link></div></div></section>
    </>
  );
}
