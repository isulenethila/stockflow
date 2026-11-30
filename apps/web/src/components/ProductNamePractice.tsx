"use client";

import { useState, type FormEvent } from "react";
import ProductList from "./ProductList";
type Product = {
  id: string;
  name: string;
};

export default function ProductNamePractice() {
  const [productName, setProductName] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = productName.trim();

    if (!name) {
      setError("Enter a product name.");
      return;
    }

    const newProduct: Product = {
      id: crypto.randomUUID(),
      name,
    };

    setProducts((current) => [...current, newProduct]);
    setProductName("");
    setError("");
  }

  function handleRemove(productId: string) {
  setProducts((current) =>
    current.filter((product) => product.id !== productId)
  );
}

  return (
    <section className="mt-6 space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label htmlFor="product-name" className="block font-medium">
          Product name
        </label>

        <input
          id="product-name"
          type="text"
          value={productName}
          onChange={(event) => setProductName(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "product-error" : undefined}
          className="w-full rounded-lg border border-slate-300 p-3"
        />

        {error && (
          <p id="product-error" role="alert" className="text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="rounded-lg bg-teal-700 px-5 py-3 text-white"
        >
          Add product
        </button>
      </form>

     <ProductList products={products} onRemove={handleRemove} />
    </section>
  );
}
