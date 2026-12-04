"use server";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { endSession, loginEnabled, requireAdmin, startSession } from "@/lib/auth";
import { deleteLead, deleteProduct, getLead, getProduct, importDemoData, saveProduct, saveSettings, updateLead, uploadImage, getSettings } from "@/lib/db";
import { slugify } from "@/lib/format";
import { LEAD_STATUSES, type LeadStatus, type Product } from "@/lib/types";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const n = (f: FormData, k: string): number | null => {
  const v = s(f, k).replace(/[, ]/g, "");
  return v === "" || isNaN(Number(v)) ? null : Number(v);
};
const refresh = () => revalidatePath("/", "layout");

// Best-effort brute-force guard: 8 wrong passwords per IP per 15 minutes (per server instance).
const attempts = new Map<string, { n: number; until: number }>();
const WINDOW = 15 * 60 * 1000;

export async function login(_: { error?: string }, f: FormData) {
  if (!loginEnabled()) return { error: "Admin login is not set up. Add the ADMIN_PASSWORD environment variable and redeploy." };
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "local";
  const now = Date.now();
  const a = attempts.get(ip);
  if (a && a.until > now && a.n >= 8) return { error: "Too many attempts. Wait 15 minutes and try again." };
  const ok = await startSession(s(f, "password"));
  if (!ok) {
    const cur = a && a.until > now ? a : { n: 0, until: now + WINDOW };
    cur.n++;
    attempts.set(ip, cur);
    await new Promise((r) => setTimeout(r, 700)); // slow down guessing
    return { error: "Wrong password." };
  }
  attempts.delete(ip);
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function saveProductAction(f: FormData) {
  await requireAdmin();
  const id = s(f, "id") || undefined;
  const title = s(f, "title").slice(0, 160);
  if (!title) redirect(id ? `/admin/products/${id}?err=title` : "/admin/products/new?err=title");

  const specs: Record<string, string> = {};
  for (const line of s(f, "specs").split("\n")) {
    const i = line.indexOf(":");
    if (i > 0 && line.slice(i + 1).trim()) specs[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const images = s(f, "images").split("\n").map((x) => x.trim()).filter(Boolean);
  for (const file of f.getAll("files")) {
    if (file instanceof File && file.size > 0 && file.type.startsWith("image/")) {
      const url = await uploadImage(file);
      if (url) images.push(url);
    }
  }
  const existing = id ? await getProduct(id) : null;
  const status = (["available", "reserved", "sold"].includes(s(f, "status")) ? s(f, "status") : "available") as Product["status"];
  const saved = await saveProduct({
    id,
    slug: existing?.slug ?? `${slugify(title)}-${Math.random().toString(36).slice(2, 6)}`,
    title,
    category: s(f, "category") || "Excavators",
    brand: s(f, "brand"),
    model: s(f, "model"),
    year: n(f, "year"),
    condition: (["New", "Used", "Refurbished"].includes(s(f, "condition")) ? s(f, "condition") : "Used") as Product["condition"],
    hours: n(f, "hours"),
    location: s(f, "location"),
    price_usd: n(f, "price_usd"),
    price_note: s(f, "price_note"),
    description: s(f, "description"),
    terms: s(f, "terms"),
    specs, images, status,
    featured: f.get("featured") === "on",
  });
  refresh();
  redirect(`/admin/products?saved=${encodeURIComponent(saved.title)}`);
}

export async function deleteProductAction(f: FormData) {
  await requireAdmin();
  await deleteProduct(s(f, "id"));
  refresh();
  redirect("/admin/products?deleted=1");
}

export async function setProductStatus(f: FormData) {
  await requireAdmin();
  const p = await getProduct(s(f, "id"));
  const status = s(f, "status");
  if (p && ["available", "reserved", "sold"].includes(status)) {
    const { id, created_at: _c, ...rest } = p;
    await saveProduct({ ...rest, id, status: status as Product["status"] });
  }
  refresh();
  redirect("/admin/products");
}

export async function updateLeadStatus(f: FormData) {
  await requireAdmin();
  const status = s(f, "status") as LeadStatus;
  if (LEAD_STATUSES.some((x) => x.key === status)) await updateLead(s(f, "id"), { status });
  revalidatePath("/admin", "layout");
  redirect(`/admin/leads/${s(f, "id")}`);
}

export async function addLeadNote(f: FormData) {
  await requireAdmin();
  const lead = await getLead(s(f, "id"));
  const text = s(f, "text");
  if (lead && text) await updateLead(lead.id, { notes: [...lead.notes, { at: new Date().toISOString(), text }] });
  revalidatePath("/admin", "layout");
  redirect(`/admin/leads/${s(f, "id")}`);
}

export async function deleteLeadAction(f: FormData) {
  await requireAdmin();
  await deleteLead(s(f, "id"));
  revalidatePath("/admin", "layout");
  redirect("/admin/leads");
}

export async function saveSettingsAction(f: FormData) {
  await requireAdmin();
  const cur = await getSettings();
  await saveSettings({
    ...cur,
    company: s(f, "company") || cur.company,
    tagline: s(f, "tagline"),
    phone: s(f, "phone"),
    whatsapp: s(f, "whatsapp").replace(/\D/g, ""),
    email: s(f, "email"),
    address: s(f, "address"),
    hours: s(f, "hours"),
    hero_title: s(f, "hero_title"),
    hero_sub: s(f, "hero_sub"),
    announcement: s(f, "announcement"),
    deposit_percent: Math.min(Math.max(n(f, "deposit_percent") ?? 50, 1), 100),
    payment_terms: s(f, "payment_terms"),
  });
  refresh();
  redirect("/admin/content?saved=1");
}

export async function importDemoAction() {
  await requireAdmin();
  await importDemoData();
  refresh();
  redirect("/admin?imported=1");
}
