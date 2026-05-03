import useCartStore from "../store/cartStore";

function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);
  const isInCart = cart.some((item) => item.id === product.id);

  return (
    <div className="bg-white p-5 rounded-3xl shadow-lg flex flex-col border border-slate-200 hover:-translate-y-1 transition-transform">
      <div className="flex items-center justify-center h-48 mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full object-contain"
        />
      </div>

      <h2 className="font-semibold text-lg mb-2 line-clamp-2 text-slate-900">
        {product.title}
      </h2>
      <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-2">
        {product.category}
      </p>
      <p className="text-xl font-bold text-slate-900 mb-2">${product.price}</p>
      <p className="text-sm text-amber-700 mb-4">
        {product.rating?.rate ?? "-"}⭐ ({product.rating?.count ?? "0"})
      </p>
      <button
        onClick={() => addToCart(product)}
        disabled={isInCart}
        className={`mt-auto py-2 rounded-2xl text-sm font-semibold text-white transition ${
          isInCart
            ? "bg-slate-300 cursor-not-allowed text-slate-700"
            : "bg-slate-900 hover:bg-slate-800"
        }`}
      >
        {isInCart ? "Already in Cart" : "Add to Cart"}
      </button>
    </div>
  );
}
export default ProductCard;
