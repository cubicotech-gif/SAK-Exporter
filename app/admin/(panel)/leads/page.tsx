import Link from "next/link";
import { listLeads } from "@/lib/db";
import { dateShort } from "@/lib/format";
import { LEAD_STATUSES } from "@/lib/types";

export default async function Leads({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const all = await listLeads();
  const leads = status ? all.filter((l) => l.status === status) : all;
  return (
    <>
      <h1>Orders &amp; leads</h1>
      <div className="tabs">
        <Link href="/admin/leads" className={!status ? "on" : ""}>All · {all.length}</Link>
        {LEAD_STATUSES.map((st) => <Link key={st.key} href={`/admin/leads?status=${st.key}`} className={status === st.key ? "on" : ""}>{st.label} · {all.filter((l) => l.status === st.key).length}</Link>)}
      </div>
      <div className="panel tbl-wrap" style={{ padding: 0 }}>
        <table className="tbl"><thead><tr><th>Ref</th><th>Type</th><th>Customer</th><th>Machine</th><th>Qty</th><th>Country / port</th><th>Status</th><th>Date</th></tr></thead><tbody>
          {leads.map((l) => (
            <tr key={l.id}>
              <td><Link href={`/admin/leads/${l.id}`} className="ref">{l.ref}</Link></td>
              <td>{l.type === "order" ? "Order" : l.type === "part_request" ? "Part request" : "Enquiry"}</td>
              <td><b>{l.name}</b><br /><span className="muted small">{l.company || l.email}</span></td>
              <td>{l.product_title || "—"}</td><td>{l.quantity}</td>
              <td>{l.country}{l.port ? <><br /><span className="muted small">{l.port}</span></> : null}</td>
              <td><span className={`pill ${l.status}`}>{LEAD_STATUSES.find((x) => x.key === l.status)?.label}</span></td>
              <td>{dateShort(l.created_at)}</td>
            </tr>
          ))}
          {leads.length === 0 && <tr><td colSpan={8} className="muted">Nothing here yet.</td></tr>}
        </tbody></table>
      </div>
    </>
  );
}
