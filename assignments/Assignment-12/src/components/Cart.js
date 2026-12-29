import CartItemCard from './CartItemCard';

const Cart = () => {
  return (
    <div>
      {cartItems.map((item) => (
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
