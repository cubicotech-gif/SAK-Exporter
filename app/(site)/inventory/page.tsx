import type { Metadata } from "next";
import ListingView from "@/components/ListingView";

export const metadata: Metadata = { title: "All stock", description: "Machinery, vehicles and auto parts in stock, with FOB prices and total price to your port." };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  // Old links used ?category=
  if (sp.category && !sp.cat) { sp.cat = sp.category; delete sp.category; }
  return <ListingView scope="all" sp={sp} />;
}
