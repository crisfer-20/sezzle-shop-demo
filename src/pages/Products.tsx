import { Fragment } from "react/jsx-runtime";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";


function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function Products() {
  const { addToCart } = useCart();

  return (
    <Fragment>
      <h1>Products</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 }}>
        {products.map((p) => (
          <article key={p.id} style={{ border: "1px solid #e2e2e2", borderRadius: 12, padding: 16, boxShadow: "0 2px 6px rgba(0,0,0,.06)" }}>
            <img src={p.imageUrl} alt={p.name} style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 8, marginBottom: 12 }} />
            <h3 style={{ margin: "4px 0 8px" }}>{p.name}</h3>
            <div style={{ marginBottom: 12, fontWeight: 600 }}>{formatPrice(p.price)}</div>
            <button onClick={() => addToCart(p)}>Add to cart</button>
          </article>
        ))}
      </div>
    </Fragment>
  );
}

