"use client";
import Cart from "@/components/cart/cart";
import { products } from "@/data/products";

function Products() {
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        {products.map((product) => (
          <Cart key={product.id} {...product} />
        ))}
      </div>
    </>
  );
}

export default Products;
