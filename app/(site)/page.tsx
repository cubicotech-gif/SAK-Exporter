import Link from "next/link";
import { getSettings, listProducts } from "@/lib/db";
import { IMG } from "@/lib/images";
import { money } from "@/lib/format";
import { CATEGORIES } from "@/lib/types";
import MachineCard from "@/components/MachineCard";
import Faq from "@/components/Faq";
import Icon from "@/components/Icons";

const TILE_IMG: Record<string, string> = {
  Excavators: IMG["komatsu-pc200"],
  "Wheel Loaders": IMG["loader-cat"],
  Bulldozers: IMG["dozer-komatsu"],
  "Dump Trucks": IMG.howo,
  Cranes: IMG["crane-ltm"],
  "Backhoe Loaders": IMG.backhoe,
  "Skid Steer Loaders": IMG.bobcat,
};
const BRANDS = ["Komatsu", "Caterpillar", "Hitachi", "Liebherr", "JCB", "Sany", "XCMG", "Zoomlion", "Volvo CE", "Doosan", "Hyundai", "Sinotruk", "Shantui", "Case", "Bobcat"];
const REGIONS: [string, string, string[]][] = [
  ["Africa", "Our busiest route. Contractors, quarries and mines across the continent.", ["Mombasa", "Apapa, Lagos", "Dar es Salaam", "Tema", "Durban"]],
  ["Middle East", "Fast sailings and strong demand for loaders, trucks and cranes.", ["Jebel Ali", "Dammam", "Aqaba", "Umm Qasr"]],
  ["South Asia", "Excavators and compact machines for roads and housing.", ["Chittagong", "Karachi", "Colombo", "Nhava Sheva"]],
  ["Southeast Asia", "Short transit times from northern and southern China.", ["Hai Phong", "Jakarta", "Manila", "Port Klang"]],
  ["Central Asia", "Machines moved by sea and onward rail or road.", ["Almaty", "Tashkent", "Ulaanbaatar"]],
  ["Latin America", "Mining and construction fleets across the Pacific coast.", ["Callao", "Valparaíso", "Guayaquil", "Santos"]],
];

