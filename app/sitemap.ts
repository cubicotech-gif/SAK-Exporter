import type { MetadataRoute } from "next";
import { listProducts } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const pages = ["", "/inventory", "/how-it-works", "/about", "/contact", "/terms", "/privacy", "/payment-and-refunds", "/cookies"];
  const products = await listProducts().catch(() => []);
  return [...pages.map((p) => ({ url: base + p })), ...products.map((p) => ({ url: `${base}/inventory/${p.slug}` }))];
}
