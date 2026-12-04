import crypto from "node:crypto";
import { revalidateTag, unstable_cache } from "next/cache";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_SETTINGS, SEED_LEADS, SEED_PRODUCTS } from "./seed";
import type { Lead, LeadStatus, Product, Settings } from "./types";

/**
 * Data layer.
 * - With SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY set, everything is stored in Supabase.
 * - Without them, the site runs on an in-memory demo store (resets on restart).
 * - Public READS never crash the site: if Supabase is misconfigured or the tables are missing,
 *   the error is logged and demo data is shown instead. The admin dashboard shows the real error.
 * All access is server-side only; the service-role key never reaches the browser.
 */

const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
export const usingSupabase = Boolean(url && key);

let _sb: SupabaseClient | null = null;
function sb(): SupabaseClient {
  if (!_sb) _sb = createClient(url, key, { auth: { persistSession: false } });
  return _sb;
}

// ---------- in-memory demo store ----------
type Mem = { products: Product[]; leads: Lead[]; settings: Settings };
const g = globalThis as unknown as { __sak?: Mem; __sakDbError?: string | null; __sakDownUntil?: number };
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

class DbError extends Error {
  code?: string;
  constructor(e: { message: string; code?: string }) { super(e.message); this.code = e.code; }
}
function fail(e: { message: string; code?: string } | null): void {
  if (e) throw new DbError(e);
}

const DB_TIMEOUT_MS = 2500;
const DOWN_FOR_MS = 60_000;

/** Reject if the database hasn't answered in time, so a slow or unreachable database can't hold pages up. */
function withTimeout<T>(p: PromiseLike<T>, ms = DB_TIMEOUT_MS): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(`Database did not answer within ${ms / 1000}s`)), ms);
    Promise.resolve(p).then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
  });
}

/**
 * Run a Supabase read; on any failure log it, remember it for the admin, and use the fallback.
 * After a failure, skip the database for a minute so every page doesn't wait for the same timeout again.
 */
async function safeRead<T>(label: string, run: () => Promise<T>, fallback: () => T): Promise<T> {
  if ((g.__sakDownUntil ?? 0) > Date.now()) return fallback();
  try {
    const out = await withTimeout(run());
    g.__sakDbError = null;
    return out;
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    g.__sakDbError = msg;
    g.__sakDownUntil = Date.now() + DOWN_FOR_MS;
    console.error(`[db] ${label} failed, showing demo data instead:`, msg);
    return fallback();
  }
}

/** Public reads are cached for 60 s and refreshed straight away whenever the admin saves. Errors are never cached. */
const TAG_PRODUCTS = "products";
const TAG_SETTINGS = "settings";
const cached = <A extends unknown[], R>(fn: (...a: A) => Promise<R>, key: string, tag: string) =>
  unstable_cache(fn, [key], { revalidate: 60, tags: [tag] });
function bust(tag: string) {
  try { revalidateTag(tag); } catch { /* outside a request (e.g. scripts) — nothing cached to clear */ }
}

/** Live check used by the admin dashboard. Returns null when the database is healthy. */
export async function dbProblem(): Promise<string | null> {
  if (!usingSupabase) return null;
  try {
    const r1 = await withTimeout(sb().from("products").select("id", { head: true, count: "exact" }), 5000);
    fail(r1.error);
    const r2 = await withTimeout(sb().from("leads").select("id", { head: true, count: "exact" }), 5000);
    fail(r2.error);
    g.__sakDownUntil = 0;
    return null;
  } catch (e) {
    return e instanceof Error ? e.message : String(e);
  }
}

// ---------- products ----------
const byNewest = <T extends { created_at: string }>(a: T, b: T) => b.created_at.localeCompare(a.created_at);

const readProducts = cached(async (): Promise<Product[]> => {
  const { data, error } = await sb().from("products").select("*").order("created_at", { ascending: false });
  fail(error);
  return (data ?? []) as Product[];
}, "products:all", TAG_PRODUCTS);

export async function listProducts(): Promise<Product[]> {
  const demo = () => [...mem().products].sort(byNewest);
  if (!usingSupabase) return demo();
  return safeRead("listProducts", readProducts, demo);
}

