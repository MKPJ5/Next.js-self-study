import { Suspense } from "react";
import { products } from "@/data/products";
import CartProp from "@/types/types";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <Product params={params} />
    </Suspense>
  );
}

async function Product({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const filteredData: CartProp[] = products.filter((product) => product.id === id);
  const selectedItem: CartProp = filteredData[0];

  if (!selectedItem) {
    return <p>Product not found</p>;
  }

  return (
    <div className="flex flex-col items-center">
      <div className="max-w-3xl bg-gray-300 p-8 text-black">
        <p>{selectedItem.product_brand}</p>
        <h2>{selectedItem.product_name}</h2>
        <p>{selectedItem.product_description}</p>
      </div>
    </div>
  );
}
