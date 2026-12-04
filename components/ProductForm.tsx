import { saveProductAction } from "@/app/actions/admin";
import { usingSupabase } from "@/lib/db";
import {
  FEATURES_KEY, FEATURE_OPTIONS, MACHINERY_CATEGORIES, PART_CATEGORIES, PART_FIELDS, STRUCTURED_KEYS, VEHICLE_CATEGORIES, VEHICLE_FIELDS,
  isPart, isVehicle, type Product,
} from "@/lib/types";

type Field = { key: string; label: string; type?: string; options?: readonly string[] };

/** Structured inputs are named "v:<key>" (vehicles) or "p:<key>" (parts) and merged into specs on save. */
function Fields({ prefix, fields, p }: { prefix: "v" | "p"; fields: readonly Field[]; p?: Product }) {
  return (
    <div className="row3">
      {fields.map((f) => {
        const name = `${prefix}:${f.key}`;
        const val = p?.specs?.[f.key] ?? "";
        return (
          <div key={f.key}>
            <label htmlFor={name}>{f.label}</label>
            {f.options ? (
              <select id={name} name={name} defaultValue={val}><option value="">—</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
            ) : (
              <input id={name} name={name} defaultValue={val} inputMode={f.type === "number" ? "numeric" : undefined} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ProductForm({ p, error }: { p?: Product; error?: boolean }) {
  const cat = p?.category ?? "Excavators";
  const feats = (p?.specs?.[FEATURES_KEY] ?? "").split(",").map((x) => x.trim());
  const otherSpecs = Object.entries(p?.specs ?? {}).filter(([k]) => !STRUCTURED_KEYS.has(k));
  return (
    <form action={saveProductAction} className="form admin-form panel" encType="multipart/form-data">
      {p && <input type="hidden" name="id" value={p.id} />}
      {error && <p className="err">Please enter a title.</p>}
      <h3>Basics</h3>
      <label htmlFor="title">Title *</label>
      <input id="title" name="title" defaultValue={p?.title} required placeholder="Toyota Hilux 2.8 GD-6 Double Cab — or — Brake pads Toyota Hilux 04465-0K290" />
      <div className="row3">
        <div>
          <label htmlFor="category">Category</label>
          <select id="category" name="category" defaultValue={cat}>
            <optgroup label="Heavy machinery">{MACHINERY_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</optgroup>
            <optgroup label="Vehicles">{VEHICLE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</optgroup>
            <optgroup label="Auto parts">{PART_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</optgroup>
          </select>
        </div>
        <div><label htmlFor="brand">Make / brand</label><input id="brand" name="brand" defaultValue={p?.brand} placeholder="Toyota" /></div>
        <div><label htmlFor="model">Model</label><input id="model" name="model" defaultValue={p?.model} placeholder="Hilux" /></div>
      </div>
      <div className="row3">
        <div><label htmlFor="year">Year</label><input id="year" name="year" type="number" defaultValue={p?.year ?? ""} /></div>
        <div><label htmlFor="hours">Machine hours (machinery only)</label><input id="hours" name="hours" type="number" defaultValue={p?.hours ?? ""} /></div>
        <div><label htmlFor="condition">Condition</label><select id="condition" name="condition" defaultValue={p?.condition ?? "Used"}><option>Used</option><option>New</option><option>Refurbished</option></select></div>
      </div>
      <div className="row3">
        <div><label htmlFor="price_usd">Price (US$) — empty = on request</label><input id="price_usd" name="price_usd" inputMode="numeric" defaultValue={p?.price_usd ?? ""} /></div>
        <div><label htmlFor="price_note">Price note</label><input id="price_note" name="price_note" defaultValue={p?.price_note} placeholder="FOB Yokohama · per set" /></div>
        <div><label htmlFor="location">Located at — “City, Country”</label><input id="location" name="location" defaultValue={p?.location} placeholder="Yokohama, Japan" /></div>
      </div>
      <p className="small muted" style={{ margin: "6px 0 0" }}>The country after the comma in “Located at” drives the “Ships from” filter and flag.</p>
      <div className="row2">
        <div><label htmlFor="status">Status</label><select id="status" name="status" defaultValue={p?.status ?? "available"}><option value="available">Available</option><option value="reserved">Reserved</option><option value="sold">Sold</option></select></div>
        <div><label>&nbsp;</label><label style={{ fontWeight: 500, display: "flex", gap: 8, alignItems: "center", margin: "10px 0" }}><input type="checkbox" name="featured" defaultChecked={p?.featured} style={{ width: "auto" }} /> Show on home page (featured)</label></div>
      </div>

      <details className="adm-fs" open={isVehicle(cat)}>
        <summary>Vehicle details <small>(cars, SUVs, pickups &amp; vans)</small></summary>
        <Fields prefix="v" fields={VEHICLE_FIELDS} p={p} />
        <label>Features</label>
        <div className="feat-pick">
          {FEATURE_OPTIONS.map((f) => <label key={f}><input type="checkbox" name="features" value={f} defaultChecked={feats.includes(f)} /> {f}</label>)}
        </div>
      </details>
      <details className="adm-fs" open={isPart(cat)}>
        <summary>Part details <small>(part number, fitment, stock)</small></summary>
        <Fields prefix="p" fields={PART_FIELDS} p={p} />
        <p className="small muted" style={{ margin: "8px 0 0" }}>Customers can find this part by its OEM number or any cross-reference number, with or without dashes.</p>
      </details>

      <h3>Description &amp; specifications</h3>
      <label htmlFor="description">Description</label>
      <textarea id="description" name="description" defaultValue={p?.description} />
      <label htmlFor="specs">Other specifications — one per line as “Label: value”</label>
      <textarea id="specs" name="specs" defaultValue={otherSpecs.map(([k, v]) => `${k}: ${v}`).join("\n")} placeholder={"Operating weight: 19,800 kg\nEngine: Komatsu SAA6D107E-1"} />
      <label htmlFor="terms">Terms for this item (leave empty to use the default payment terms)</label>
      <textarea id="terms" name="terms" defaultValue={p?.terms} />

      <h3>Photos</h3>
      <label htmlFor="images">Image URLs — one per line (first is the cover photo)</label>
      <textarea id="images" name="images" defaultValue={p?.images.join("\n")} />
      {p && p.images.length > 0 && <div className="thumbrow">{p.images.map((u) => <img key={u} src={u} alt="" />)}</div>}
      <label htmlFor="files">Or upload photos</label>
      <input id="files" name="files" type="file" accept="image/*" multiple />
      {!usingSupabase && <p className="small muted">Uploads need Supabase Storage. In demo mode, paste image URLs instead.</p>}
      <div style={{ marginTop: 18, display: "flex", gap: 10 }}><button className="btn">Save item</button><a href="/admin/products" className="btn ghost">Cancel</a></div>
    </form>
  );
}
