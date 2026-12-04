export interface Sailing { vessel: string; from: string; to: string; etd: string; eta: string; days: number | null }
export function parseSchedule(text: string): Sailing[] {
  const today = new Date().toISOString().slice(0, 10);
  return text.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((c) => c.length >= 5 && c[0] && !c[0].startsWith("#")).map((c) => {
    const d = (new Date(c[4]).getTime() - new Date(c[3]).getTime()) / 86400000;
    return { vessel: c[0], from: c[1], to: c[2], etd: c[3], eta: c[4], days: Number.isFinite(d) ? Math.round(d) : null };
  }).filter((x) => x.etd >= today).sort((a, b) => a.etd.localeCompare(b.etd));
}
export const shortDate = (d: string) => { const t = new Date(d); return Number.isNaN(t.getTime()) ? d : t.toLocaleDateString("en-GB", { day: "numeric", month: "short" }); };
