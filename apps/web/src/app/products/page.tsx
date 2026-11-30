import Link from "next/link";
import ProductNamePractice from "@/components/ProductNamePractice";
export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <Link href="/" className="text-teal-700 underline">
        Back to workspace
      </Link>

      <h1 className="mt-6 text-3xl font-bold">Products</h1>

      <p className="mt-3">
        This page will manage our product catalogue.
      </p>
      <ProductNamePractice/>
    </main>
  );
}