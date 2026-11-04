import ProductForm from "@/components/ProductForm";

export default async function NewProduct({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const sp = await searchParams;
  return (<><h1>Add machine</h1><ProductForm error={!!sp.err} /></>);
}
