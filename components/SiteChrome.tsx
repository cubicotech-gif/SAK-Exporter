import Link from "next/link";
import type { Settings } from "@/lib/types";
import Logo from "./Logo";
import Nav from "./Nav";
import { WhatsAppIcon } from "./Icons";

export function Header({ s }: { s: Settings }) {
  return (
    <>
      <div className="strip">
        <div className="wrap">
          <div className="msg"><span className="dot" /><span>{s.announcement}</span></div>
          <div className="contact"><a href={`mailto:${s.email}`}>{s.email}</a> &nbsp;/&nbsp; <a href={`tel:${s.phone.replace(/\s/g, "")}`}><b>{s.phone}</b></a></div>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Link href="/" aria-label={`${s.company} home`}><Logo name={s.company} /></Link>
          <Nav />
        </div>
      </header>
    </>
  );
}

export function Footer({ s }: { s: Settings }) {
  const year = new Date().getFullYear();
  return (
    <>
      {s.whatsapp && (
        <a className="wa" href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <WhatsAppIcon /> <span>WhatsApp</span>
        </a>
      )}
      <footer className="footer">
        <div className="wrap">
          <div className="cols">
            <div>
              <div className="brandline">{s.tagline}</div>
              <p className="small" style={{ margin: 0 }}>{s.address}<br />{s.hours}</p>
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
              <Link href="/how-it-works">How buying works</Link>
              <Link href="/contact">Contact</Link>
              <a href={`mailto:${s.email}`}>{s.email}</a>
            </div>
            <div>
              <h4>Legal</h4>
              <Link href="/terms">Terms &amp; Conditions</Link>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/payment-and-refunds">Payment &amp; Refunds</Link>
              <Link href="/cookies">Cookie Policy</Link>
            </div>
          </div>
          <div className="wordmark" aria-hidden="true">{s.company}</div>
          <div className="legal">
            <span>© {year} {s.company}. All rights reserved.</span>
            <span>Photos are illustrative · specs confirmed in the inspection report</span>
          </div>
        </div>
      </footer>
    </>
  );
}
