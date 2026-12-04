/**
 * VIN helpers: validation, offline decoding of manufacturer (WMI) and model year,
 * and an optional online decode via the free NHTSA vPIC service (best coverage for North American vehicles).
 */
export const VIN_RE = /^[A-HJ-NPR-Z0-9]{17}$/;

export function normaliseVin(v: string): string {
  return v.toUpperCase().replace(/[^A-Z0-9]/g, "");
}
export function looksLikeVin(v: string): boolean {
  return VIN_RE.test(normaliseVin(v));
}

const TRANS: Record<string, number> = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9, S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9,
};
const WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];
/** North American check digit (position 9). Many non-US VINs don't use it, so treat as informational. */
export function checkDigitOk(vin: string): boolean {
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const c = vin[i];
    const v = /\d/.test(c) ? Number(c) : TRANS[c] ?? 0;
    sum += v * WEIGHTS[i];
  }
  const r = sum % 11;
  return vin[8] === (r === 10 ? "X" : String(r));
}

const YEAR_CODES = "ABCDEFGHJKLMNPRSTVWXY123456789"; // 1980..2009, then repeats from 2010
export function modelYears(vin: string): number[] {
  const i = YEAR_CODES.indexOf(vin[9]);
  if (i < 0) return [];
  const now = new Date().getFullYear() + 1;
  return [1980 + i, 2010 + i, 2040 + i].filter((y) => y <= now);
}

const WMI: Record<string, string> = {
  JT: "Toyota", JTD: "Toyota", JTE: "Toyota", JTM: "Toyota", MR0: "Toyota", MR2: "Toyota", AHT: "Toyota", SB1: "Toyota", NMT: "Toyota", "4T1": "Toyota", "5TD": "Toyota", "2T1": "Toyota",
  JN: "Nissan", "1N4": "Nissan", "5N1": "Nissan", SJN: "Nissan", MNT: "Nissan",
  JH: "Honda", JHM: "Honda", "1HG": "Honda", "2HG": "Honda", "5J6": "Honda", SHH: "Honda",
  JM: "Mazda", JMZ: "Mazda", JS: "Suzuki", MA3: "Suzuki", JF: "Subaru", JA: "Mitsubishi", MMB: "Mitsubishi", JAA: "Isuzu", MPA: "Isuzu", JL: "Mitsubishi Fuso",
  KM: "Hyundai", KMH: "Hyundai", "5NP": "Hyundai", KN: "Kia", KNA: "Kia", KND: "Kia", KL: "Daewoo / GM Korea",
  WVW: "Volkswagen", WV1: "Volkswagen Commercial", WV2: "Volkswagen Commercial", WVG: "Volkswagen", "3VW": "Volkswagen",
  WBA: "BMW", WBS: "BMW M", WBY: "BMW i", WMW: "MINI", WDB: "Mercedes-Benz", WDD: "Mercedes-Benz", WDC: "Mercedes-Benz", W1K: "Mercedes-Benz", W1N: "Mercedes-Benz", WDF: "Mercedes-Benz Vans", W1V: "Mercedes-Benz Vans",
  WAU: "Audi", WUA: "Audi", WP0: "Porsche", WP1: "Porsche", WF0: "Ford Germany", W0L: "Opel", VF1: "Renault", VF3: "Peugeot", VF7: "Citroën", ZFA: "Fiat", ZAR: "Alfa Romeo", YV1: "Volvo", YS3: "Saab", TMB: "Škoda", VSS: "SEAT",
  SAL: "Land Rover", SAJ: "Jaguar", SCC: "Lotus",
  "1FA": "Ford", "1FT": "Ford", "1FM": "Ford", "3FA": "Ford", MAJ: "Ford", "1G1": "Chevrolet", "1GC": "Chevrolet", "1GN": "Chevrolet", "3GN": "Chevrolet", "1GT": "GMC", "1C4": "Chrysler / Jeep", "1C6": "Ram", "1J4": "Jeep", "5YJ": "Tesla", "7SA": "Tesla",
  LFV: "FAW-Volkswagen", LSV: "SAIC Volkswagen", LGB: "Dongfeng Nissan", LVS: "Changan Ford", LSG: "SAIC GM", LBV: "BMW Brilliance", LGW: "Great Wall", LB3: "Geely", LJD: "Dongfeng Yueda Kia", LVG: "GAC Toyota", LHG: "GAC Honda", LRW: "Tesla China", LGX: "BYD", LC0: "BYD", L6T: "Geely", LNB: "BAIC", LZW: "SAIC-GM-Wuling",
  MAL: "Hyundai India", MA1: "Mahindra", MAT: "Tata", MB8: "Suzuki India", MHR: "Honda Indonesia", MNB: "Ford Thailand", RL4: "Toyota Vietnam",
};
export function manufacturer(vin: string): string | null {
  return WMI[vin.slice(0, 3)] ?? WMI[vin.slice(0, 2)] ?? null;
}

const REGIONS: [RegExp, string][] = [
  [/^[A-C]/, "Africa"], [/^[H-K]/, "Asia"], [/^L/, "China"], [/^M/, "South / Southeast Asia"], [/^[N-R]/, "Asia"],
  [/^[S-Z]/, "Europe"], [/^[1-5]/, "North America"], [/^[6-7]/, "Oceania"], [/^[8-9]/, "South America"],
];
export function region(vin: string): string {
  return REGIONS.find(([r]) => r.test(vin))?.[1] ?? "Unknown";
}

export interface VinInfo {
  vin: string;
  valid: boolean;
  checkDigit: boolean;
  make: string | null;
  model: string | null;
  years: number[];
  year: number | null;
  trim: string | null;
  engine: string | null;
  body: string | null;
  origin: string;
  source: "online" | "offline";
}

/** Decode a VIN. Tries NHTSA vPIC (3 s timeout) and falls back to the offline decoder. Never throws. */
export async function decodeVin(raw: string): Promise<VinInfo> {
  const vin = normaliseVin(raw);
  const years = modelYears(vin);
  const base: VinInfo = {
    vin, valid: VIN_RE.test(vin), checkDigit: VIN_RE.test(vin) && checkDigitOk(vin), make: manufacturer(vin), model: null,
    years, year: years.length ? years[years.length - 1] : null, trim: null, engine: null, body: null, origin: region(vin), source: "offline",
  };
  if (!base.valid) return base;
  try {
    const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${vin}?format=json`, {
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 86400 },
    });
    if (!res.ok) return base;
    const r = (await res.json())?.Results?.[0] ?? {};
    const pick = (k: string) => (typeof r[k] === "string" && r[k].trim() && r[k] !== "Not Applicable" ? (r[k] as string).trim() : null);
    const make = pick("Make");
    const year = Number(pick("ModelYear")) || null;
    const disp = pick("DisplacementL");
    const cyl = pick("EngineCylinders");
    const fuel = pick("FuelTypePrimary");
    const engine = [disp ? `${Number(disp).toFixed(1)} L` : null, cyl ? `${cyl}-cyl` : null, pick("EngineModel"), fuel].filter(Boolean).join(" · ") || null;
    return {
      ...base,
      make: make ? titleCase(make) : base.make,
      model: pick("Model"),
      year: year ?? base.year,
      trim: pick("Trim") ?? pick("Series"),
      engine,
      body: pick("BodyClass"),
      source: make || pick("Model") ? "online" : "offline",
    };
  } catch {
    return base;
  }
}

function titleCase(s: string) {
  return s.length <= 4 ? s : s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace(/Bmw|Gmc|Mini/g, (m) => m.toUpperCase());
}
