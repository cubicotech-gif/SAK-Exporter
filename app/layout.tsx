import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { siteUrl } from "@/lib/notify";
import "./globals.css";

const head = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-head", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-mono", display: "swap" });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "SAK Exporters — Construction machinery shipped from China", template: "%s | SAK Exporters" },
  description:
    "Excavators, wheel loaders, bulldozers, dump trucks and cranes shipped from China to your port. Real FOB prices, inspection video before you pay the balance, and full export paperwork.",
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
