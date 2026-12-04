import type { Metadata } from "next";
import ListingView from "@/components/ListingView";

export const metadata: Metadata = { title: "Cars, SUVs & vans", description: "Japanese, Korean, European and Gulf-spec vehicles. Right- and left-hand drive. FOB prices with total price to your port." };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  return <ListingView scope="cars" sp={await searchParams} intro="Japanese, Korean, European and Gulf-spec vehicles. Right- and left-hand drive. FOB prices with total price to your port." />;
}
