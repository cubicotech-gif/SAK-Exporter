import type { Metadata } from "next";
import ListingView from "@/components/ListingView";

export const metadata: Metadata = { title: "Auto parts", description: "Genuine and aftermarket parts from Japan, UAE, Korea, Germany and China. Search by part number, VIN or vehicle." };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  return <ListingView scope="parts" sp={await searchParams} intro="Genuine and aftermarket parts from Japan, UAE, Korea, Germany and China. Search by part number, VIN or vehicle." />;
}
