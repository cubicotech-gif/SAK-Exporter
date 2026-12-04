import type { MetadataRoute } from "next";
import { listProducts } from "@/lib/db";
import { siteUrl } from "@/lib/notify";

export const dynamic = "force-dynamic"; // include machines added after the last deploy

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const pages = ["", "/machinery", "/cars", "/parts", "/parts-finder", "/shipping-schedule", "/inventory", "/how-it-works", "/about", "/contact", "/terms", "/privacy", "/payment-and-refunds", "/cookies"];
  const products = await listProducts().catch(() => []);
  return [
    ...pages.map((p) => ({ url: base + p, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.6 })),
    ...products.map((p) => ({ url: `${base}/inventory/${p.slug}`, lastModified: p.created_at, priority: 0.8 })),
  ];
}
