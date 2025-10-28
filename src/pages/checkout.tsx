import { useCart } from "../context/CartContext";

function money(n: number) {
  return `$${(n / 100).toFixed(2)}`;
}

export default function Checkout() {
  const { cart, changeQty, removeFromCart, totalItems, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <>
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
      </>
    );
  }

  return (
    <>
      <h1>Checkout</h1>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8 }}>
        <thead>
          <tr>
            <th align="left">Item</th>
            <th>Qty</th>
            <th align="right">Price</th>
            <th align="right">Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.map((it) => (
            <tr key={it.id} style={{ borderTop: "1px solid #eee" }}>
              <td style={{ padding: "10px 8px" }}>{it.name}</td>
              <td style={{ textAlign: "center" }}>
                <button onClick={() => changeQty(it.id, -1)}>-</button>
                <span style={{ margin: "0 8px" }}>{it.qty}</span>
                <button onClick={() => changeQty(it.id, +1)}>+</button>
              </td>
              <td style={{ textAlign: "right" }}>{money(it.price)}</td>
              <td style={{ textAlign: "right" }}>{money(it.price * it.qty)}</td>
              <td style={{ textAlign: "right" }}>
                <button onClick={() => removeFromCart(it.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between" }}>
        <div>
          <strong>Items:</strong> {totalItems}
        </div>
        <div>
          <strong>Total:</strong> {money(totalPrice)}
        </div>
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
        <button onClick={clearCart}>Clear cart</button>
        <button>Proceed to payment</button>
      </div>
    </>
  );
}
