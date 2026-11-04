"use server";
import { redirect } from "next/navigation";
import { createLead, getProduct } from "@/lib/db";

export interface FormState { error?: string }

const s = (f: FormData, k: string, max = 500) => String(f.get(k) ?? "").trim().slice(0, max);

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
  const type = s(f, "type") === "order" && product ? "order" : "inquiry";
  const lead = await createLead({
    type,
    product_id: product && /^[0-9a-f-]{36}$/.test(product.id) ? product.id : null,
    product_title: product?.title ?? "",
    name, email, phone, country,
    company: s(f, "company", 160),
    port: s(f, "port", 160),
    quantity: Math.min(Math.max(parseInt(s(f, "quantity", 4)) || 1, 1), 999),
    message: s(f, "message", 2000),
  });
  redirect(`/thank-you?ref=${lead.ref}&t=${type}`);
}
