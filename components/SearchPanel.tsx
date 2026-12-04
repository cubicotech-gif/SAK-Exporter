"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Facet } from "@/lib/catalog";

const SCOPE_INFO = {
  cars: { label: "Cars & SUVs", href: "/cars" },
  parts: { label: "Auto parts", href: "/parts" },
  machinery: { label: "Machinery", href: "/machinery" },
} as const;
type S = keyof typeof SCOPE_INFO;
const PRICES = [1000, 3000, 5000, 10000, 15000, 20000, 30000, 50000, 80000, 120000];
const thisYear = new Date().getFullYear();
const YEARS = Array.from({ length: 30 }, (_, i) => thisYear - i);

/** Advanced search: make → model, type, steering, price and year, with a live match count. */
export default function SearchPanel({ facets, initial = "cars", fixed = false, sp = {} }: { facets: Facet[]; initial?: S; fixed?: boolean; sp?: Record<string, string | undefined> }) {
  const router = useRouter();
  const [scope, setScope] = useState<S>(initial);
  const [v, setV] = useState({ make: sp.make ?? "", model: sp.model ?? "", cat: sp.cat ?? "", steer: sp.steer ?? "", pf: sp.pf ?? "", pt: sp.pt ?? "", yf: sp.yf ?? "", yt: sp.yt ?? "" });
  const set = (k: keyof typeof v, val: string) => setV((o) => ({ ...o, [k]: val, ...(k === "make" ? { model: "" } : {}) }));
  const inScope = useMemo(() => facets.filter((f) => f.s === scope), [facets, scope]);
  const makes = useMemo(() => count(inScope.map((f) => f.b)), [inScope]);
  const models = useMemo(() => count(inScope.filter((f) => !v.make || f.b === v.make).map((f) => f.m)), [inScope, v.make]);
  const cats = useMemo(() => count(inScope.map((f) => f.c)), [inScope]);
  const n = inScope.filter((f) =>
    (!v.make || f.b === v.make) && (!v.model || f.m === v.model) && (!v.cat || f.c === v.cat) && (!v.steer || f.st === v.steer) &&
    (!v.pf || (f.p ?? 0) >= +v.pf) && (!v.pt || (f.p != null && f.p <= +v.pt)) && (!v.yf || (f.y ?? 0) >= +v.yf) && (!v.yt || (f.y ?? 9999) <= +v.yt),
  ).length;
  const go = () => {
    const u = new URLSearchParams();
    for (const [k, val] of Object.entries(v)) if (val) u.set(k, val);
    router.push(`${SCOPE_INFO[scope].href}${u.size ? `?${u}` : ""}`);
  };
  return (
    <form className="spanel" onSubmit={(e) => { e.preventDefault(); go(); }}>
      <div className="sp-head">
        <h3>Find your {scope === "parts" ? "part" : scope === "machinery" ? "machine" : "vehicle"}</h3>
        {!fixed && (
          <div className="seg" role="tablist">
            {(Object.keys(SCOPE_INFO) as S[]).map((k) => (
              <button key={k} type="button" role="tab" aria-selected={scope === k} className={scope === k ? "on" : ""} onClick={() => { setScope(k); setV({ make: "", model: "", cat: "", steer: "", pf: "", pt: "", yf: "", yt: "" }); }}>{SCOPE_INFO[k].label}</button>
            ))}
          </div>
        )}
      </div>
      <div className="sp-grid">
        <Field label={scope === "parts" ? "Brand" : "Make"}><select value={v.make} onChange={(e) => set("make", e.target.value)}><option value="">Any</option>{makes.map(([k, c]) => <option key={k} value={k}>{k} ({c})</option>)}</select></Field>
        <Field label={scope === "parts" ? "Part / model" : "Model"}><select value={v.model} onChange={(e) => set("model", e.target.value)}><option value="">Any</option>{models.map(([k, c]) => <option key={k} value={k}>{k} ({c})</option>)}</select></Field>
        <Field label="Type"><select value={v.cat} onChange={(e) => set("cat", e.target.value)}><option value="">Any</option>{cats.map(([k, c]) => <option key={k} value={k}>{k} ({c})</option>)}</select></Field>
        {scope === "cars" ? (
          <Field label="Steering"><select value={v.steer} onChange={(e) => set("steer", e.target.value)}><option value="">Any</option><option value="Right">Right-hand drive</option><option value="Left">Left-hand drive</option></select></Field>
        ) : <div className="sp-spacer" />}
        <Field label="Price (US$)">
          <div className="pair">
            <select value={v.pf} onChange={(e) => set("pf", e.target.value)} aria-label="Minimum price"><option value="">Min</option>{PRICES.map((x) => <option key={x} value={x}>${x.toLocaleString("en-US")}</option>)}</select>
            <select value={v.pt} onChange={(e) => set("pt", e.target.value)} aria-label="Maximum price"><option value="">Max</option>{PRICES.map((x) => <option key={x} value={x}>${x.toLocaleString("en-US")}</option>)}</select>
          </div>
        </Field>
        {scope !== "parts" ? (
          <Field label="Year">
            <div className="pair">
              <select value={v.yf} onChange={(e) => set("yf", e.target.value)} aria-label="Year from"><option value="">From</option>{YEARS.map((y) => <option key={y}>{y}</option>)}</select>
              <select value={v.yt} onChange={(e) => set("yt", e.target.value)} aria-label="Year to"><option value="">To</option>{YEARS.map((y) => <option key={y}>{y}</option>)}</select>
            </div>
          </Field>
        ) : <div className="sp-spacer" />}
      </div>
      <div className="sp-foot">
        <span className="match"><b>{n.toLocaleString("en-US")}</b> {n === 1 ? "item matches" : "items match"}</span>
        <button className="btn">Search {SCOPE_INFO[scope].label.toLowerCase()}</button>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="sp-field"><span>{label}</span>{children}</label>;
}
function count(xs: string[]): [string, number][] {
  const m = new Map<string, number>();
  for (const x of xs) if (x) m.set(x, (m.get(x) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
}
