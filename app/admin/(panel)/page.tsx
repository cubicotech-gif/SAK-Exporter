import Link from "next/link";
import { importDemoAction } from "@/app/actions/admin";
import { dbProblem, listLeads, listProducts, usingSupabase } from "@/lib/db";
import { dateShort, money } from "@/lib/format";
import { LEAD_STATUSES, divisionOf } from "@/lib/types";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ imported?: string }> }) {
  const sp = await searchParams;
  const [products, leads, problem] = await Promise.all([listProducts(), listLeads(), dbProblem()]);
  const open = leads.filter((l) => !["delivered", "cancelled"].includes(l.status));
  const pipelineValue = open.reduce((sum, l) => {
    const p = products.find((x) => x.id === l.product_id || x.title === l.product_title);
    return sum + (p?.price_usd ?? 0) * l.quantity;
  }, 0);
  const notify = Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_EMAIL);
  return (
    <>
      <h1>Dashboard</h1>
      {sp.imported && <div className="notice">Demo inventory imported.</div>}
      {problem && (
        <div className="notice bad">
          <b>Database problem:</b> {problem}<br />
          The public website is showing demo items until this is fixed. Usually this means <code>supabase/schema.sql</code> hasn&apos;t been run in the Supabase SQL editor yet, or <code>SUPABASE_URL</code> / <code>SUPABASE_SERVICE_ROLE_KEY</code> are wrong. New orders cannot be saved until it&apos;s fixed.
        </div>
      )}
      {!usingSupabase && <div className="notice warn">Running in <b>demo mode</b>: changes are kept in memory and reset when the server restarts. Add <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> to make data permanent.</div>}
      {usingSupabase && !problem && products.length === 0 && (
        <div className="notice warn"><form action={importDemoAction}>Your database is empty. <button className="btn sm">Import demo inventory &amp; leads</button></form></div>
      )}
      {!notify && <div className="notice warn">E-mail alerts for new orders are off. Set <code>RESEND_API_KEY</code> and <code>NOTIFY_EMAIL</code> to get an e-mail for every new lead.</div>}
      <div className="stats">
        <div className="stat hot"><b>{leads.filter((l) => l.status === "new").length}</b><span>New leads to answer</span></div>
        <div className="stat"><b>{products.filter((p) => p.status === "available").length}</b><span>Items available · {products.filter((p) => p.status === "available" && divisionOf(p.category) === "machinery").length} machines · {products.filter((p) => p.status === "available" && divisionOf(p.category) === "auto").length} cars &amp; parts</span></div>
        <div className="stat"><b>{open.length}</b><span>Open orders &amp; enquiries</span></div>
        <div className="stat"><b>{money(pipelineValue)}</b><span>Open pipeline value</span></div>
      </div>
      <div className="panel">
        <div className="toolbar"><h3 style={{ margin: 0 }}>Pipeline</h3><Link href="/admin/leads" className="btn sm ghost">Open leads</Link></div>
        <div className="pipeline">
          {LEAD_STATUSES.map((st) => (
            <Link key={st.key} href={`/admin/leads?status=${st.key}`}><b>{leads.filter((l) => l.status === st.key).length}</b><span>{st.label}</span></Link>
          ))}
        </div>
      </div>
      <div className="panel" style={{ padding: 0 }}>
        <div className="toolbar" style={{ padding: "18px 20px 0" }}><h3 style={{ margin: 0 }}>Latest leads</h3></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Ref</th><th>Customer</th><th>Item</th><th>Country</th><th>Status</th><th>Date</th></tr></thead><tbody>
          {leads.slice(0, 8).map((l) => (
            <tr key={l.id}><td><Link href={`/admin/leads/${l.id}`} className="ref">{l.ref}</Link></td><td>{l.name}</td><td>{l.product_title || (l.type === "part_request" ? "Part request" : "General enquiry")}</td><td>{l.country}</td><td><span className={`pill ${l.status}`}>{LEAD_STATUSES.find((x) => x.key === l.status)?.label}</span></td><td>{dateShort(l.created_at)}</td></tr>
          ))}
          {leads.length === 0 && <tr><td colSpan={6} className="muted">No leads yet.</td></tr>}
        </tbody></table></div>
      </div>
    </>
  );
}
