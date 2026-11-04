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
  location: string; // loading port / city in China
  price_usd: number | null; // FOB price; null = price on request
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
  type: "order" | "inquiry";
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
}

export const CATEGORIES = [
  "Excavators",
  "Wheel Loaders",
  "Bulldozers",
  "Dump Trucks",
  "Cranes",
  "Backhoe Loaders",
  "Skid Steer Loaders",
] as const;
