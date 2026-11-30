"use client";

type Product = {
  id: string;
  name: string;
};

type ProductListProps = {
  products: Product[];
  onRemove: (productId: string) => void;
};

export default function ProductList({
  products,
  onRemove,
}: ProductListProps) {
  return (
    <div>
      <h2 className="text-xl font-semibold">
        Products ({products.length})
      </h2>

      {products.length === 0 ? (
        <p className="mt-3">No products added yet.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex items-center justify-between gap-4 rounded-lg border p-3"
            >
              <span>{product.name}</span>

              <button
                type="button"
                onClick={() => onRemove(product.id)}
                aria-label={`Remove ${product.name}`}
                className="text-sm font-medium text-red-700"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}