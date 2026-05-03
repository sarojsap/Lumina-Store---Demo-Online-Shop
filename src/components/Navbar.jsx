import { NavLink } from "react-router-dom";
import useCartStore from "../store/cartStore";

function NavBar() {
  const cart = useCartStore((state) => state.cart);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${isActive ? "text-slate-100" : "text-slate-300 hover:text-slate-100"}`;

  return (
    <nav className="bg-slate-950 text-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <NavLink to="/" className="text-2xl font-bold tracking-tight">
            Lumina Store
          </NavLink>
          <p className="text-sm text-slate-400 mt-1">
            Everyday essentials, crafted clean.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/products" className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart{" "}
            <span className="ml-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-500 text-slate-950 text-xs">
              {cart.length}
            </span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
export default NavBar;
