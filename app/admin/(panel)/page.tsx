import Link from "next/link";
import { importDemoAction } from "@/app/actions/admin";
import { listLeads, listProducts, usingSupabase } from "@/lib/db";
import { dateShort, money } from "@/lib/format";
import { LEAD_STATUSES } from "@/lib/types";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ imported?: string }> }) {
  const sp = await searchParams;
  const [products, leads] = await Promise.all([listProducts(), listLeads()]);
  const open = leads.filter((l) => !["delivered", "cancelled"].includes(l.status));
  const pipelineValue = open.reduce((sum, l) => {
    const p = products.find((x) => x.id === l.product_id || x.title === l.product_title);
    return sum + (p?.price_usd ?? 0) * l.quantity;
  }, 0);
  return (
    <>
      <h1>Dashboard</h1>
      {sp.imported && <div className="notice">Demo inventory imported.</div>}
      {!usingSupabase && <div className="notice warn">Running in <b>demo mode</b>: changes are kept in memory and reset when the server restarts. Add <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> to make data permanent.</div>}
      {usingSupabase && products.length === 0 && (
        <div className="notice warn"><form action={importDemoAction}>Your database is empty. <button className="btn sm">Import demo inventory &amp; leads</button></form></div>
      )}
      <div className="stats">
        <div className="stat"><b>{products.filter((p) => p.status === "available").length}</b><span>Machines available</span></div>
        <div className="stat"><b>{leads.filter((l) => l.status === "new").length}</b><span>New leads to answer</span></div>
        <div className="stat"><b>{open.length}</b><span>Open orders &amp; enquiries</span></div>
        <div className="stat"><b>{money(pipelineValue)}</b><span>Open pipeline value</span></div>
      </div>
      <div className="panel">
        <div className="toolbar"><h3 style={{ margin: 0 }}>Pipeline</h3></div>
        <div className="tabs">{LEAD_STATUSES.map((st) => (<Link key={st.key} href={`/admin/leads?status=${st.key}`}>{st.label} · {leads.filter((l) => l.status === st.key).length}</Link>))}</div>
      </div>
      <div className="panel">
        <div className="toolbar"><h3 style={{ margin: 0 }}>Latest leads</h3><Link href="/admin/leads" className="btn sm ghost">All leads</Link></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Ref</th><th>Customer</th><th>Machine</th><th>Country</th><th>Status</th><th>Date</th></tr></thead><tbody>
          {leads.slice(0, 6).map((l) => (
            <tr key={l.id}><td><Link href={`/admin/leads/${l.id}`}><u>{l.ref}</u></Link></td><td>{l.name}</td><td>{l.product_title || "General enquiry"}</td><td>{l.country}</td><td><span className={`pill ${l.status}`}>{LEAD_STATUSES.find((x) => x.key === l.status)?.label}</span></td><td>{dateShort(l.created_at)}</td></tr>
          ))}
        </tbody></table></div>
      </div>
    </>
  );
}
