import { notFound } from "next/navigation";
import ProductForm from "@/components/ProductForm";
import { getProduct } from "@/lib/db";

export default async function EditProduct({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ err?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const p = await getProduct(id);
  if (!p) notFound();
  return (<><h1>Edit machine</h1><ProductForm p={p} error={!!sp.err} /></>);
}
