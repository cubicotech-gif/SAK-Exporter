import type { Product, Settings } from "./types";
import { FEATURES_KEY, isPart, isVehicle, divisionOf, MACHINERY_CATEGORIES, VEHICLE_CATEGORIES, PART_CATEGORIES } from "./types";
import { normPart, partNumberOf, fitsOf, crossRefsOf } from "./search";

/** Listing scopes shown in the navigation. Cars & Parts together form the "auto" division. */
export type Scope = "all" | "machinery" | "cars" | "parts";
export const SCOPES: Record<Scope, { title: string; href: string; cats: readonly string[]; noun: string }> = {
  all: { title: "All stock", href: "/inventory", cats: [...MACHINERY_CATEGORIES, ...VEHICLE_CATEGORIES, ...PART_CATEGORIES], noun: "items" },
  machinery: { title: "Heavy machinery", href: "/machinery", cats: MACHINERY_CATEGORIES, noun: "machines" },
  cars: { title: "Cars, SUVs & vans", href: "/cars", cats: VEHICLE_CATEGORIES, noun: "vehicles" },
  parts: { title: "Auto parts", href: "/parts", cats: PART_CATEGORIES, noun: "parts" },
};
export function scopeOf(p: Product): Exclude<Scope, "all"> {
  return isPart(p.category) ? "parts" : isVehicle(p.category) ? "cars" : "machinery";
}

// ---------- spec accessors ----------
export const spec = (p: Product, k: string) => (p.specs?.[k] ?? "").trim();
export const specNum = (p: Product, k: string): number | null => {
  const v = Number(spec(p, k).replace(/[^\d.]/g, ""));
  return spec(p, k) && Number.isFinite(v) ? v : null;
};
export const mileage = (p: Product) => specNum(p, "Mileage (km)");
export const features = (p: Product) => spec(p, FEATURES_KEY).split(",").map((x) => x.trim()).filter(Boolean);

/** Stock ID shown on every listing, e.g. SA-482913. Stable, derived from the slug. */
export function stockId(p: Pick<Product, "slug" | "category">): string {
  let h = 2166136261;
  for (const c of p.slug) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const prefix = isPart(p.category) ? "SP" : isVehicle(p.category) ? "SA" : "SM";
  return `${prefix}-${String((h % 900000) + 100000)}`;
}
export const normStock = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");

/** "Yokohama, Japan" → "Japan"; bare Chinese city names → "China". */
const CN_CITIES = /^(shanghai|qingdao|tianjin|guangzhou|shenzhen|ningbo|xiamen|dalian)/i;
export function originCountry(p: Pick<Product, "location">): string {
  const parts = p.location.split(",").map((x) => x.trim()).filter(Boolean);
  if (parts.length > 1) return parts[parts.length - 1];
  return CN_CITIES.test(p.location) ? "China" : p.location || "—";
}
export const FLAGS: Record<string, string> = {
  China: "🇨🇳", Japan: "🇯🇵", UAE: "🇦🇪", Germany: "🇩🇪", "South Korea": "🇰🇷", Korea: "🇰🇷", Thailand: "🇹🇭", USA: "🇺🇸", UK: "🇬🇧", Singapore: "🇸🇬", "United Kingdom": "🇬🇧",
  Kenya: "🇰🇪", Tanzania: "🇹🇿", Nigeria: "🇳🇬", Ghana: "🇬🇭", Uganda: "🇺🇬", Zambia: "🇿🇲", "South Africa": "🇿🇦", Pakistan: "🇵🇰", Bangladesh: "🇧🇩", "Sri Lanka": "🇱🇰", Mozambique: "🇲🇿", Jamaica: "🇯🇲", Chile: "🇨🇱", Philippines: "🇵🇭", "United Arab Emirates": "🇦🇪", Cameroon: "🇨🇲", "DR Congo": "🇨🇩", Mongolia: "🇲🇳",
};
export const flag = (c: string) => FLAGS[c] ?? "🌐";

