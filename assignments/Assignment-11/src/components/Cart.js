import { useContext } from "react";
import CartContext from "../utils/CartContext";
import CartItemCard from "./CartItemCard";

const Cart = () => {
  const { products: cartItems } = useContext(CartContext);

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
