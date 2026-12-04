"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS: [string, string, string?][] = [
  ["/machinery", "Heavy Machinery", "m"],
  ["/cars", "Cars & SUVs", "a"],
  ["/parts", "Auto Parts", "a"],
  ["/parts-finder", "Parts Finder"],
  ["/shipping-schedule", "Shipping Schedule"],
  ["/how-it-works", "How to Buy"],
  ["/contact", "Contact"],
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav">{open ? "Close" : "Menu"}</button>
      <nav id="site-nav" className={`nav ${open ? "open" : ""}`}>
        {LINKS.map(([href, label, d]) => (
          <Link key={href} href={href} className={`${path.startsWith(href) ? "on" : ""} ${d ? `d-${d}` : ""}`}>{d && <i />}{label}</Link>
        ))}
      </nav>
    </>
  );
}
