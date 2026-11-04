import Link from "next/link";
import { getSettings, listProducts } from "@/lib/db";
import { IMG } from "@/lib/images";
import MachineCard from "@/components/MachineCard";
import Faq from "@/components/Faq";

const TILES: [string, string][] = [
  ["Excavators", IMG["komatsu-pc200"]],
  ["Wheel Loaders", IMG["loader-cat"]],
  ["Bulldozers", IMG["dozer-komatsu"]],
  ["Dump Trucks", IMG.howo],
];

export default async function Home() {
  const [s, products] = await Promise.all([getSettings(), listProducts()]);
  const live = products.filter((p) => p.status !== "sold");
  const featured = (live.filter((p) => p.featured).length ? live.filter((p) => p.featured) : live).slice(0, 6);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="eyebrow">China → worldwide · heavy machinery export</span>
            <h1>{s.hero_title}</h1>
            <p className="lead">{s.hero_sub}</p>
            <div className="cta">
              <Link href="/inventory" className="btn">See available machines</Link>
              <Link href="/how-it-works" className="btn ghost">How buying works</Link>
            </div>
          </div>
          <div className="hero-photo">
            <img src={IMG.ship} alt="Container ship loading at a port terminal" />
            <span className="tag">Loaded at Chinese ports · delivered to yours</span>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <span className="eyebrow">Browse by type</span>
          <h2>What are you looking for?</h2>
          <div className="cats">
            {TILES.map(([name, img]) => (
              <Link key={name} href={`/inventory?category=${encodeURIComponent(name)}`} className="cat">
                <img src={img} alt={name} loading="lazy" /><span>{name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="block tint">
        <div className="wrap">
          <div className="toolbar">
            <div><span className="eyebrow">Ready to ship</span><h2 style={{ margin: 0 }}>Machines in stock now</h2></div>
            <Link href="/inventory" className="btn ghost">View all {live.length} machines</Link>
          </div>
          <div className="grid">{featured.map((p) => <MachineCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <span className="eyebrow">Simple from start to finish</span>
          <h2>Four steps, all online</h2>
          <div className="steps">
            <div className="step"><h3>Pick your machine</h3><p>Browse the inventory, check photos, hours, specs and the FOB price. Ask us for more photos or a video any time.</p></div>
            <div className="step"><h3>Place the order</h3><p>Send the order request — no payment yet. Our team calls or WhatsApps you with a final quote including shipping to your port.</p></div>
            <div className="step"><h3>Pay {s.deposit_percent}% to confirm</h3><p>Pay the {s.deposit_percent}% deposit online. We reserve the machine, inspect it and send you the report and video.</p></div>
            <div className="step"><h3>We ship it to you</h3><p>Pay the balance, we handle export papers and loading. You receive tracking and the shipping documents.</p></div>
          </div>
        </div>
      </section>

      <section className="block tint">
        <div className="wrap two">
          <div>
            <span className="eyebrow">Why buyers come back</span>
            <h2>No surprises between China and your site</h2>
            <ul className="ticks">
              <li><b>Real prices shown.</b> Every listing has an FOB price and the terms next to it.</li>
              <li><b>Inspected before you pay the balance.</b> Photos, video walk-around and an inspection report.</li>
              <li><b>One team for the paperwork.</b> Invoice, packing list, bill of lading and certificate of origin.</li>
              <li><b>We speak your trade.</b> FOB, CIF, containers, flat racks or RoRo — we explain the options.</li>
            </ul>
          </div>
          <img className="photo" src={IMG["crane-ltm"]} alt="Mobile crane lifting equipment" loading="lazy" />
        </div>
      </section>

      <section className="block">
        <div className="wrap narrow">
          <span className="eyebrow">Questions buyers ask first</span>
          <h2>Quick answers</h2>
          <Faq items={[
            ["Do I have to pay to place an order?", "No. Placing an order request is free and reserves nothing. You pay only after our team confirms the machine and sends you a final quote."],
            ["How much is the deposit?", `${s.deposit_percent}% of the machine price confirms the order. The balance is paid before the machine is released for shipping.`],
            ["Can I see the machine before paying the balance?", "Yes. We send the inspection report and a video walk-around. You can also appoint your own inspector at the yard."],
            ["Which countries do you ship to?", "Anywhere with a seaport. Africa, the Middle East, South and Southeast Asia, Central Asia and Latin America are the most common routes."],
            ["Who pays import duty?", "You do — duties and local taxes are set by your country and are paid on arrival. We can tell you what documents your customs normally ask for."],
          ]} />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>Can&apos;t find the machine you need?</h2>
          <Link href="/contact" className="btn">Tell us what you need</Link>
        </div>
      </section>
    </>
  );
}
