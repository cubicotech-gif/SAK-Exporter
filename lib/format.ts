export function money(n: number | null | undefined): string {
  if (n == null) return "Price on request";
  return "US$ " + Math.round(n).toLocaleString("en-US");
}
export function num(n: number | null | undefined): string {
  return n == null ? "—" : n.toLocaleString("en-US");
}
export function dateShort(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
export function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 70);
}
export const COUNTRIES = [
  "Algeria","Angola","Australia","Bangladesh","Bolivia","Brazil","Cameroon","Chile","Colombia","DR Congo","Ecuador","Egypt","Ethiopia","Ghana","Guinea","India","Jamaica","Indonesia","Iraq","Jordan","Kazakhstan","Kenya","Kuwait","Libya","Madagascar","Malaysia","Mali","Mexico","Mongolia","Morocco","Mozambique","Myanmar","Nepal","Nigeria","Oman","Pakistan","Papua New Guinea","Peru","Philippines","Qatar","Russia","Saudi Arabia","Senegal","Sierra Leone","South Africa","Sri Lanka","Sudan","Tanzania","Thailand","Turkey","Uganda","United Arab Emirates","United Kingdom","United States","Uzbekistan","Vietnam","Zambia","Zimbabwe","Other",
];

/** UN/LOCODE-style port codes for common Chinese export ports (display only). */
const PORTS: Record<string, string> = {
  shanghai: "CNSHA", qingdao: "CNTAO", tianjin: "CNTXG", guangzhou: "CNCAN", shenzhen: "CNSZX",
  ningbo: "CNNGB", xiamen: "CNXMN", dalian: "CNDLC", lianyungang: "CNLYG", hong: "HKHKG",
};
export function portCode(location: string): string {
  const k = location.toLowerCase().split(/[\s,]/)[0];
  return PORTS[k] ?? (k ? "CN" + k.slice(0, 3).toUpperCase() : "CN---");
}
/** Stable 3-digit lot number derived from the slug. */
export function lotNo(slug: string): string {
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return String((h % 900) + 100);
}
export function compact(n: number): string {
  return n >= 1000 ? `${Math.round(n / 100) / 10}k` : String(n);
}
