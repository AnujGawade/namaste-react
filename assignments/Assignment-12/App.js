// 5. What I recommend implementing next
// Don't jump into too many features immediately. Build your basic cart functionality in this order:
// 1. Add to Cart: Dispatch addCartItems when a user clicks Add to Cart.
// 2. Display Cart Items: Use useSelector() inside your Cart component.
// 3. Cart Count: Display the total number of items in your Header.
// 4. Remove from Cart: Create a removeCartItem reducer.
// 5. Clear Cart: Create a clearCart reducer.

import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Error from './src/components/Error';
import Header from './src/components/Header';
import ProductList from './src/components/ProductList';
import SingleProductPage from './src/components/SingleProductPage';
import Cart from './src/components/Cart';
import { Provider } from 'react-redux';
import store from './src/utils/store';

const AppLayout = () => {
  return (
    <Provider store={store}>
      <div className="app">
        <Header />
        <Outlet />
      </div>
    </Provider>
  );
};

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        path: '/products',
        element: <ProductList />,
      },
      {
        path: '/product/:id',
        element: <SingleProductPage />,
      },
      {
        path: '/cart',
        element: <Cart />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = createRoot(document.getElementById('root'));

root.render(<RouterProvider router={appRouter} />);
