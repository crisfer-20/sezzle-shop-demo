import { NavLink } from "react-router-dom";

export default function Navbar() {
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
      </NavLink>
    </nav>
  );
}
