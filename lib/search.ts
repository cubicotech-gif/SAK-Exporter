import type { Product } from "./types";
import { SPEC_ALT_NOS, SPEC_FITS, SPEC_PART_NO, divisionOf } from "./types";
import { looksLikeVin, normaliseVin, type VinInfo } from "./vin";

export type QueryKind = "vin" | "part" | "text" | "empty";

/** Strip spaces, dashes and dots so "04465-0K290", "044650K290" and "04465 0k290" compare equal. */
export const normPart = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");

export function classify(q: string): QueryKind {
  const t = q.trim();
  if (!t) return "empty";
  if (looksLikeVin(t) && !/\s/.test(t.trim())) return "vin";
  const n = normPart(t);
  const digits = (n.match(/\d/g) ?? []).length;
  // Part numbers: one token, 6–20 chars, mostly digits (e.g. 04465-0K290, 90915-YZZD4, 0986494524, A6420101960)
  if (!/\s/.test(t) && n.length >= 6 && n.length <= 20 && digits >= 4 && digits / n.length >= 0.4) return "part";
  return "text";
}

export const partNumberOf = (p: Product) => p.specs?.[SPEC_PART_NO] ?? "";
export const fitsOf = (p: Product) => p.specs?.[SPEC_FITS] ?? "";
export const crossRefsOf = (p: Product) => (p.specs?.[SPEC_ALT_NOS] ?? "").split(/[,;/]/).map((x) => x.trim()).filter(Boolean);

function haystack(p: Product) {
  return [p.title, p.brand, p.model, p.category, p.location, p.year ?? "", p.description, ...Object.entries(p.specs ?? {}).flat()]
    .join(" ")
    .toLowerCase();
}

/** Does the fitment text cover this year? Looks for "2015–2023", "2015-2023", "2015+" or a bare year. */
function fitsYear(fits: string, year: number): boolean {
  for (const m of fits.matchAll(/(19|20)\d{2}\s*(?:[–-]\s*((?:19|20)\d{2})|\+)?/g)) {
    const a = Number(m[0].slice(0, 4));
    const b = m[2] ? Number(m[2]) : m[0].includes("+") ? 9999 : a;
    if (year >= a && year <= b) return true;
  }
  return false;
}

export interface Hit { p: Product; score: number; why: string }

export function searchProducts(all: Product[], q: string, opts: { division?: string; vin?: VinInfo | null } = {}): Hit[] {
  const kind = classify(q);
  const pool = opts.division ? all.filter((p) => divisionOf(p.category) === opts.division) : all;
  const hits: Hit[] = [];

  if (kind === "vin" && opts.vin) {
    const { make, model, year } = opts.vin;
    if (!make) return [];
    const mk = make.toLowerCase().split(/[\s/]/)[0];
    const md = (model ?? "").toLowerCase();
    for (const p of pool) {
      if (divisionOf(p.category) !== "auto") continue;
      const brand = p.brand.toLowerCase();
      const fits = fitsOf(p).toLowerCase();
      const title = p.title.toLowerCase();
      let score = 0, why = "";
      if (fits.includes(mk) || brand.includes(mk) || title.includes(mk)) { score = 10; why = `Fits ${make}`; }
      if (!score) continue;
      if (md && (fits.includes(md) || title.includes(md) || p.model.toLowerCase().includes(md))) { score += 30; why = `Fits ${make} ${model}`; }
      if (year && (p.year === year || fitsYear(fitsOf(p), year))) { score += 15; why += ` · ${year}`; }
      hits.push({ p, score, why });
    }
    return hits.sort((a, b) => b.score - a.score);
  }

  if (kind === "empty") return pool.map((p) => ({ p, score: 0, why: "" }));

  const nq = normPart(q);
  const tokens = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  const year = Number(q.match(/\b(19[89]\d|20[0-4]\d)\b/)?.[0]) || null;
  for (const p of pool) {
    let score = 0, why = "";
    const pn = normPart(partNumberOf(p));
    if (nq.length >= 5) {
      if (pn && pn === nq) { score += 100; why = "Exact part number"; }
      else if (crossRefsOf(p).some((x) => normPart(x) === nq)) { score += 90; why = "Cross-reference match"; }
      else if (pn && (pn.includes(nq) || nq.includes(pn))) { score += 60; why = "Part number match"; }
      else if (normPart(p.model).length >= 4 && normPart(p.model) === nq) { score += 50; why = "Model match"; }
    }
    const h = haystack(p);
    const matched = tokens.filter((t) => h.includes(t));
    if (tokens.length && matched.length === tokens.length) score += 20 + matched.length * 2;
    else if (kind === "text" && matched.length >= Math.max(1, Math.ceil(tokens.length * 0.6))) score += 5 + matched.length;
    if (year && score > 0 && (p.year === year || fitsYear(fitsOf(p), year))) { score += 8; why ||= `Fits ${year}`; }
    if (score > 0) hits.push({ p, score, why });
  }
  return hits.sort((a, b) => b.score - a.score || (a.p.status === "available" ? -1 : 1));
}

export { normaliseVin };
