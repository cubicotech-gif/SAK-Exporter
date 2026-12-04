import Link from "next/link";
import { notFound } from "next/navigation";
import { addLeadNote, deleteLeadAction, updateLeadStatus } from "@/app/actions/admin";
import { getLead } from "@/lib/db";
import { LEAD_STATUSES } from "@/lib/types";

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = await getLead(id);
  if (!l) notFound();
  const wa = l.phone.replace(/\D/g, "");
  return (
    <>
      <p><Link href="/admin/leads" className="label">← All leads</Link></p>
      <h1 className="mono">{l.ref} <span className={`pill ${l.status}`} style={{ verticalAlign: "middle", fontSize: ".9rem" }}>{LEAD_STATUSES.find((x) => x.key === l.status)?.label}</span></h1>
      <div className="two" style={{ alignItems: "start", gap: 20 }}>
        <div>
          <div className="panel">
            <h3>{l.type === "order" ? "Order request" : l.type === "part_request" ? "Part sourcing request" : "Enquiry"}</h3>
            <table className="facts"><tbody>
              <tr><th>Item</th><td>{l.product_title || (l.type === "part_request" ? "Part sourcing (see message)" : "General enquiry")}</td></tr>
              <tr><th>Quantity</th><td>{l.quantity}</td></tr>
              <tr><th>Destination</th><td>{[l.port, l.country].filter(Boolean).join(", ")}</td></tr>
              <tr><th>Received</th><td>{new Date(l.created_at).toLocaleString("en-GB")}</td></tr>
            </tbody></table>
            {l.message && <><b>Message</b><p style={{ whiteSpace: "pre-line" }}>{l.message}</p></>}
          </div>
          <div className="panel">
            <h3>Customer</h3>
            <table className="facts"><tbody>
              <tr><th>Name</th><td>{l.name}</td></tr>
              <tr><th>Company</th><td>{l.company || "—"}</td></tr>
              <tr><th>Email</th><td><a href={`mailto:${l.email}`}>{l.email}</a></td></tr>
              <tr><th>Phone</th><td>{l.phone}</td></tr>
            </tbody></table>
            <a className="btn sm" href={`https://wa.me/${wa}`} target="_blank" rel="noopener">WhatsApp</a>{" "}
            <a className="btn sm ghost" href={`mailto:${l.email}?subject=${encodeURIComponent("Your enquiry " + l.ref)}`}>Email</a>{" "}
            <Link className="btn sm ink" href={`/admin/invoice/${l.id}`}>Proforma invoice</Link>
          </div>
        </div>
        <div>
          <div className="panel form">
            <h3>Move through the pipeline</h3>
            <form action={updateLeadStatus}>
              <input type="hidden" name="id" value={l.id} />
              <select name="status" defaultValue={l.status}>{LEAD_STATUSES.map((st) => <option key={st.key} value={st.key}>{st.label}</option>)}</select>
              <button className="btn sm" style={{ marginTop: 10 }}>Update status</button>
            </form>
          </div>
          <div className="panel form">
            <h3>Notes</h3>
            <ul className="timeline">
              {l.notes.map((n, i) => (<li key={i}><span className="muted small">{new Date(n.at).toLocaleString("en-GB")}</span><br />{n.text}</li>))}
              {l.notes.length === 0 && <li className="muted">No notes yet.</li>}
            </ul>
            <form action={addLeadNote}>
              <input type="hidden" name="id" value={l.id} />
              <textarea name="text" required placeholder="Called customer, sent quote, payment details…" />
              <button className="btn sm" style={{ marginTop: 10 }}>Add note</button>
            </form>
          </div>
          <form action={deleteLeadAction}><input type="hidden" name="id" value={l.id} /><button className="btn sm danger">Delete this lead</button></form>
        </div>
      </div>
    </>
  );
}
