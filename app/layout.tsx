import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { siteUrl } from "@/lib/notify";
import "./globals.css";

const head = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-head", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-mono", display: "swap" });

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
    <html lang="en" className={`${head.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
