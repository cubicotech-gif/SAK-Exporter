import { listLeads } from "@/lib/db";
import { dateShort } from "@/lib/format";

export default async function Customers() {
  const leads = await listLeads();
  const map = new Map<string, { name: string; email: string; phone: string; company: string; country: string; count: number; orders: number; last: string }>();
  for (const l of leads) {
    const k = l.email.toLowerCase();
    const c = map.get(k);
    if (c) { c.count++; if (l.type === "order") c.orders++; if (l.created_at > c.last) c.last = l.created_at; }
    else map.set(k, { name: l.name, email: l.email, phone: l.phone, company: l.company, country: l.country, count: 1, orders: l.type === "order" ? 1 : 0, last: l.created_at });
  }
  const list = [...map.values()].sort((a, b) => b.last.localeCompare(a.last));
  return (
    <>
      <h1>Customers</h1>
      <p className="muted">Built automatically from everyone who sent an order or enquiry.</p>
      <div className="panel tbl-wrap" style={{ padding: 0 }}>
        <table className="tbl"><thead><tr><th>Name</th><th>Company</th><th>Country</th><th>Email</th><th>Phone</th><th>Orders</th><th>Contacts</th><th>Last</th></tr></thead><tbody>
          {list.map((c) => (<tr key={c.email}><td><b>{c.name}</b></td><td>{c.company || "—"}</td><td>{c.country}</td><td><a href={`mailto:${c.email}`}>{c.email}</a></td><td>{c.phone}</td><td>{c.orders}</td><td>{c.count}</td><td>{dateShort(c.last)}</td></tr>))}
          {list.length === 0 && <tr><td colSpan={8} className="muted">No customers yet.</td></tr>}
        </tbody></table>
      </div>
    </>
  );
}
