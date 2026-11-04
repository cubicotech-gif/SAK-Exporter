import Link from "next/link";
import { deleteProductAction, setProductStatus } from "@/app/actions/admin";
import { listProducts } from "@/lib/db";
import { money } from "@/lib/format";

export default async function Products({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  const sp = await searchParams;
  const products = await listProducts();
  return (
    <>
      <div className="toolbar"><h1 style={{ margin: 0 }}>Inventory</h1><Link href="/admin/products/new" className="btn">+ Add machine</Link></div>
      {sp.saved && <div className="notice">Saved “{sp.saved}”.</div>}
      {sp.deleted && <div className="notice">Machine deleted.</div>}
      <div className="panel tbl-wrap" style={{ padding: 0 }}>
        <table className="tbl"><thead><tr><th></th><th>Machine</th><th>Category</th><th>Price (FOB)</th><th>Status</th><th></th></tr></thead><tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.images[0] && <img src={p.images[0]} alt="" />}</td>
              <td><b>{p.title}</b><br /><span className="muted small">{[p.year, p.location].filter(Boolean).join(" · ")}{p.featured ? " · ★ featured" : ""}</span></td>
              <td>{p.category}</td>
              <td>{money(p.price_usd)}</td>
              <td>
                <form action={setProductStatus} style={{ display: "flex", gap: 6 }}>
                  <input type="hidden" name="id" value={p.id} />
                  <select name="status" defaultValue={p.status} style={{ padding: "4px 8px", width: "auto" }}>
                    <option value="available">Available</option><option value="reserved">Reserved</option><option value="sold">Sold</option>
                  </select>
                  <button className="btn sm ghost">Set</button>
                </form>
              </td>
              <td style={{ whiteSpace: "nowrap" }}>
                <Link href={`/inventory/${p.slug}`} target="_blank" className="btn sm ghost">View</Link>{" "}
                <Link href={`/admin/products/${p.id}`} className="btn sm">Edit</Link>{" "}
                <form action={deleteProductAction} style={{ display: "inline" }}><input type="hidden" name="id" value={p.id} /><button className="btn sm danger">Delete</button></form>
              </td>
            </tr>
          ))}
          {products.length === 0 && <tr><td colSpan={6} className="muted">No machines yet. Add your first one.</td></tr>}
        </tbody></table>
      </div>
    </>
  );
}
