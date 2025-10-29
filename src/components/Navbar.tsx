import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalCount } = useCart();

  return (
    <nav className="nav">
      <NavLink to="/" end className={({ isActive }) => isActive ? "link active" : "link"}>
        Home
      </NavLink>
      <NavLink to="/products" className={({ isActive }) => isActive ? "link active" : "link"}>
        Products
      </NavLink>
      <NavLink to="/checkout" className={({ isActive }) => isActive ? "link active" : "link"}>
        Checkout
        <span className="cart-badge">{totalCount}</span>
      </NavLink>
    </nav>
  );
}


