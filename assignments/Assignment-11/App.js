import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Error from "./src/components/Error";
import Header from "./src/components/Header";
import ProductList from "./src/components/ProductList";
import SingleProductPage from "./src/components/SingleProductPage";
import CartContext from "./src/utils/CartContext";
import Cart from "./src/components/Cart";

const AppLayout = () => {
  const [cartItems, setCartItems] = useState([]);

  return (
    <CartContext.Provider value={{ products: cartItems, setCartItems }}>
      <div className="app">
        <Header />
        <Outlet />
      </div>
    </CartContext.Provider>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/products",
        element: <ProductList />,
      },
      {
        path: "/product/:id",
        element: <SingleProductPage />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);
