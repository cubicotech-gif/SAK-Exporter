"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNav({ newCount }: { newCount: number }) {
  const path = usePathname();
  const L: [string, string, number?][] = [
    ["/admin", "Dashboard"],
    ["/admin/leads", "Orders & leads", newCount],
    ["/admin/products", "Inventory"],
    ["/admin/customers", "Customers"],
    ["/admin/content", "Site content"],
  ];
  return (
    <>
      {L.map(([h, l, n]) => {
        const on = h === "/admin" ? path === "/admin" : path.startsWith(h);
        return <Link key={h} href={h} className={on ? "on" : ""}><span>{l}</span>{n ? <span className="count">{n}</span> : null}</Link>;
      })}
    </>
  );
}