export default async function Home() {
  const [s, products] = await Promise.all([getSettings(), listProducts()]);
  const live = products.filter((p) => p.status !== "sold");
  const feat = live.filter((p) => p.featured);
  const featured = (feat.length ? feat : live).slice(0, 6);
  const spot = featured[0];
  const brands = [...new Set(products.map((p) => p.brand))].filter(Boolean).sort();
  const count = (c: string) => products.filter((p) => p.category === c && p.status !== "sold").length;
  const cats = CATEGORIES.filter((c) => count(c) > 0);

  return (
    <>
      <section className="hero2">
        <div className="wrap">
          <div>
            <span className="eyebrow">China → worldwide · heavy machinery export</span>
            <h1>{s.hero_title}</h1>
            <p className="lead">{s.hero_sub}</p>
            <div className="cta">
              <Link href="/inventory" className="btn">See available machines <Icon n="arrow" size={18} /></Link>
              <Link href="/how-it-works" className="btn outline-light">How buying works</Link>
            </div>
          </div>
          <div className="hero-art">
            <div className="pic"><img src={IMG.ship} alt="Container ship loading at a port terminal" /></div>
            {spot && (
              <Link href={`/inventory/${spot.slug}`} className="float-card">
                {spot.images[0] && <img src={spot.images[0]} alt="" />}
                <div><small><span className="live-dot" />Just listed</small><b>{spot.title}</b><span className="pr">{money(spot.price_usd)}</span></div>
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="finder wrap reveal">
        <form action="/inventory" method="get">
          <div><label htmlFor="f-cat">Machine type</label><select id="f-cat" name="category" defaultValue=""><option value="">Any type</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label htmlFor="f-brand">Brand</label><select id="f-brand" name="brand" defaultValue=""><option value="">Any brand</option>{brands.map((b) => <option key={b}>{b}</option>)}</select></div>
          <div><label htmlFor="f-max">Budget (FOB)</label><select id="f-max" name="max" defaultValue=""><option value="">Any budget</option><option value="20000">Up to US$ 20,000</option><option value="40000">Up to US$ 40,000</option><option value="80000">Up to US$ 80,000</option><option value="150000">Up to US$ 150,000</option></select></div>
          <button className="btn">Find machines <Icon n="arrow" size={18} /></button>
        </form>
      </div>

      <div className="wrap">
        <div className="trust">
          <div className="reveal"><span className="ic"><Icon n="tag" /></span><p><b>Prices shown up front</b><span className="t">Every listing has an FOB price and its terms. No guessing.</span></p></div>
          <div className="reveal" style={{ "--d": ".08s" } as React.CSSProperties}><span className="ic"><Icon n="shield" /></span><p><b>Inspected before you pay</b><span className="t">Photos, video walk-around and a written report first.</span></p></div>
          <div className="reveal" style={{ "--d": ".16s" } as React.CSSProperties}><span className="ic"><Icon n="ship" /></span><p><b>We handle the shipping</b><span className="t">Loading, export papers and a booked vessel to your port.</span></p></div>
          <div className="reveal" style={{ "--d": ".24s" } as React.CSSProperties}><span className="ic"><Icon n="lock" /></span><p><b>{s.deposit_percent}% to confirm</b><span className="t">Pay the rest only after you&apos;ve seen the inspection.</span></p></div>
        </div>
      </div>

      <section className="block">
        <div className="wrap">
          <div className="sec-head reveal"><div><span className="eyebrow">Browse by type</span><h2>What are you looking for?</h2></div><Link href="/inventory" className="link-arrow">All machines <Icon n="arrow" size={18} /></Link></div>
          <div className="mosaic">
            {cats.slice(0, 7).map((c, i) => (
              <Link key={c} href={`/inventory?category=${encodeURIComponent(c)}`} className="tile reveal" style={{ "--d": `${i * 0.05}s` } as React.CSSProperties}>
                <img src={TILE_IMG[c]} alt={c} loading="lazy" />
                <div className="lbl"><div><h3>{c}</h3><small>{count(c)} available</small></div><span className="go"><Icon n="arrow" size={20} /></span></div>
              </Link>
            ))}
            <Link href="/inventory" className="tile all reveal"><div><h3>View all<br />{live.length} machines</h3></div></Link>
          </div>
        </div>
      </section>

      <div className="marq" aria-label="Brands we source">
        <div className="marq-track">{[...BRANDS, ...BRANDS].map((b, i) => <span key={i}>{b}</span>)}</div>
      </div>

      <section className="block">
        <div className="wrap">
          <div className="sec-head reveal"><div><span className="eyebrow">Ready to ship</span><h2>Machines in stock now</h2></div><Link href="/inventory" className="link-arrow">View all {live.length} <Icon n="arrow" size={18} /></Link></div>
          <div className="grid">{featured.map((p, i) => <div key={p.id} className="reveal" style={{ "--d": `${(i % 3) * 0.08}s`, display: "contents" } as React.CSSProperties}><MachineCard p={p} /></div>)}</div>
        </div>
      </section>

      <section className="block dark">
        <div className="wrap">
          <div className="sec-head reveal"><div><span className="eyebrow">Simple from start to finish</span><h2>Four steps, all online</h2></div><Link href="/how-it-works" className="btn outline-light sm">Read the full process</Link></div>
          <div className="proc">
            <div className="reveal"><span className="n">01</span><h3>Pick your machine</h3><p>Browse the inventory, check photos, hours, specs and FOB price. Ask for more photos or a video any time.</p></div>
            <div className="reveal" style={{ "--d": ".1s" } as React.CSSProperties}><span className="n">02</span><h3>Place the order</h3><p>Send the request — no payment yet. We reply with a final quote including shipping to your port.</p></div>
            <div className="reveal" style={{ "--d": ".2s" } as React.CSSProperties}><span className="n">03</span><h3>Pay {s.deposit_percent}% to confirm</h3><p>We reserve the machine, inspect it and send you the report and video walk-around.</p></div>
            <div className="reveal" style={{ "--d": ".3s" } as React.CSSProperties}><span className="n">04</span><h3>We ship it to you</h3><p>Pay the balance, we handle export papers and loading. You get tracking and the shipping documents.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="sec-head reveal"><div><span className="eyebrow">Where we ship</span><h2>From Chinese ports to yours</h2></div></div>
          <div className="regions">
            {REGIONS.map(([name, text, ports], i) => (
              <div key={name} className="region reveal" style={{ "--d": `${(i % 3) * 0.08}s` } as React.CSSProperties}>
                <h3>{name}</h3><p>{text}</p>
                <div className="ports">{ports.map((p) => <span key={p}><Icon n="pin" size={13} />{p}</span>)}</div>
              </div>
            ))}
          </div>
          <p className="muted small reveal" style={{ marginTop: 18 }}>Don&apos;t see your port? We ship to any seaport — <Link href="/contact"><u>ask us</u></Link>.</p>
        </div>
      </section>

      <section className="block" style={{ background: "#ebe6d8" }}>
        <div className="wrap two">
          <div className="reveal">
            <span className="eyebrow">Why buyers come back</span>
            <h2>No surprises between China and your site</h2>
            <ul className="ticks">
              <li><b>Real prices shown.</b> Every listing has an FOB price and the terms next to it.</li>
              <li><b>Inspected before you pay the balance.</b> Photos, video walk-around and an inspection report.</li>
              <li><b>One team for the paperwork.</b> Invoice, packing list, bill of lading and certificate of origin.</li>
              <li><b>We speak your trade.</b> FOB, CIF, containers, flat racks or RoRo — we explain the options.</li>
            </ul>
          </div>
          <img className="photo reveal" src={IMG["komatsu-pc138"]} alt="Excavator working on a city road" loading="lazy" />
        </div>
      </section>

      <section className="block">
        <div className="wrap narrow">
          <div className="reveal"><span className="eyebrow">Questions buyers ask first</span><h2>Quick answers</h2></div>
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
          <Link href="/contact" className="btn">Tell us what you need <Icon n="arrow" size={18} /></Link>
        </div>
      </section>
    </>
  );
}
