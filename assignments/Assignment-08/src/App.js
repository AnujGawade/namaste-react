import React, { Children } from "react";
import { createRoot } from "react-dom/client";
import Header from "./components/Header";
import Home from "./components/Home";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import ContactUs from "./components/Contact Us";

const AppLayout = () => {
  return (
    <h1 className="app">
      <Header />
      <Outlet />
    </h1>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/contact-us",
        element: <ContactUs />,
      },
    ],
  },
]);

const root = createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);