// ---------- shipping & totals ----------
export type SizeClass = "car" | "suv" | "mach_s" | "mach_m" | "part" | "quote";
export function sizeClass(p: Product): SizeClass {
  if (isPart(p.category)) return "part";
  if (p.category === "Cars") return "car";
  if (isVehicle(p.category)) return "suv";
  if (p.category === "Cranes") return "quote";
  if (["Skid Steer Loaders", "Backhoe Loaders"].includes(p.category)) return "mach_s";
  const w = specNum(p, "Operating weight") ?? Number((p.specs?.["Operating weight"] ?? "").replace(/[^\d]/g, "")) ?? 0;
  if (p.category === "Excavators" && w > 0 && w < 9000) return "mach_s";
  return "mach_m";
}
export interface Destination { country: string; port: string; car: number; suv: number; mach_s: number; mach_m: number; partKg: number; inspection: boolean }

export function parseFreight(table: string): Destination[] {
  return table.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((c) => c.length >= 7 && c[0] && !c[0].startsWith("#")).map((c) => ({
    country: c[0], port: c[1], car: +c[2] || 0, suv: +c[3] || 0, mach_s: +c[4] || 0, mach_m: +c[5] || 0, partKg: +c[6] || 0, inspection: /^y/i.test(c[7] ?? ""),
  }));
}
export function findDest(s: Settings, country?: string, port?: string): Destination | null {
  if (!country) return null;
  const all = parseFreight(s.freight_table);
  return all.find((d) => d.country === country && (!port || d.port === port)) ?? all.find((d) => d.country === country) ?? null;
}

export interface Quote { fob: number; freight: number | null; insurance: number; inspection: number; total: number | null; method: string; terms: "FOB" | "C&F" | "CIF" }
export function quote(p: Product, s: Settings, d: Destination | null, opts: { insurance?: boolean; inspection?: boolean } = {}): Quote | null {
  if (p.price_usd == null) return null;
  const fob = p.price_usd;
  const cls = sizeClass(p);
  const method = cls === "part" ? "Courier / consolidated" : cls === "car" || cls === "suv" ? "RoRo" : cls === "mach_s" ? "Container / flat rack" : cls === "quote" ? "Heavy-lift (quoted)" : "Flat rack / RoRo";
  if (!d) return { fob, freight: null, insurance: 0, inspection: 0, total: null, method, terms: "FOB" };
  let freight: number | null = null;
  if (cls === "part") freight = Math.max(35, Math.round((specNum(p, "Weight (kg)") ?? 5) * d.partKg));
  else if (cls !== "quote") freight = d[cls] || null;
  const insurance = opts.insurance && freight != null ? Math.round(((fob + freight) * s.insurance_percent) / 100) : 0;
  const inspection = opts.inspection && cls !== "part" ? s.inspection_fee : 0;
  const total = freight == null ? null : fob + freight + insurance + inspection;
  return { fob, freight, insurance, inspection, total, method, terms: insurance ? "CIF" : "C&F" };
}

// ---------- filtering ----------
export type Params = Record<string, string | undefined>;
export const PRICE_BANDS: [string, number, number][] = [
  ["Under $1,000", 0, 1000], ["$1,000 – $5,000", 1000, 5000], ["$5,000 – $15,000", 5000, 15000], ["$15,000 – $30,000", 15000, 30000], ["$30,000 – $60,000", 30000, 60000], ["Over $60,000", 60000, 1e9],
];

