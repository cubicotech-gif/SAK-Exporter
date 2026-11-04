"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  ["/inventory", "Inventory"],
  ["/how-it-works", "How it works"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? "Close" : "Menu"}
      </button>
      <nav className={`nav ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} className={path.startsWith(href) ? "on" : ""}>{label}</Link>
        ))}
        <Link href="/inventory" className="btn sm">Browse machines</Link>
      </nav>
    </>
  );
}
