import { useSelector } from 'react-redux';
import CartItemCard from './CartItemCard';
import store from '../utils/store';
import EmptyCart from '../assets/Empty-Cart.png';

const Cart = () => {
  const items = useSelector((store) => store.cart.items);

  return (
    <div>
      {items.length === 0 && (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <img
            src={EmptyCart}
            alt="Empty Cart"
            className="w-64 h-64 object-contain"
          />

          <h1 className="text-xl font-bold text-gray-700">
            Your Cart is Empty!
          </h1>

          <p className="text-gray-500">Please add some items to your cart.</p>
        </div>
      )}

      {items.map((item) => (
        <div key={item.id} className="flex w-full gap-4">
          <div className="w-2/3">
            <CartItemCard data={item} />
          </div>

          <div className="w-1/3">Cart Total</div>
        </div>
      ))}
    </div>
  );
};

export default Cart;