export function applyFilters(list: Product[], sp: Params, scope: Scope): Product[] {
  const inScope = scope === "all" ? list : list.filter((p) => scopeOf(p) === scope);
  const q = (sp.q ?? "").trim().toLowerCase();
  const nq = normPart(sp.q ?? "");
  const n = (k: string) => (sp[k] ? Number(sp[k]) : null);
  const ymin = n("yf"), ymax = n("yt"), pmin = n("pf"), pmax = n("pt"), kmax = n("km");
  return inScope.filter((p) =>
    (!sp.cat || p.category === sp.cat) &&
    (!sp.make || p.brand.toLowerCase() === sp.make.toLowerCase() || (scopeOf(p) === "parts" && fitsOf(p).toLowerCase().includes(sp.make.toLowerCase()))) &&
    (!sp.model || p.model.toLowerCase() === sp.model.toLowerCase() || p.title.toLowerCase().includes(sp.model.toLowerCase()) || fitsOf(p).toLowerCase().includes(sp.model.toLowerCase())) &&
    (!sp.steer || spec(p, "Steering").toLowerCase() === sp.steer.toLowerCase()) &&
    (!sp.fuel || spec(p, "Fuel").toLowerCase() === sp.fuel.toLowerCase()) &&
    (!sp.trans || spec(p, "Transmission").toLowerCase() === sp.trans.toLowerCase()) &&
    (!sp.cond || p.condition === sp.cond || spec(p, "Part condition").toLowerCase().startsWith(sp.cond.toLowerCase())) &&
    (!sp.from || originCountry(p) === sp.from) &&
    (!sp.status || p.status === sp.status) &&
    (ymin == null || (p.year ?? 0) >= ymin) && (ymax == null || (p.year ?? 9999) <= ymax) &&
    (pmin == null || (p.price_usd != null && p.price_usd >= pmin)) && (pmax == null || (p.price_usd != null && p.price_usd <= pmax)) &&
    (kmax == null || (mileage(p) ?? 0) <= kmax) &&
    (!q || `${p.title} ${p.brand} ${p.model} ${p.category} ${p.location} ${stockId(p)} ${Object.values(p.specs ?? {}).join(" ")}`.toLowerCase().includes(q) ||
      (nq.length >= 5 && (normPart(partNumberOf(p)) === nq || crossRefsOf(p).some((x) => normPart(x) === nq) || normStock(stockId(p)) === nq))),
  );
}

export const SORTS: [string, string][] = [
  ["new", "Newest listed"], ["price_asc", "Price: low to high"], ["price_desc", "Price: high to low"], ["year_desc", "Year: newest first"], ["year_asc", "Year: oldest first"], ["km_asc", "Mileage / hours: lowest"],
];
export function sortList(list: Product[], sort = "new"): Product[] {
  const use = (p: Product) => mileage(p) ?? p.hours ?? 1e12;
  const order = (p: Product) => (p.status === "sold" ? 1 : 0);
  return [...list].sort((a, b) => order(a) - order(b) || (
    sort === "price_asc" ? (a.price_usd ?? 1e12) - (b.price_usd ?? 1e12)
    : sort === "price_desc" ? (b.price_usd ?? 0) - (a.price_usd ?? 0)
    : sort === "year_desc" ? (b.year ?? 0) - (a.year ?? 0)
    : sort === "year_asc" ? (a.year ?? 9999) - (b.year ?? 9999)
    : sort === "km_asc" ? use(a) - use(b)
    : b.created_at.localeCompare(a.created_at)));
}

/** Compact rows sent to the search panel so it can count matches live in the browser. */
export interface Facet { s: Exclude<Scope, "all">; c: string; b: string; m: string; p: number | null; y: number | null; st: string; f: string }
export function facets(list: Product[]): Facet[] {
  return list.filter((p) => p.status !== "sold").map((p) => ({ s: scopeOf(p), c: p.category, b: p.brand, m: p.model, p: p.price_usd, y: p.year, st: spec(p, "Steering"), f: originCountry(p) }));
}
export function countBy<T extends string>(list: Product[], key: (p: Product) => T | "" | null | undefined) {
  const m = new Map<T, number>();
  for (const p of list) { const k = key(p); if (k) m.set(k, (m.get(k) ?? 0) + 1); }
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}
export const isNew = (p: Product, days = 7) => Date.now() - new Date(p.created_at).getTime() < days * 86400000;
export { divisionOf };