const readProductBySlug = cached(async (slug: string): Promise<Product | null> => {
  const { data, error } = await sb().from("products").select("*").eq("slug", slug).maybeSingle();
  fail(error);
  return (data as Product) ?? null;
}, "products:slug", TAG_PRODUCTS);

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const demo = () => mem().products.find((p) => p.slug === slug) ?? null;
  if (!usingSupabase) return demo();
  return safeRead("getProductBySlug", () => readProductBySlug(slug), demo);
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getProduct(id: string): Promise<Product | null> {
  const demo = () => mem().products.find((p) => p.id === id) ?? null;
  if (!usingSupabase) return demo();
  if (!UUID.test(id)) return demo(); // demo ids only appear when the database is unreachable
  return safeRead("getProduct", async () => {
    const { data, error } = await sb().from("products").select("*").eq("id", id).maybeSingle();
    fail(error);
    return (data as Product) ?? null;
  }, demo);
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
  const { data, error } = id
    ? await sb().from("products").update(row).eq("id", id).select().single()
    : await sb().from("products").insert(row).select().single();
  fail(error);
  bust(TAG_PRODUCTS);
  return data as Product;
}

export async function deleteProduct(id: string): Promise<void> {
  if (!usingSupabase) { mem().products = mem().products.filter((p) => p.id !== id); return; }
  fail((await sb().from("products").delete().eq("id", id)).error);
  bust(TAG_PRODUCTS);
}

export async function uploadImage(file: File): Promise<string | null> {
  if (!usingSupabase) return null;
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
  const { error } = await sb().storage.from("machines").upload(path, Buffer.from(await file.arrayBuffer()), { contentType: file.type || "image/jpeg" });
  fail(error);
  return sb().storage.from("machines").getPublicUrl(path).data.publicUrl;
}

// ---------- leads / orders ----------
export async function listLeads(): Promise<Lead[]> {
  const demo = () => [...mem().leads].sort(byNewest);
  if (!usingSupabase) return demo();
  return safeRead("listLeads", async () => {
    const { data, error } = await sb().from("leads").select("*").order("created_at", { ascending: false });
    fail(error);
    return (data ?? []) as Lead[];
  }, () => []);
}

export async function getLead(id: string): Promise<Lead | null> {
  if (!usingSupabase) return mem().leads.find((l) => l.id === id) ?? null;
  if (!UUID.test(id)) return null;
  return safeRead("getLead", async () => {
    const { data, error } = await sb().from("leads").select("*").eq("id", id).maybeSingle();
    fail(error);
    return (data as Lead) ?? null;
  }, () => null);
}

/** e.g. SAK-2612-7KQ4XM — 6 random chars from a 31-symbol alphabet (~887 million per month). */
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
export function newRef(): string {
  const d = new Date();
  const bytes = crypto.randomBytes(6);
  let tail = "";
  for (const b of bytes) tail += ALPHABET[b % ALPHABET.length];
  return `SAK-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}-${tail}`;
}

export async function createLead(input: Omit<Lead, "id" | "ref" | "status" | "notes" | "created_at">): Promise<Lead> {
  const base = () => ({ ...input, ref: newRef(), status: "new" as LeadStatus, notes: [], created_at: new Date().toISOString() });
  if (!usingSupabase) {
    const l: Lead = { ...base(), id: `lead-${Date.now()}` };
    mem().leads.unshift(l);
    return l;
  }
  // Retry on the (very unlikely) chance of a duplicate reference.
  for (let attempt = 0; ; attempt++) {
    const { data, error } = await sb().from("leads").insert(base()).select().single();
    if (!error) return data as Lead;
    if (error.code !== "23505" || attempt >= 3) fail(error);
  }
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
const readSettings = cached(async (): Promise<Settings> => {
  const { data, error } = await sb().from("settings").select("data").eq("id", 1).maybeSingle();
  fail(error);
  return { ...DEFAULT_SETTINGS, ...((data?.data as Partial<Settings>) ?? {}) };
}, "settings", TAG_SETTINGS);

export async function getSettings(): Promise<Settings> {
  if (!usingSupabase) return { ...mem().settings };
  return safeRead("getSettings", readSettings, () => ({ ...DEFAULT_SETTINGS }));
}

export async function saveSettings(s: Settings): Promise<void> {
  if (!usingSupabase) { mem().settings = s; return; }
  fail((await sb().from("settings").upsert({ id: 1, data: s })).error);
  bust(TAG_SETTINGS);
}

// ---------- demo import ----------
export async function importDemoData(): Promise<void> {
  if (!usingSupabase) return;
  const { data: existing, error } = await sb().from("products").select("slug");
  fail(error);
  const have = new Set((existing ?? []).map((p: { slug: string }) => p.slug));
  const rows = SEED_PRODUCTS.filter((p) => !have.has(p.slug));
  if (rows.length) fail((await sb().from("products").insert(rows)).error);
  bust(TAG_PRODUCTS);
  const { count, error: e2 } = await sb().from("leads").select("id", { head: true, count: "exact" });
  fail(e2);
  if (!count) fail((await sb().from("leads").insert(SEED_LEADS)).error);
}
