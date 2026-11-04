import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const head = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-head", display: "swap" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "SAK Exporters — Construction machinery from China", template: "%s | SAK Exporters" },
  description:
    "Buy excavators, wheel loaders, bulldozers, dump trucks and cranes direct from China. Transparent FOB prices, inspection reports, and shipping to your port worldwide.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
