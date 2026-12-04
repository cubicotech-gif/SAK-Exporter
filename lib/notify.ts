import type { Lead } from "./types";

/**
 * Optional e-mail alert for every new order / enquiry, sent with Resend (https://resend.com).
 * Set RESEND_API_KEY and NOTIFY_EMAIL (comma-separated for several people) to turn it on.
 * NOTIFY_FROM defaults to Resend's test sender; use an address on your own verified domain in production.
 * Failures are logged and never block the customer's submission.
 */
export async function notifyNewLead(l: Lead): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.NOTIFY_EMAIL || "").split(",").map((x) => x.trim()).filter(Boolean);
  if (!apiKey || to.length === 0) return;
  const site = siteUrl();
  const rows: [string, string][] = [
    ["Reference", l.ref],
    ["Type", l.type === "order" ? "Order request" : "Enquiry"],
    ["Machine", l.product_title || "General enquiry"],
    ["Quantity", String(l.quantity)],
    ["Name", l.name],
    ["Company", l.company || "—"],
    ["Email", l.email],
    ["Phone / WhatsApp", l.phone],
    ["Country", l.country],
    ["Destination port", l.port || "—"],
    ["Message", l.message || "—"],
  ];
  const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const html =
    `<h2 style="font-family:sans-serif">New ${l.type === "order" ? "order request" : "enquiry"} · ${esc(l.ref)}</h2>` +
    `<table style="font-family:sans-serif;border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#667;vertical-align:top">${k}</td><td style="padding:6px 12px;white-space:pre-line">${esc(v)}</td></tr>`)
      .join("")}</table>` +
    `<p style="font-family:sans-serif"><a href="${site}/admin/leads/${encodeURIComponent(l.id)}">Open in admin →</a></p>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM || "SAK Exporters <onboarding@resend.dev>",
        to,
        reply_to: l.email,
        subject: `${l.type === "order" ? "🟠 New order" : "New enquiry"} ${l.ref} — ${l.product_title || l.country}`,
        html,
      }),
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) console.error("[notify] Resend responded", res.status, await res.text().catch(() => ""));
  } catch (e) {
    console.error("[notify] could not send lead alert:", e);
  }
}

/** NEXT_PUBLIC_SITE_URL, tolerant of a missing scheme or trailing slash. */
export function siteUrl(): string {
  let v = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/+$/, "");
  if (!v) v = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || "localhost:3000";
  if (!/^https?:\/\//i.test(v)) v = (v.startsWith("localhost") ? "http://" : "https://") + v;
  try { return new URL(v).origin; } catch { return "http://localhost:3000"; }
}
