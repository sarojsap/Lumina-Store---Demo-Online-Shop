import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="space-y-10">
      <div className="rounded-4xl bg-linear-to-r from-slate-900 via-slate-800 to-slate-700 text-white p-10 shadow-xl">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-300 mb-4">
            Welcome to Lumina Store
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight mb-6">
            Modern essentials for your home and wardrobe.
          </h1>
          <p className="text-lg text-slate-200 max-w-2xl mb-8">
            Explore a curated collection of everyday goods designed for
            simplicity, comfort, and lasting style.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:bg-amber-300"
            >
              Browse Products
            </Link>
            <Link
              to="/cart"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm text-white transition hover:border-white"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl bg-white p-8 shadow-lg border border-slate-200">
          <h2 className="text-xl font-semibold mb-3">Fast shopping</h2>
          <p className="text-slate-600">
            Simple experience with curated products and smooth checkout flow.
          </p>
        </article>
        <article className="rounded-3xl bg-white p-8 shadow-lg border border-slate-200">
          <h2 className="text-xl font-semibold mb-3">Trusted quality</h2>
          <p className="text-slate-600">
            Products sourced to feel premium without an inflated price.
          </p>
        </article>
        <article className="rounded-3xl bg-white p-8 shadow-lg border border-slate-200">
          <h2 className="text-xl font-semibold mb-3">Easy returns</h2>
          <p className="text-slate-600">
            Clear policy and hassle-free support for a confident purchase.
          </p>
        </article>
      </div>
    </section>
  );
}
