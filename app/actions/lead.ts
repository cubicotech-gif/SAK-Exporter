"use server";
import { redirect } from "next/navigation";
import { createLead, getProduct } from "@/lib/db";
import { notifyNewLead } from "@/lib/notify";
import type { Lead } from "@/lib/types";

export interface FormState { error?: string }

const s = (f: FormData, k: string, max = 500) => String(f.get(k) ?? "").trim().slice(0, max);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function submitLead(_: FormState, f: FormData): Promise<FormState> {
  if (s(f, "website")) redirect("/thank-you"); // honeypot: bots fill this hidden field
  const name = s(f, "name", 120);
  const email = s(f, "email", 160);
  const phone = s(f, "phone", 40);
  const country = s(f, "country", 80);
  if (!name || !email || !country) return { error: "Please fill in your name, email and country." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "That email address doesn't look right." };
  if (!phone) return { error: "Please add a phone / WhatsApp number so our team can reach you." };

  const productId = s(f, "product_id", 80);
  const product = productId ? await getProduct(productId) : null;
  const rawType = s(f, "type");
  const type: Lead["type"] = rawType === "order" && product ? "order" : rawType === "part_request" ? "part_request" : "inquiry";

  // Structured extras: price quote from the calculator, and part-finder details.
  const lines = [
    s(f, "vin", 40) && `VIN: ${s(f, "vin", 40).toUpperCase()}`,
    s(f, "part_no", 80) && `Part number: ${s(f, "part_no", 80).toUpperCase()}`,
    s(f, "vehicle", 160) && `Vehicle: ${s(f, "vehicle", 160)}`,
    s(f, "quote", 600) && `Quote: ${s(f, "quote", 600)}`,
  ].filter(Boolean);
  if (type === "part_request" && !s(f, "vin") && !s(f, "part_no") && !s(f, "vehicle") && !s(f, "message")) {
    return { error: "Please give us your VIN, a part number, or the vehicle and part you need." };
  }

  let lead: Lead;
  try {
    lead = await createLead({
      type,
      product_id: product && UUID.test(product.id) ? product.id : null,
      product_title: product?.title ?? "",
      name, email, phone, country,
      company: s(f, "company", 160),
      port: s(f, "port", 160),
      quantity: Math.min(Math.max(parseInt(s(f, "quantity", 4)) || 1, 1), 999),
      message: [...lines, s(f, "message", 2000)].filter(Boolean).join("\n"),
    });
  } catch (e) {
    console.error("[lead] could not save:", e);
    return { error: "Sorry — we couldn't save your request just now. Please try again in a minute, or message us on WhatsApp." };
  }
  await notifyNewLead(lead);
  redirect(`/thank-you?ref=${encodeURIComponent(lead.ref)}&t=${type}`);
}
