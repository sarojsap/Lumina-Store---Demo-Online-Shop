import { Link } from "react-router-dom";
import useCartStore from "../store/cartStore";

const Cart = () => {
  // GET STATE + ACTIONS
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  // GRAND TOTAL
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  // EMPTY CART UI
  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>

        <Link
          to="/products"
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Go Shopping
        </Link>
      </div>
    );
  }

  // CART WITH ITEMS
  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-white p-8 shadow-lg border border-slate-200">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold">Shopping Cart</h1>
            <p className="text-slate-500 mt-1">Review items before checkout.</p>
          </div>
          <div className="rounded-2xl bg-slate-100 px-5 py-3 text-slate-700">
            {cart.length} item{cart.length > 1 ? "s" : ""}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:justify-between sm:items-center"
            >
              <div>
                <h2 className="font-semibold text-slate-900">{item.title}</h2>
                <p className="text-slate-600 mt-1">${item.price}</p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <aside className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">Order summary</h2>
          <div className="space-y-3 text-slate-700">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Estimated tax</span>
              <span>$0.00</span>
            </div>
          </div>
          <div className="mt-6 border-t border-slate-200 pt-5 text-slate-900">
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
          <button className="mt-8 w-full rounded-2xl bg-slate-950 px-5 py-3 text-white text-sm font-semibold transition hover:bg-slate-800">
            Proceed to checkout
          </button>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
