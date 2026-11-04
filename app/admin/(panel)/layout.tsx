import type { Metadata } from "next";
import Link from "next/link";
import { logout } from "@/app/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { listLeads, usingSupabase } from "@/lib/db";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const newCount = (await listLeads()).filter((l) => l.status === "new").length;
  return (
    <div className="adm">
      <aside className="adm-side">
        <div className="brand">SAK Admin<small>{usingSupabase ? "Connected to Supabase" : "Demo mode · data resets"}</small></div>
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/products">Inventory</Link>
        <Link href="/admin/leads">Orders &amp; leads{newCount > 0 ? ` (${newCount})` : ""}</Link>
        <Link href="/admin/customers">Customers</Link>
        <Link href="/admin/content">Site content</Link>
        <Link href="/" target="_blank">View website ↗</Link>
        <form action={logout} style={{ marginTop: "auto" }}><button className="lnk">Sign out</button></form>
      </aside>
      <div className="adm-main">{children}</div>
    </div>
  );
}
