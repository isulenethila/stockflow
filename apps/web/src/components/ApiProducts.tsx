"use client";

import { useState } from "react";

type Product = {
  id: string;
  name: string;
};

export default function ApiProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  async function loadProducts() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:4100/api/v1/products"
      );

      if (!response.ok) {
        throw new Error(`Request failed: HTTP ${response.status}`);
      }

      const body: { data: Product[] } = await response.json();

      setProducts(body.data);
      setLoaded(true);
    } catch {
      setError("Could not load products. Check that the API is running.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold">Products from the API</h2>

      <button
        type="button"
        onClick={loadProducts}
        disabled={loading}
        className="rounded-lg bg-teal-700 px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Loading..." : "Load products"}
      </button>

      {error && <p role="alert">{error}</p>}

      {loaded && products.length === 0 && <p>No products found.</p>}

      <ul className="space-y-2">
        {products.map((product) => (
          <li key={product.id} className="rounded-lg border p-3">
            {product.name}
          </li>
        ))}
      </ul>
    </section>
  );
}