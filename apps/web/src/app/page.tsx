
import BackendStatus from "@/components/BackendStatus";
import ApiProducts from "@/components/ApiProducts";
const modules = [
  {
    name: "Products",
    description: "Manage the products your business stocks.",
  },
  {
    name: "Goods Receipts",
    description: "Receive devices and record their serial numbers.",
  },
  {
    name: "Stock",
    description: "View quantities and trace individual devices.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <header className="border-b border-slate-200 pb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            StockFlow
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            My StockFlow workspace
          </h1>

          <p className="mt-3 text-slate-600">
            Track products, receive stock, and follow every device.
          </p>
        </header>

        <section
          aria-label="Planned modules"
          className="mt-8 grid gap-5 md:grid-cols-3"
        >
          {modules.map((module) => (
            <article
              key={module.name}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <span className="text-xs font-medium text-slate-500">
                Coming soon
              </span>

              <h2 className="mt-3 text-xl font-semibold">
                {module.name}
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {module.description}
              </p>
            </article>
          ))}
        </section>

        <BackendStatus />
        <ApiProducts />
      </div>
    </main>
  );
}