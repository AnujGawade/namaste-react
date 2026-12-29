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
