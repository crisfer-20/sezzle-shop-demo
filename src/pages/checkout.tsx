import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { items, addToCart, decFromCart, removeFromCart, clearCart } = useCart();

  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);

  if (!items.length) {
    return (
      <div>
        <h1>Checkout</h1>
        <p className="muted">Your cart is empty.</p>
        <Link to="/products" className="btn">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Checkout</h1>

      <ul className="cart-list">
        {items.map(it => (
          <li key={it.id} className="cart-item">
            <div className="cart-info">
              <div className="cart-name">{it.name}</div>
              <div className="muted">${it.price.toFixed(2)} × {it.qty}</div>
              <div className="qty">
                <button className="btn btn-secondary" onClick={() => decFromCart(it.id)}>-</button>
                <span className="qty-num">{it.qty}</span>
                <button className="btn" onClick={() => addToCart(it)}>+</button>
              </div>
            </div>

            <div className="cart-actions">
              <strong>${(it.price * it.qty).toFixed(2)}</strong>
              <button className="btn btn-secondary" onClick={() => removeFromCart(it.id)}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="total-row">
        <button className="btn btn-secondary" onClick={clearCart}>Clear cart</button>
        <div className="total">
          Total: <strong>${total.toFixed(2)}</strong>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <Link to="/products" className="link">Continue shopping</Link>
      </div>
    </div>
  );
}

