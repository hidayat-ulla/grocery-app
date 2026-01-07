import React from "react";
import ProductCard from "../components/ProductCard";

export default function Home({ products, addToCart }) {
  return (
    <div className="products">
      {products.map((prod) => (
        <ProductCard key={prod.id} product={prod} addToCart={addToCart} />
      ))}
    </div>
  );
}
