import type { Metadata } from "next";
import { logout } from "@/app/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { listLeads, usingSupabase } from "@/lib/db";
import AdminNav from "@/components/AdminNav";
import { Mark } from "@/components/Logo";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const newCount = (await listLeads()).filter((l) => l.status === "new").length;
  return (
    <div className="adm">
      <aside className="adm-side">
        <div className="brand"><Mark size={32} /><div>SAK Admin<small>{usingSupabase ? "● Supabase configured" : "○ Demo mode · data resets"}</small></div></div>
        <AdminNav newCount={newCount} />
        <div className="foot">
          <a href="/" target="_blank" rel="noopener">View website ↗</a>
          <form action={logout}><button className="lnk">Sign out</button></form>
        </div>
      </aside>
      <div className="adm-main">{children}</div>
    </div>
  );
}
