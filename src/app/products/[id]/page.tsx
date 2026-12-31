import { Suspense } from "react";
import { products } from "@/data/products";
import ProductProp, { paramType } from "@/types/types";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

async function getProduct(id: string) {
  const extracted_product: ProductProp = products.filter((p) => p.id === id)[0];
  return extracted_product;
}

export async function generateMetadata({ params }: paramType): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return { title: "Product not found!" };
  }

  return {
    title: product.product_name,
    description: product.product_description,
    openGraph: {
      title: product.product_name,
      description: product.product_description,
      images: [product.product_brand],
    },
  };
}

export default function Page({ params }: paramType) {
  return (
    <Suspense fallback={<p className="text-3xl text-black">component is loading...</p>}>
      <Product params={params} />
    </Suspense>
  );
}

async function Product({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "999") {
    notFound();
  }
  const filteredData: ProductProp[] = products.filter((product) => product.id === id);
  const selectedItem: ProductProp = filteredData[0];

  if (!selectedItem) {
    return notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: selectedItem.product_name,
    description: selectedItem.product_description,
    brand: {
      "@type": "Brand",
      name: selectedItem.product_brand,
    },
  };

  return (
    <div className="flex flex-col items-center">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-3xl bg-gray-300 p-8 text-black">
        <p>{selectedItem.product_brand}</p>
        <h2>{selectedItem.product_name}</h2>
        <p>{selectedItem.product_description}</p>
      </div>
    </div>
  );
}
