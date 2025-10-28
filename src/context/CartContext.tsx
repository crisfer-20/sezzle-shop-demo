import { createContext, useContext, useMemo, useState, ReactNode, useEffect } from "react";
import type { Product } from "../types";

export type CartItem = Product & { qty: number };

type CartContextType = {
  cart: CartItem[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: number) => void;
  changeQty: (id: number, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (p: Product) =>
    setCart((prev) => {
      const i = prev.findIndex((x) => x.id === p.id);
      if (i >= 0) {
        const copy = [...prev];
        copy[i] = { ...copy[i], qty: copy[i].qty + 1 };
        return copy;
      }
      return [...prev, { ...p, qty: 1 }];
    });

  const removeFromCart = (id: number) =>
    setCart((prev) => prev.filter((x) => x.id !== id));

  const changeQty = (id: number, delta: number) =>
    setCart((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty + delta) } : x))
        .filter((x) => x.qty > 0)
    );

  const clearCart = () => setCart([]);

  const totalItems = useMemo(() => cart.reduce((a, c) => a + c.qty, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((a, c) => a + c.qty * c.price, 0), [cart]);

  const value: CartContextType = { cart, addToCart, removeFromCart, changeQty, clearCart, totalItems, totalPrice };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}


