import Link from "next/link";
import { getSettings, listProducts } from "@/lib/db";
import { prefs } from "@/lib/prefs";
import { IMG, thumb } from "@/lib/images";
import { countBy, facets, findDest, flag, isNew, originCountry, parseFreight, quote, scopeOf } from "@/lib/catalog";
import { parseSchedule, shortDate } from "@/lib/schedule";
import { ProductCard } from "@/components/ProductCard";
import SearchPanel from "@/components/SearchPanel";
import Faq from "@/components/Faq";
import Icon from "@/components/Icons";

export default async function Home() {
  const [s, products, pf] = await Promise.all([getSettings(), listProducts(), prefs()]);
  const live = products.filter((p) => p.status !== "sold");
  const dest = findDest(s, pf.country, pf.port);
  const dl = dest?.port.split(" (")[0];
  const card = (p: (typeof products)[number]) => <ProductCard key={p.id} p={p} cur={pf.cur} q={quote(p, s, dest)} dest={dl} />;
  const by = (sc: string) => live.filter((p) => scopeOf(p) === sc);
  const cars = by("cars"), parts = by("parts"), mach = by("machinery");
  const arrivals = [...live].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 8);
  const makes = countBy(live.filter((p) => scopeOf(p) !== "parts"), (p) => p.brand);
  const origins = countBy(live, (p) => originCountry(p));
  const ports = parseFreight(s.freight_table);
  const sailings = parseSchedule(s.shipping_schedule).slice(0, 4);
  const d = s.deposit_percent;

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero">
        <div className="noise" />
        <div className="wrap">
          <div>
            <span className="eyebrow dark"><span className="dot" />Machinery · Cars · Parts — from {origins.length} countries</span>
            <h1>Find it anywhere. <span className="grad">We ship it to your port.</span></h1>
            <p className="lead">{s.hero_sub}</p>
            <SearchPanel facets={facets(products)} initial="cars" />
            <div className="trust">
              <span><Icon n="check" size={16} />Total price to your port</span>
              <span><Icon n="check" size={16} />Inspection video before the balance</span>
              <span><Icon n="check" size={16} />Search parts by VIN or part number</span>
            </div>
          </div>
          <div className="showcase">
            <Link href="/cars" className="show-card a">
              <img src={IMG.lc300} alt="" />
              <span className="tag auto">Cars & SUVs · {cars.length}</span>
              <div className="cap"><div><b>Cars, SUVs &amp; vans</b><small>Japan · UAE · Germany · Thailand</small></div><span className="go"><Icon n="arrow" size={18} /></span></div>
            </Link>
            <Link href="/parts" className="show-card a">
              <img src={thumb(IMG.workbench)} alt="" loading="lazy" />
              <span className="tag auto">Auto parts · {parts.length}</span>
              <div className="cap"><div><b>Auto parts</b><small>Search by VIN or OEM number</small></div><span className="go"><Icon n="arrow" size={18} /></span></div>
            </Link>
            <Link href="/machinery" className="show-card m">
              <img src={thumb(IMG["komatsu-pc200"])} alt="" loading="lazy" />
              <span className="tag machinery">Machinery · {mach.length}</span>
              <div className="cap"><div><b>Heavy machinery</b><small>Excavators, loaders, dozers, trucks</small></div><span className="go"><Icon n="arrow" size={18} /></span></div>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- stats ---------- */}
      <div className="wrap stats-strip">
        <div className="inner">
          <div><b>{live.length}</b><span>Items in stock now</span></div>
          <div><b>{live.filter((p) => isNew(p)).length}</b><span>Added this week</span></div>
          <div><b>{origins.length}</b><span>Countries we source from</span></div>
          <div><b>{ports.length}</b><span>Destination ports priced</span></div>
        </div>
      </div>

      {/* ---------- promo tiles ---------- */}
      <section className="block tight">
        <div className="wrap promo-tiles">
          <Link href="/how-it-works" className="ptile t1"><Icon n="doc" size={26} /><b>How to buy</b><span>6 simple steps, from order to your port</span></Link>
          <Link href="/parts-finder" className="ptile t2"><Icon n="search" size={26} /><b>Parts finder</b><span>Enter your VIN or part number</span></Link>
          <Link href="/shipping-schedule" className="ptile t3"><Icon n="ship" size={26} /><b>Shipping schedule</b><span>Next sailings to Africa, Asia &amp; more</span></Link>
          <Link href="/inventory?sort=new" className="ptile t4"><Icon n="tag" size={26} /><b>New arrivals</b><span>Fresh stock added every week</span></Link>
          <Link href="/inventory?pt=20000&sort=price_asc" className="ptile t5"><Icon n="lock" size={26} /><b>Under $20,000</b><span>Best-value machines &amp; vehicles</span></Link>
        </div>
      </section>

      {/* ---------- 3-column body ---------- */}
      <section className="block tight" style={{ paddingTop: 0 }}>
        <div className="wrap home-3">
          <aside className="side-col">
            <div className="side-box">
              <h4>Shop by make</h4>
              <ul className="make-list">{makes.slice(0, 14).map(([m, n]) => <li key={m}><Link href={`/inventory?make=${encodeURIComponent(m)}`}><span>{m}</span><small>{n}</small></Link></li>)}</ul>
            </div>
            <div className="side-box">
              <h4>Shop by type</h4>
              <ul className="make-list">{countBy(live, (p) => p.category).map(([c, n]) => <li key={c}><Link href={`/inventory?cat=${encodeURIComponent(c)}`}><span>{c}</span><small>{n}</small></Link></li>)}</ul>
            </div>
          </aside>

          <div className="home-main">
            <div className="sec-head"><div><span className="eyebrow"><span className="dot" />Just in</span><h2>New arrivals</h2></div><Link href="/inventory?sort=new" className="arrow-link">See all new stock <Icon n="arrow" size={16} /></Link></div>
            <div className="cards c3">{arrivals.slice(0, 6).map(card)}</div>

            {cars.length > 0 && (
              <div className="auto-theme" style={{ marginTop: 56 }}>
                <div className="sec-head"><div><span className="eyebrow"><span className="dot" />Cars &amp; SUVs</span><h2>Vehicles ready to ship</h2></div><Link href="/cars" className="arrow-link">All vehicles <Icon n="arrow" size={16} /></Link></div>
                <div className="cards c3">{cars.slice(0, 3).map(card)}</div>
              </div>
            )}
            {parts.length > 0 && (
              <div className="auto-theme" style={{ marginTop: 56 }}>
                <div className="sec-head"><div><span className="eyebrow"><span className="dot" />Auto parts</span><h2>Popular parts</h2></div><Link href="/parts" className="arrow-link">All parts <Icon n="arrow" size={16} /></Link></div>
                <div className="cards c3">{parts.slice(0, 3).map(card)}</div>
              </div>
            )}
            {mach.length > 0 && (
              <div style={{ marginTop: 56 }}>
                <div className="sec-head"><div><span className="eyebrow"><span className="dot" />Heavy machinery</span><h2>Machines in the yard</h2></div><Link href="/machinery" className="arrow-link">All machinery <Icon n="arrow" size={16} /></Link></div>
                <div className="cards c3">{(mach.filter((p) => p.featured).length >= 3 ? mach.filter((p) => p.featured) : mach).slice(0, 3).map(card)}</div>
              </div>
            )}
          </div>

          <aside className="side-col right">
            <div className="side-box sched">
              <h4><Icon n="ship" size={18} /> Next sailings</h4>
              {sailings.length ? (
                <ul>{sailings.map((v) => <li key={v.vessel + v.etd}><b>{v.from.split(",")[0]} → {v.to.split(",")[0]}</b><span>ETD {shortDate(v.etd)} · ETA {shortDate(v.eta)}</span></li>)}</ul>
              ) : <p className="small muted">New sailings are being scheduled.</p>}
              <Link href="/shipping-schedule" className="arrow-link small">Full schedule <Icon n="arrow" size={14} /></Link>
            </div>
            <div className="side-box why">
              <h4>Why buy with us</h4>
              <ul>
                <li><Icon n="tag" size={18} /><div><b>Real prices</b><span>FOB on every listing, total to your port in one click.</span></div></li>
                <li><Icon n="video" size={18} /><div><b>See it first</b><span>Report &amp; video before you pay the balance.</span></div></li>
                <li><Icon n="lock" size={18} /><div><b>Only {d}% to reserve</b><span>Nothing is charged online.</span></div></li>
                <li><Icon n="doc" size={18} /><div><b>Paperwork done</b><span>Invoice, B/L and export certificate.</span></div></li>
              </ul>
            </div>
            <div className="side-box help">
              <h4>Need help choosing?</h4>
              <p className="small muted">Our team replies on WhatsApp during {s.hours.split(",")[0]}.</p>
              {s.whatsapp && <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener" className="btn full sm">Chat on WhatsApp</a>}
              <Link href="/contact" className="btn ghost full sm" style={{ marginTop: 8 }}>Send a request</Link>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------- ships from ---------- */}
      <section className="block tight white">
        <div className="wrap">
          <div className="sec-head"><div><span className="eyebrow"><span className="dot" />Global sourcing</span><h2>View stock shipping from</h2></div><p>We buy where the best stock is — and consolidate shipping so you deal with one company.</p></div>
          <div className="origins">{origins.map(([c, n]) => <Link key={c} href={`/inventory?from=${encodeURIComponent(c)}`}><em>{flag(c)}</em>{c}<small>{n}</small></Link>)}</div>
        </div>
      </section>

      {/* ---------- parts finder promo ---------- */}
      <section className="block tight">
        <div className="wrap">
          <div className="promo">
            <div>
              <span className="eyebrow dark"><span className="dot" />Parts finder</span>
              <h2 style={{ marginTop: 16 }}>Your VIN tells us <span className="grad blue">exactly which part fits.</span></h2>
              <p>Enter the 17-character VIN from your registration card or windscreen, or the number stamped on your old part. We match it to stock — and if we don&apos;t have it, our buyers in Japan, the UAE, Korea, Germany and China will source it.</p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link href="/parts-finder" className="btn" style={{ background: "var(--blue)", boxShadow: "0 8px 24px rgba(58,107,255,.4)" }}>Open parts finder <Icon n="arrow" size={16} /></Link>
                <Link href="/parts" className="btn glass">Browse parts</Link>
              </div>
            </div>
            <div className="vin-demo">
              <small style={{ color: "#c2cbdb" }}>Example VIN</small>
              <div className="vin-chars">{"JTMAB3FJ5N4000000".split("").map((c, i) => <span key={i} className={i < 3 ? "w" : i === 9 ? "y" : ""}>{c}</span>)}</div>
              <div className="vin-legend">
                <div><i style={{ background: "rgba(255,106,26,.85)" }} />Characters 1–3: manufacturer &amp; country</div>
                <div><i style={{ background: "rgba(58,107,255,.9)" }} />Character 10: model year</div>
                <div><i style={{ background: "rgba(255,255,255,.2)" }} />The rest: model, engine, plant &amp; serial</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- how to buy ---------- */}
      <section className="block white">
        <div className="wrap">
          <div className="sec-head"><div><span className="eyebrow"><span className="dot" />How to buy</span><h2>From our listing to your port</h2></div><Link href="/how-it-works" className="btn ghost">Full buying guide</Link></div>
          <div className="steps">
            <div className="step"><div className="n">1</div><h3>Choose &amp; order</h3><p>Pick an item, set your destination to see the total price, and send the order form. No payment yet.</p></div>
            <div className="step"><div className="n">2</div><h3>Proforma invoice</h3><p>We email your invoice within one working day with the final C&amp;F or CIF price.</p></div>
            <div className="step"><div className="n">3</div><h3>Pay &amp; inspect</h3><p>Pay the {d}% deposit (parts: in full). You get the inspection report and video before the balance.</p></div>
            <div className="step"><div className="n">4</div><h3>Ship &amp; receive</h3><p>We book the vessel, send tracking, and courier the B/L and export documents for clearing.</p></div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="block">
        <div className="wrap faq-grid">
          <div>
            <span className="eyebrow"><span className="dot" />Questions</span>
            <h2 style={{ marginTop: 14 }}>Before you order</h2>
            <p className="muted">Still unsure? Our team answers on WhatsApp, usually within the hour during business hours.</p>
            <Link href="/contact" className="btn ink">Contact us</Link>
          </div>
          <Faq items={[
            ["Do I pay anything on this website?", "No. You send an order request, we email a proforma invoice, and you pay by bank transfer to the account printed on that invoice. Nothing is charged online."],
            ["What does the total price include?", "The item's FOB price plus estimated sea or courier freight to your port, and — if you tick them — marine insurance (CIF) and pre-shipment inspection. Import duty, port charges and clearing are not included."],
            ["Can you find a part I can't see listed?", "Yes. Use the Parts Finder with your VIN or part number. Our buyers source from Japan, the UAE, Korea, Germany, Thailand and China, usually within 48 hours."],
            ["Can I see the vehicle or machine before paying the balance?", `Yes. After the ${d}% deposit we send a written inspection report, photos and a video walk-around. You can also send your own inspector.`],
            ["Which countries do you ship to?", `We have freight prices ready for ${ports.length} ports across Africa, the Middle East, Asia and the Americas, and can quote any other port on request.`],
          ]} />
        </div>
      </section>

      <section className="block tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta">
            <div><h2>Can&apos;t find what you need?</h2><p>Tell us the machine, vehicle or part, your budget and your port. We&apos;ll come back within 48 hours.</p></div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Link href="/parts-finder" className="btn white">Find a part</Link><Link href="/contact" className="btn ink">Request a vehicle or machine</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
