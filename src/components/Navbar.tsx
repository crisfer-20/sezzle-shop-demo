import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="nav">
      <NavLink to="/" end className={({ isActive }) => (isActive ? "link active" : "link")}>
        Home
      </NavLink>
      <NavLink to="/products" className={({ isActive }) => (isActive ? "link active" : "link")}>
        Products
      </NavLink>
      <NavLink to="/checkout" className={({ isActive }) => (isActive ? "link active" : "link")}>
        Checkout{totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
      </NavLink>
    </nav>
  );
}


