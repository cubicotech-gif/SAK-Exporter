import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import { siteUrl } from "@/lib/notify";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "SAK Exporters — Machinery, cars & auto parts shipped worldwide", template: "%s | SAK Exporters" },
  description:
    "Heavy machinery, used cars and auto parts sourced worldwide and shipped to your port. Search by VIN, part number or model, see the total price to your port, and order with a proforma invoice.",
  openGraph: { type: "website", siteName: "SAK Exporters" },
};

export const viewport: Viewport = { themeColor: "#0b1620" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
