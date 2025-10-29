// src/context/CartContext.tsx
import { createContext, useContext, useReducer, ReactNode } from "react";
import type { Product } from "../types";

type CartItem = Product & { qty: number };
type CartState = { items: CartItem[] };

type Action =
  | { type: "ADD"; product: Product }
  | { type: "DEC"; id: number }
  | { type: "REMOVE"; id: number }
  | { type: "CLEAR" };

const initialState: CartState = { items: [] }; // <-- array by default ✅

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD": {
      const i = state.items.findIndex(it => it.id === action.product.id);
      if (i >= 0) {
        const next = [...state.items];
        next[i] = { ...next[i], qty: next[i].qty + 1 };
        return { items: next };
      }
      return { items: [...state.items, { ...action.product, qty: 1 }] };
    }
    case "DEC": {
      const i = state.items.findIndex(it => it.id === action.id);
      if (i === -1) return state;
      const item = state.items[i];
      // if qty will hit 0, remove it
      if (item.qty <= 1) {
        return { items: state.items.filter(it => it.id !== action.id) };
      }
      const next = [...state.items];
      next[i] = { ...item, qty: item.qty - 1 };
      return { items: next };
    }
    case "REMOVE":
      return { items: state.items.filter(it => it.id !== action.id) };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

const CartContext = createContext<{
  items: CartItem[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
} | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const totalCount = state.items.reduce((s, it) => s + it.qty, 0);

  const value = {
    items: state.items,
    totalCount,
    addToCart: (p: Product) => dispatch({ type: "ADD", product: p }),
    decFromCart: (id: number) => dispatch({ type: "DEC", id }),
    removeFromCart: (id: number) => dispatch({ type: "REMOVE", id }),
    clearCart: () => dispatch({ type: "CLEAR" }),
  };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}



