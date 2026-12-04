"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const L = [["/terms", "Terms & Conditions"], ["/privacy", "Privacy Policy"], ["/payment-and-refunds", "Payment & Refunds"], ["/cookies", "Cookie Policy"]];

export default function LegalNav() {
  const path = usePathname();
  return <nav className="legal-nav" aria-label="Legal pages">{L.map(([h, l]) => <Link key={h} href={h} className={path === h ? "on" : ""}>{l}</Link>)}</nav>;
}
