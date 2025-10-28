import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";

import Home from "./pages/home";
import Products from "./pages/products";
import Checkout from "./pages/checkout";
import Navbar from "./components/Navbar";

// ⬇️ NEW
import { CartProvider } from "./context/CartContext";

const withNav = (el: JSX.Element) => (
  <>
    <Navbar />
    {el}
  </>
);

const router = createBrowserRouter([
  { path: "/", element: withNav(<Home />) },
  { path: "/products", element: withNav(<Products />) },
  { path: "/checkout", element: withNav(<Checkout />) },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* ⬇️ Wrap your app with the provider */}
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </React.StrictMode>
);

