"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const MODES = [
  ["all", "Everything", "Search make, model, part name, stock ID…"],
  ["stock", "Stock ID", "e.g. SA-482913"],
  ["vin", "VIN / chassis", "17-character VIN, e.g. JTMAB3FJ5N4000000"],
  ["part", "Part number", "OEM number, e.g. 04465-0K290"],
] as const;

export default function HeaderSearch({ initial = "", mode = "all" }: { initial?: string; mode?: string }) {
  const router = useRouter();
  const [m, setM] = useState(mode);
  const [q, setQ] = useState(initial);
  const cur = MODES.find((x) => x[0] === m) ?? MODES[0];
  return (
    <form className="hsearch" role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}&by=${m}`); }}>
      <select value={m} onChange={(e) => setM(e.target.value)} aria-label="Search by">
        {MODES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
      </select>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={cur[2]} aria-label="Search" className={m === "vin" || m === "part" || m === "stock" ? "mono" : ""} />
      <button aria-label="Search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg></button>
    </form>
  );
}
