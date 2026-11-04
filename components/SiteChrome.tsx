import Link from "next/link";
import type { Settings } from "@/lib/types";
import Nav from "./Nav";

export function Header({ s }: { s: Settings }) {
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>{s.announcement}</span>
          <span><a href={`mailto:${s.email}`}>{s.email}</a> · <a href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a></span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Link href="/" className="logo"><span className="logo-mark">S</span>{s.company}</Link>
          <Nav />
        </div>
      </header>
    </>
  );
}

export function Footer({ s }: { s: Settings }) {
  return (
    <>
      <a className="wa" href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener">WhatsApp us</a>
      <footer className="footer">
        <div className="wrap">
          <div className="cols">
            <div>
              <h4>{s.company}</h4>
              <p>{s.tagline}</p>
              <p className="small">{s.address}<br />{s.hours}</p>
            </div>
            <div>
              <h4>Machines</h4>
              <Link href="/inventory?category=Excavators">Excavators</Link>
              <Link href="/inventory?category=Wheel+Loaders">Wheel loaders</Link>
              <Link href="/inventory?category=Bulldozers">Bulldozers</Link>
              <Link href="/inventory?category=Dump+Trucks">Dump trucks</Link>
              <Link href="/inventory?category=Cranes">Cranes</Link>
            </div>
            <div>
              <h4>Company</h4>
              <Link href="/about">About us</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/inventory">All inventory</Link>
            </div>
            <div>
              <h4>Legal</h4>
              <Link href="/terms">Terms &amp; Conditions</Link>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/payment-and-refunds">Payment &amp; Refund Policy</Link>
              <Link href="/cookies">Cookie Policy</Link>
            </div>
          </div>
          <div className="big" aria-hidden="true">{s.company}</div>
          <div className="legal">
            <span>© {new Date().getFullYear()} {s.company}. All rights reserved.</span>
            <span>Photos shown are for illustration. Specifications are confirmed in the inspection report.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
