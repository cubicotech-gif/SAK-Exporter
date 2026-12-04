import Link from "next/link";
import { getSettings, listProducts } from "@/lib/db";
import { IMG } from "@/lib/images";
import { compact, lotNo, money, portCode } from "@/lib/format";
import { CATEGORIES } from "@/lib/types";
import LotCard from "@/components/LotCard";
import Faq from "@/components/Faq";
import Icon from "@/components/Icons";
import RouteMap from "@/components/RouteMap";

const BAY_IMG: Record<string, string> = {
  Excavators: IMG["komatsu-pc200"],
  "Wheel Loaders": IMG["loader-cat"],
  Bulldozers: IMG["dozer-komatsu"],
  "Dump Trucks": IMG.howo,
  Cranes: IMG["crane-ltm"],
  "Backhoe Loaders": IMG.backhoe,
  "Skid Steer Loaders": IMG.bobcat,
};

const PORTS: [string, [string, string][]][] = [
  ["West & Central Africa", [["Lagos (Apapa)", "5–7 wks"], ["Tema", "5–7 wks"], ["Douala", "6–8 wks"], ["Abidjan", "6–7 wks"]]],
  ["East & Southern Africa", [["Mombasa", "3–5 wks"], ["Dar es Salaam", "3–5 wks"], ["Durban", "4–5 wks"], ["Maputo", "4–6 wks"]]],
  ["Middle East & South Asia", [["Jebel Ali", "2–3 wks"], ["Dammam", "3–4 wks"], ["Karachi", "2–3 wks"], ["Chittagong", "2–3 wks"]]],
  ["Asia Pacific & Americas", [["Jakarta", "1–2 wks"], ["Manila", "1 wk"], ["Santos", "6–7 wks"], ["Callao", "5–6 wks"]]],
];

