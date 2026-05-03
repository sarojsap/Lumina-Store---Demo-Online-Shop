import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className="rounded-3xl bg-white p-10 shadow-lg border border-slate-200 text-center">
        <h2 className="text-2xl font-semibold">Loading products...</h2>
        <p className="text-slate-500 mt-2">
          Fetching curated items for your cart.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <header className="rounded-3xl bg-white p-8 shadow-lg border border-slate-200">
        <h1 className="text-3xl font-semibold mb-2">Shop all products</h1>
        <p className="text-slate-600">
          A clean selection of popular finds and everyday essentials.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
export default Products;
