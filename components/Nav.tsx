"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  ["/inventory", "Inventory"],
  ["/how-it-works", "How it works"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav">
        {open ? "CLOSE" : "MENU"}
      </button>
      <nav id="site-nav" className={`nav ${open ? "open" : ""}`}>
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} className={path.startsWith(href) ? "on" : ""}>{label}</Link>
        ))}
        <Link href="/contact" className="btn sm">Request a quote</Link>
      </nav>
    </>
  );
}
