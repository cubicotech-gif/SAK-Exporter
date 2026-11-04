import { saveProductAction } from "@/app/actions/admin";
import { usingSupabase } from "@/lib/db";
import { CATEGORIES, type Product } from "@/lib/types";

export default function ProductForm({ p, error }: { p?: Product; error?: boolean }) {
  return (
    <form action={saveProductAction} className="form admin-form panel" encType="multipart/form-data">
      {p && <input type="hidden" name="id" value={p.id} />}
      {error && <p className="err">Please enter a title.</p>}
      <label htmlFor="title">Title *</label>
      <input id="title" name="title" defaultValue={p?.title} required placeholder="Komatsu PC200-8 Crawler Excavator" />
      <div className="row3">
        <div><label htmlFor="category">Category</label><select id="category" name="category" defaultValue={p?.category ?? "Excavators"}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label htmlFor="brand">Brand</label><input id="brand" name="brand" defaultValue={p?.brand} /></div>
        <div><label htmlFor="model">Model</label><input id="model" name="model" defaultValue={p?.model} /></div>
      </div>
      <div className="row3">
        <div><label htmlFor="year">Year</label><input id="year" name="year" type="number" defaultValue={p?.year ?? ""} /></div>
        <div><label htmlFor="hours">Hours / mileage (number)</label><input id="hours" name="hours" type="number" defaultValue={p?.hours ?? ""} /></div>
        <div><label htmlFor="condition">Condition</label><select id="condition" name="condition" defaultValue={p?.condition ?? "Used"}><option>Used</option><option>New</option><option>Refurbished</option></select></div>
      </div>
      <div className="row3">
        <div><label htmlFor="price_usd">FOB price (US$) — empty = on request</label><input id="price_usd" name="price_usd" inputMode="numeric" defaultValue={p?.price_usd ?? ""} /></div>
        <div><label htmlFor="price_note">Price note</label><input id="price_note" name="price_note" defaultValue={p?.price_note} placeholder="FOB Shanghai" /></div>
        <div><label htmlFor="location">Located at (port / city)</label><input id="location" name="location" defaultValue={p?.location} /></div>
      </div>
      <div className="row2">
        <div><label htmlFor="status">Status</label><select id="status" name="status" defaultValue={p?.status ?? "available"}><option value="available">Available</option><option value="reserved">Reserved</option><option value="sold">Sold</option></select></div>
        <div><label>&nbsp;</label><label style={{ fontWeight: 500, display: "flex", gap: 8, alignItems: "center", margin: "10px 0" }}><input type="checkbox" name="featured" defaultChecked={p?.featured} style={{ width: "auto" }} /> Show on home page (featured)</label></div>
      </div>
      <label htmlFor="description">Description</label>
      <textarea id="description" name="description" defaultValue={p?.description} />
      <label htmlFor="specs">Specifications — one per line as “Label: value”</label>
      <textarea id="specs" name="specs" defaultValue={Object.entries(p?.specs ?? {}).map(([k, v]) => `${k}: ${v}`).join("\n")} placeholder={"Operating weight: 19,800 kg\nEngine: Komatsu SAA6D107E-1"} />
      <label htmlFor="terms">Terms for this machine (leave empty to use the default payment terms)</label>
      <textarea id="terms" name="terms" defaultValue={p?.terms} />
      <label htmlFor="images">Image URLs — one per line (first is the cover photo)</label>
      <textarea id="images" name="images" defaultValue={p?.images.join("\n")} />
      {p && p.images.length > 0 && <div className="thumbrow">{p.images.map((u) => <img key={u} src={u} alt="" />)}</div>}
      <label htmlFor="files">Or upload photos</label>
      <input id="files" name="files" type="file" accept="image/*" multiple />
      {!usingSupabase && <p className="small muted">Uploads need Supabase Storage. In demo mode, paste image URLs instead.</p>}
      <div style={{ marginTop: 18, display: "flex", gap: 10 }}><button className="btn">Save machine</button><a href="/admin/products" className="btn ghost">Cancel</a></div>
    </form>
  );
}
