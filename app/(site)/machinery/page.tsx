import type { Metadata } from "next";
import ListingView from "@/components/ListingView";

export const metadata: Metadata = { title: "Heavy machinery", description: "Excavators, loaders, dozers, dump trucks and cranes from China and beyond — FOB prices, shipped to your port." };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  return <ListingView scope="machinery" sp={await searchParams} intro="Excavators, loaders, dozers, dump trucks and cranes from China and beyond — FOB prices, shipped to your port." />;
}