export default async function Home() {
  const [s, products] = await Promise.all([getSettings(), listProducts()]);
  const live = products.filter((p) => p.status !== "sold");
  const featured = (live.filter((p) => p.featured).length >= 3 ? live.filter((p) => p.featured) : live).slice(0, 6);
  const board = live.slice(0, 7);
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, products.filter((p) => p.category === c && p.status !== "sold").length]));
  const brands = new Set(products.map((p) => p.brand).filter(Boolean)).size;
  const prices = live.map((p) => p.price_usd).filter((x): x is number => x != null);
  const from = prices.length ? Math.min(...prices) : null;
  const d = s.deposit_percent;
  const [h1a, ...h1b] = s.hero_title.split("—");

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero dark graticule">
        <div className="wrap">
          <div>
            <span className="label o">● Export desk · Shanghai, China</span>
            <h1>{h1b.length ? <>{h1a.trim()} <em>{h1b.join("—").trim()}</em></> : s.hero_title}</h1>
            <p className="lead">{s.hero_sub}</p>
            <form className="finder" action="/inventory" method="get" role="search">
              <label className="sr" htmlFor="hq">Search machines</label>
              <input id="hq" name="q" placeholder="Search model, brand or port — e.g. PC200" />
              <label className="sr" htmlFor="hc">Machine type</label>
              <select id="hc" name="category" defaultValue="">
                <option value="">All types</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <button className="btn"><Icon n="search" size={18} /> Search</button>
            </form>
            <div className="quick">
              <span>Popular:</span>
              <Link href="/inventory?category=Excavators">20t excavators</Link>
              <Link href="/inventory?category=Wheel+Loaders">Wheel loaders</Link>
              <Link href="/inventory?category=Dump+Trucks">Dump trucks</Link>
            </div>
          </div>
          <RouteMap />
        </div>
        <div className="hero-stats">
          <div className="wrap">
            <div><b>{live.length}</b><span>Machines ready to ship</span></div>
            <div><b>{brands}+</b><span>Brands in the yard</span></div>
            <div><b>{from ? `$${compact(from)}` : "—"}</b><span>Lowest FOB price today</span></div>
            <div><b>{d}%</b><span>Deposit to reserve</span></div>
          </div>
        </div>
      </section>

      {/* ---------- departures board ---------- */}
      <section className="block" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div><span className="label o">Live inventory</span><h2>On the board right now</h2></div>
            <p>Every listing is a real machine in a Chinese yard, with its year, hours, loading port and FOB price in US dollars.</p>
          </div>
          <div className="board on-dark">
            <div className="board-top"><span>Departures · <b>CN</b> → World</span><span className="hide-s">Prices FOB · USD</span></div>
            <div className="tbl-wrap">
              <table>
                <thead><tr><th>Lot</th><th>Machine</th><th className="hide-s">Year</th><th className="hide-s">Hours</th><th className="hide-s">Port</th><th className="hide-s">Status</th><th className="p">FOB price</th></tr></thead>
                <tbody>
                  {board.map((p) => (
                    <tr key={p.id}>
                      <td><span className="flap">{lotNo(p.slug)}</span></td>
                      <td className="m"><Link href={`/inventory/${p.slug}`}>{p.title}</Link></td>
                      <td className="hide-s">{p.year ?? "—"}</td>
                      <td className="hide-s">{p.hours != null ? p.hours.toLocaleString("en-US") : "—"}</td>
                      <td className="hide-s">{portCode(p.location)}</td>
                      <td className="hide-s"><span className={`stamp ${p.status}`}>{p.status}</span></td>
                      <td className="p">{p.price_usd != null ? `$${p.price_usd.toLocaleString("en-US")}` : "ON REQUEST"}</td>
                    </tr>
                  ))}
                  {board.length === 0 && <tr><td colSpan={7} className="m">New machines are being listed — <Link href="/contact">tell us what you need</Link>.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="board-foot"><span>{live.length} lots open for order</span><Link href="/inventory" className="btn sm">Full inventory <Icon n="arrow" size={16} /></Link></div>
          </div>
        </div>
      </section>

      {/* ---------- categories ---------- */}
      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <div><span className="label o">Browse by type</span><h2>Pick your bay</h2></div>
            <Link href="/inventory" className="arrow-link">See everything <Icon n="arrow" size={16} /></Link>
          </div>
          <div className="bays">
            {CATEGORIES.map((c, i) => (
              <Link key={c} href={`/inventory?category=${encodeURIComponent(c)}`} className="bay">
                <div className="code"><span className="label">Bay {String(i + 1).padStart(2, "0")}</span><span className="label">{counts[c]} in stock</span></div>
                <img src={BAY_IMG[c]} alt="" loading="lazy" decoding="async" />
                <h3>{c}</h3>
                <div className="go"><span>View machines</span><Icon n="arrow" size={18} /></div>
              </Link>
            ))}
            <Link href="/contact" className="bay cta">
              <div className="code"><span className="label">Bay 08</span><span className="label">Sourcing</span></div>
              <h3 style={{ fontSize: "1.6rem", marginTop: "auto" }}>Not listed? We&apos;ll find it.</h3>
              <p style={{ color: "rgba(255,255,255,.85)", fontSize: ".92rem" }}>Tell us the model, budget and port. We search our supplier yards within 48 hours.</p>
              <div className="go"><span>Send a request</span><Icon n="arrow" size={18} /></div>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- featured lots ---------- */}
      {featured.length > 0 && (
        <section className="block alt">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="label o">Featured lots</span><h2>Ready for the next vessel</h2></div>
              <p>Hand-picked machines in strong condition, priced to move. Ask for a live video call before you commit.</p>
            </div>
            <div className="lots">{featured.map((p) => <LotCard key={p.id} p={p} />)}</div>
          </div>
        </section>
      )}

      {/* ---------- voyage ---------- */}
      <section className="block dark">
        <div className="wrap">
          <div className="sec-head">
            <div><span className="label o">The voyage</span><h2>From our yard to your port in six stops</h2></div>
            <Link href="/how-it-works" className="btn ghost light">How buying works</Link>
          </div>
          <div className="voyage">
            {[
              ["Day 0", "Order request", "Pick a machine and send a free order request. No payment yet."],
              ["Day 1", "Final quote", "We confirm availability and quote FOB or CIF to your port."],
              ["Day 2–3", `${d}% deposit`, "Your deposit reserves the machine and takes it off the market."],
              ["Day 3–7", "Inspection", "Report, photos and a video walk-around. Send your own inspector if you like."],
              ["Day 7–10", `${100 - d}% balance`, "Happy with what you saw? Pay the balance and we book the vessel."],
              ["2–7 wks", "Arrival", "Tracking, bill of lading and customs documents until it lands."],
            ].map(([day, t, p], i) => (
              <div key={t} className="stop">
                <div className="pin">{String(i + 1).padStart(2, "0")}</div>
                <span className="label o">{day}</span>
                <h3>{t}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- pledges ---------- */}
      <section className="block">
        <div className="wrap two" style={{ alignItems: "start" }}>
          <div>
            <span className="label o">Why buyers come back</span>
            <h2 style={{ marginTop: 10 }}>No surprises between the listing and your port.</h2>
            <p className="muted">Buying heavy equipment from the other side of the world should not feel like a gamble. These are the rules we work by on every order.</p>
            <Link href="/about" className="arrow-link">About {s.company} <Icon n="arrow" size={16} /></Link>
          </div>
          <img className="photo" src={IMG.ship} alt="Container ship at a port terminal" loading="lazy" decoding="async" />
        </div>
        <div className="wrap" style={{ marginTop: 56 }}>
          <div className="pledges">
            <div className="pledge"><div className="n">01</div><h3>See it before the balance</h3><p>Inspection report, photos and a video walk-around of the actual unit before you pay the remaining {100 - d}%.</p></div>
            <div className="pledge"><div className="n">02</div><h3>Prices on the page</h3><p>FOB prices in US dollars on every listing. Shipping is quoted separately and in writing — no hidden extras.</p></div>
            <div className="pledge"><div className="n">03</div><h3>Paperwork handled</h3><p>Commercial invoice, packing list, bill of lading, export declaration and certificate of origin when needed.</p></div>
          </div>
        </div>
      </section>

      {/* ---------- ports ---------- */}
      <section className="block dark graticule">
        <div className="wrap">
          <div className="sec-head">
            <div><span className="label o">Where we ship</span><h2>Typical sea transit from China</h2></div>
            <p>Container, flat rack, RoRo or break-bulk depending on the machine. Exact schedules are confirmed when the vessel is booked.</p>
          </div>
          <div className="ports">
            {PORTS.map(([region, list]) => (
              <div key={region}><h4>{region}</h4><ul>{list.map(([p, t]) => <li key={p}>{p}<span>{t}</span></li>)}</ul></div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 16 }}>Your port isn&apos;t listed? We ship worldwide — <Link href="/contact" style={{ textDecoration: "underline" }}>ask for a CIF quote</Link>.</p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="block">
        <div className="wrap faq-grid">
          <div>
            <span className="label o">Questions</span>
            <h2 style={{ marginTop: 10 }}>Before you order</h2>
            <p className="muted">Still unsure? Our team answers on WhatsApp, usually within the hour during China business hours.</p>
            {s.whatsapp && <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener" className="btn ink">Ask on WhatsApp</a>}
          </div>
          <Faq items={[
            ["Do I have to pay to place an order?", "No. An order request is free. Our team contacts you with a final quote and payment details — nothing is charged on this website."],
            ["How much is the deposit?", `${d}% of the agreed price. It reserves the machine and starts inspection and export paperwork. The remaining ${100 - d}% is due after you've seen the inspection report and video.`],
            ["Can I see the machine before paying the balance?", "Yes. You get a written inspection report, photos and a video walk-around. You're also welcome to send your own inspector or agent to the yard."],
            ["What does FOB mean?", "Free On Board: the price includes the machine, inland transport and export clearance until it's loaded on the ship in China. Ask for CIF if you want sea freight and insurance to your port included."],
            ["Who pays import duty?", "The buyer pays import duty, taxes and port charges in the destination country. Check your country's rules on used machinery age before ordering — we'll tell you what we normally provide."],
          ]} />
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta-band">
        <div className="wrap">
          <div>
            <h2>Can&apos;t find the machine you need?</h2>
            <p>Send us the model, budget and destination port. We&apos;ll check our supplier yards and come back within 48 hours.</p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/contact" className="btn">Request a machine <Icon n="arrow" size={16} /></Link>
            <Link href="/inventory" className="btn ghost">Browse inventory</Link>
          </div>
        </div>
      </section>
    </>
  );
}
