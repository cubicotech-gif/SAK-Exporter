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
  "Algeria","Angola","Australia","Bangladesh","Bolivia","Brazil","Cameroon","Chile","Colombia","DR Congo","Ecuador","Egypt","Ethiopia","Ghana","Guinea","India","Indonesia","Iraq","Jordan","Kazakhstan","Kenya","Kuwait","Libya","Madagascar","Malaysia","Mali","Mexico","Mongolia","Morocco","Mozambique","Myanmar","Nepal","Nigeria","Oman","Pakistan","Papua New Guinea","Peru","Philippines","Qatar","Russia","Saudi Arabia","Senegal","Sierra Leone","South Africa","Sri Lanka","Sudan","Tanzania","Thailand","Turkey","Uganda","United Arab Emirates","Uzbekistan","Vietnam","Zambia","Zimbabwe","Other",
];
