import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_SETTINGS, SEED_LEADS, SEED_PRODUCTS } from "./seed";
import type { Lead, LeadStatus, Product, Settings } from "./types";

/**
 * Data layer. With SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY set, everything is stored in Supabase.
 * Without them, the site runs on an in-memory demo store (resets on restart) so it works out of the box.
 * All access is server-side only; the service-role key never reaches the browser.
 */

const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const usingSupabase = Boolean(url && key);

let _sb: SupabaseClient | null = null;
function sb(): SupabaseClient {
  if (!_sb) _sb = createClient(url!, key!, { auth: { persistSession: false } });
  return _sb;
}

// ---------- in-memory demo store ----------
type Mem = { products: Product[]; leads: Lead[]; settings: Settings };
const g = globalThis as unknown as { __sak?: Mem };
function mem(): Mem {
  if (!g.__sak) {
    g.__sak = {
      products: SEED_PRODUCTS.map((p, i) => ({ ...p, id: `demo-${i + 1}`, created_at: new Date(Date.now() - i * 86400000).toISOString() })),
      leads: SEED_LEADS.map((l, i) => ({ ...l, id: `lead-${i + 1}` })),
      settings: { ...DEFAULT_SETTINGS },
    };
  }
  return g.__sak;
}

function fail(e: { message: string } | null): void {
  if (e) throw new Error(e.message);
}

// ---------- products ----------
export async function listProducts(): Promise<Product[]> {
  if (!usingSupabase) return [...mem().products].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const { data, error } = await sb().from("products").select("*").order("created_at", { ascending: false });
  fail(error);
  return (data ?? []) as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!usingSupabase) return mem().products.find((p) => p.slug === slug) ?? null;
  const { data, error } = await sb().from("products").select("*").eq("slug", slug).maybeSingle();
  fail(error);
  return (data as Product) ?? null;
}

export async function getProduct(id: string): Promise<Product | null> {
  if (!usingSupabase) return mem().products.find((p) => p.id === id) ?? null;
  const { data, error } = await sb().from("products").select("*").eq("id", id).maybeSingle();
  fail(error);
  return (data as Product) ?? null;
}

export async function saveProduct(input: Omit<Product, "id" | "created_at"> & { id?: string }): Promise<Product> {
  if (!usingSupabase) {
    const m = mem();
    if (input.id) {
      const i = m.products.findIndex((p) => p.id === input.id);
      if (i >= 0) { m.products[i] = { ...m.products[i], ...input, id: input.id } as Product; return m.products[i]; }
    }
    const p: Product = { ...input, id: `demo-${Date.now()}`, created_at: new Date().toISOString() };
    m.products.unshift(p);
    return p;
  }
  const { id, ...row } = input;
  if (id) {
    const { data, error } = await sb().from("products").update(row).eq("id", id).select().single();
    fail(error);
    return data as Product;
  }
  const { data, error } = await sb().from("products").insert(row).select().single();
  fail(error);
  return data as Product;
}

export async function deleteProduct(id: string): Promise<void> {
  if (!usingSupabase) { mem().products = mem().products.filter((p) => p.id !== id); return; }
  fail((await sb().from("products").delete().eq("id", id)).error);
}

export async function uploadImage(file: File): Promise<string | null> {
  if (!usingSupabase) return null;
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb().storage.from("machines").upload(path, Buffer.from(await file.arrayBuffer()), { contentType: file.type || "image/jpeg" });
  fail(error);
  return sb().storage.from("machines").getPublicUrl(path).data.publicUrl;
}

// ---------- leads / orders ----------
export async function listLeads(): Promise<Lead[]> {
  if (!usingSupabase) return [...mem().leads].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const { data, error } = await sb().from("leads").select("*").order("created_at", { ascending: false });
  fail(error);
  return (data ?? []) as Lead[];
}

export async function getLead(id: string): Promise<Lead | null> {
  if (!usingSupabase) return mem().leads.find((l) => l.id === id) ?? null;
  const { data, error } = await sb().from("leads").select("*").eq("id", id).maybeSingle();
  fail(error);
  return (data as Lead) ?? null;
}

export function newRef(): string {
  const d = new Date();
  return `SAK-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export async function createLead(input: Omit<Lead, "id" | "ref" | "status" | "notes" | "created_at">): Promise<Lead> {
  const base = { ...input, ref: newRef(), status: "new" as LeadStatus, notes: [], created_at: new Date().toISOString() };
  if (!usingSupabase) {
    const l: Lead = { ...base, id: `lead-${Date.now()}` };
    mem().leads.unshift(l);
    return l;
  }
  const { data, error } = await sb().from("leads").insert(base).select().single();
  fail(error);
  return data as Lead;
}

export async function updateLead(id: string, patch: Partial<Pick<Lead, "status" | "notes">>): Promise<void> {
  if (!usingSupabase) {
    const l = mem().leads.find((x) => x.id === id);
    if (l) Object.assign(l, patch);
    return;
  }
  fail((await sb().from("leads").update(patch).eq("id", id)).error);
}

export async function deleteLead(id: string): Promise<void> {
  if (!usingSupabase) { mem().leads = mem().leads.filter((l) => l.id !== id); return; }
  fail((await sb().from("leads").delete().eq("id", id)).error);
}

// ---------- settings ----------
export async function getSettings(): Promise<Settings> {
  if (!usingSupabase) return { ...mem().settings };
  try {
    const { data } = await sb().from("settings").select("data").eq("id", 1).maybeSingle();
    return { ...DEFAULT_SETTINGS, ...((data?.data as Partial<Settings>) ?? {}) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(s: Settings): Promise<void> {
  if (!usingSupabase) { mem().settings = s; return; }
  fail((await sb().from("settings").upsert({ id: 1, data: s })).error);
}

// ---------- demo import ----------
export async function importDemoData(): Promise<void> {
  if (!usingSupabase) return;
  const existing = await listProducts();
  const have = new Set(existing.map((p) => p.slug));
  const rows = SEED_PRODUCTS.filter((p) => !have.has(p.slug));
  if (rows.length) fail((await sb().from("products").insert(rows)).error);
  if ((await listLeads()).length === 0) {
    fail((await sb().from("leads").insert(SEED_LEADS)).error);
  }
}
