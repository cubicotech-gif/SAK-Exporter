import Link from "next/link";
import type { Settings } from "@/lib/types";
import { parseFreight } from "@/lib/catalog";
import Logo from "./Logo";
import Nav from "./Nav";
import HeaderSearch from "./HeaderSearch";
import { Clock, CurrencySelect, FavCount, ShipTo } from "./client";
import { WhatsAppIcon } from "./Icons";

export function Header({ s, stats, cur, country, port }: { s: Settings; stats: { total: number; week: number }; cur: string; country?: string; port?: string }) {
  const dests = parseFreight(s.freight_table).map(({ country, port }) => ({ country, port }));
  return (
    <>
      <div className="topline">
        <div className="wrap">
          <div className="tl-stats">
            <span>In stock: <b>{stats.total.toLocaleString("en-US")}</b></span>
            <span>Added this week: <b>{stats.week}</b></span>
            <Clock />
          </div>
          <div className="tl-prefs">
            <ShipTo dests={dests} country={country} port={port} compact />
            <CurrencySelect cur={cur} />
          </div>
        </div>
      </div>
      <header className="header">
        <div className="wrap hrow">
          <Link href="/" aria-label={`${s.company} home`}><Logo name={s.company} /></Link>
          <HeaderSearch />
          <div className="hactions">
            <Link href="/favorites" className="hbtn" aria-label="Favourites">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" /></svg>
              <span className="lbl">Favourites</span><FavCount />
            </Link>
            {s.whatsapp && <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener" className="hbtn wa-h"><WhatsAppIcon size={20} /><span className="lbl">WhatsApp</span></a>}
          </div>
        </div>
        <div className="navrow"><div className="wrap"><Nav /></div></div>
      </header>
      {s.announcement && <div className="notice-bar"><div className="wrap"><span className="pulse" />{s.announcement}</div></div>}
    </>
  );
}

export function Footer({ s }: { s: Settings }) {
  const year = new Date().getFullYear();
  return (
    <>
      {s.whatsapp && (
        <a className="wa" href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <WhatsAppIcon /> <span>Chat with us</span>
        </a>
      )}
      <footer className="footer">
        <div className="wrap">
          <div className="cols">
            <div>
              <Logo name={s.company} light />
              <div className="brandline">{s.tagline}</div>
              <p className="small" style={{ margin: 0 }}>{s.address}<br />{s.hours}<br /><a href={`mailto:${s.email}`}>{s.email}</a> · <a href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a></p>
            </div>
            <div>
              <h4>Shop</h4>
              <Link href="/machinery">Heavy machinery</Link>
              <Link href="/cars">Cars, SUVs &amp; vans</Link>
              <Link href="/parts">Auto parts</Link>
              <Link href="/parts-finder">Parts finder (VIN / part no.)</Link>
              <Link href="/inventory?sort=new">New arrivals</Link>
            </div>
            <div>
              <h4>Buying</h4>
              <Link href="/how-it-works">How to buy</Link>
              <Link href="/shipping-schedule">Shipping schedule</Link>
              <Link href="/payment-and-refunds">Payment &amp; refunds</Link>
              <Link href="/favorites">Your favourites</Link>
              <Link href="/contact">Contact &amp; support</Link>
            </div>
            <div>
              <h4>Company</h4>
              <Link href="/about">About us</Link>
              <Link href="/terms">Terms &amp; conditions</Link>
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/cookies">Cookie policy</Link>
            </div>
          </div>
          <div className="legal">
            <span>© {year} {s.company}. All rights reserved.</span>
            <span>Prices in US$ FOB unless stated · other currencies are approximate · beware of fake payment requests</span>
          </div>
        </div>
      </footer>
    </>
  );
}
