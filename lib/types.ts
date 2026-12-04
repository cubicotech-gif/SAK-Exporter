export type ProductStatus = "available" | "reserved" | "sold";

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: string;
  brand: string;
  model: string;
  year: number | null;
  condition: "New" | "Used" | "Refurbished";
  hours: number | null;
  location: string; // ships from: city / port, any country
  price_usd: number | null; // price in USD; null = price on request
  price_note: string;
  description: string;
  terms: string; // per-machine terms (optional)
  specs: Record<string, string>;
  images: string[];
  status: ProductStatus;
  featured: boolean;
  created_at: string;
}

export const LEAD_STATUSES = [
  { key: "new", label: "New" },
  { key: "contacted", label: "Contacted" },
  { key: "quoted", label: "Quote sent" },
  { key: "awaiting_deposit", label: "Awaiting deposit" },
  { key: "deposit_paid", label: "Deposit paid" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number]["key"];

export interface LeadNote {
  at: string;
  text: string;
}

export interface Lead {
  id: string;
  ref: string;
  type: "order" | "inquiry" | "part_request";
  product_id: string | null;
  product_title: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  port: string; // destination port
  quantity: number;
  message: string;
  status: LeadStatus;
  notes: LeadNote[];
  created_at: string;
}

export interface Settings {
  company: string;
  tagline: string;
  phone: string;
  whatsapp: string; // digits only, with country code
  email: string;
  address: string;
  hours: string;
  hero_title: string;
  hero_sub: string;
  announcement: string;
  deposit_percent: number;
  payment_terms: string;
  /** One destination per line: Country | Port | car | suv/van | small machine | large machine | parts per kg | inspection required (yes/no) */
  freight_table: string;
  insurance_percent: number;
  inspection_fee: number;
  /** Days the buyer has to pay after the proforma invoice is issued. */
  payment_days: number;
  /** One sailing per line: Vessel | From | To | ETD (YYYY-MM-DD) | ETA (YYYY-MM-DD) */
  shipping_schedule: string;
  bank_details: string;
  /** Printed on proforma invoices only — never shown on the public site. */
  invoice_bank: string;
}

export type Division = "machinery" | "auto";

export const DIVISIONS: Record<Division, { label: string; short: string; href: string; blurb: string }> = {
  machinery: { label: "Heavy Machinery", short: "Machinery", href: "/machinery", blurb: "Excavators, loaders, dozers, trucks and cranes." },
  auto: { label: "Cars & Parts", short: "Cars & Parts", href: "/cars-and-parts", blurb: "Vehicles and genuine or aftermarket parts, sourced worldwide." },
};

export const MACHINERY_CATEGORIES = [
  "Excavators",
  "Wheel Loaders",
  "Bulldozers",
  "Dump Trucks",
  "Cranes",
  "Backhoe Loaders",
  "Skid Steer Loaders",
] as const;

export const VEHICLE_CATEGORIES = ["Cars", "SUVs & 4x4", "Pickups & Vans"] as const;
export const PART_CATEGORIES = [
  "Engines & Transmissions",
  "Brakes & Suspension",
  "Body & Lighting",
  "Electrical",
  "Filters & Service Parts",
] as const;
export const AUTO_CATEGORIES = [...VEHICLE_CATEGORIES, ...PART_CATEGORIES] as const;

export const CATEGORIES = [...MACHINERY_CATEGORIES, ...AUTO_CATEGORIES] as const;

export function divisionOf(category: string): Division {
  return (AUTO_CATEGORIES as readonly string[]).includes(category) ? "auto" : "machinery";
}
export function isPart(category: string): boolean {
  return (PART_CATEGORIES as readonly string[]).includes(category);
}
export function isVehicle(category: string): boolean {
  return (VEHICLE_CATEGORIES as readonly string[]).includes(category);
}
export function categoriesOf(d: Division): readonly string[] {
  return d === "auto" ? AUTO_CATEGORIES : MACHINERY_CATEGORIES;
}

/**
 * Structured details live in `specs` under these keys, so no database change is needed.
 * The admin form shows them as proper fields; the detail page shows them as a spec table.
 */
export const SPEC_PART_NO = "Part number";
export const SPEC_FITS = "Fits";
export const SPEC_ALT_NOS = "Cross-reference";

export const VEHICLE_FIELDS = [
  { key: "Mileage (km)", label: "Mileage (km)", type: "number" },
  { key: "Engine (cc)", label: "Engine size (cc)", type: "number" },
  { key: "Transmission", label: "Transmission", options: ["Automatic", "Manual", "CVT", "DCT"] },
  { key: "Fuel", label: "Fuel", options: ["Petrol", "Diesel", "Hybrid", "Electric", "LPG"] },
  { key: "Drive", label: "Drive", options: ["2WD", "4WD", "AWD"] },
  { key: "Steering", label: "Steering", options: ["Left", "Right"] },
  { key: "Seats", label: "Seats", type: "number" },
  { key: "Doors", label: "Doors", type: "number" },
  { key: "Exterior color", label: "Exterior colour" },
  { key: "Model code", label: "Model code" },
  { key: "Chassis no.", label: "Chassis / VIN no." },
  { key: "Registration", label: "First registration (YYYY/MM)" },
  { key: "Dimensions", label: "Dimensions (L×W×H mm)" },
  { key: "Weight (kg)", label: "Weight (kg)", type: "number" },
] as const;

export const PART_FIELDS = [
  { key: SPEC_PART_NO, label: "OEM part number" },
  { key: SPEC_ALT_NOS, label: "Cross-reference numbers (comma separated)" },
  { key: SPEC_FITS, label: "Fits (e.g. Toyota Hilux 2015–2024; Toyota Fortuner 2016–2023)" },
  { key: "Part condition", label: "Part condition", options: ["New – genuine OEM", "New – aftermarket", "Used – genuine", "Reconditioned"] },
  { key: "Brand / maker", label: "Manufacturer" },
  { key: "Weight (kg)", label: "Shipping weight (kg)", type: "number" },
  { key: "Quantity available", label: "Quantity available", type: "number" },
] as const;

export const FEATURES_KEY = "Features";
export const FEATURE_OPTIONS = [
  "Air conditioning", "Power steering", "Power windows", "ABS", "Airbags", "Navigation", "Reverse camera", "Leather seats",
  "Sunroof", "Alloy wheels", "Cruise control", "Keyless entry", "Push start", "Bluetooth", "Parking sensors", "Fog lights", "Tow bar", "Third-row seats",
] as const;

export const STRUCTURED_KEYS = new Set<string>([...VEHICLE_FIELDS.map((f) => f.key), ...PART_FIELDS.map((f) => f.key), FEATURES_KEY]);

export const BODY_LABEL: Record<string, string> = {
  Cars: "Sedans & hatchbacks", "SUVs & 4x4": "SUVs & 4x4", "Pickups & Vans": "Pickups & vans",
};
