import { useContext, useState } from "react";
import CartContext from "../utils/CartContext";

const CartItemCard = ({ data }) => {
  const { products: cartItems, setCartItems } = useContext(CartContext);

  const handleAdd = () => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === data.id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const handleRemove = () => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === data.id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };
  return (
    <div className="m-4 p-4 w-full rounded-lg bg-gray-100 hover:bg-gray-200 cursor-pointer">
      <h1>{data?.title}</h1>
      <h3> ₹ {data?.price}</h3>
      <h3>{data?.category}</h3>
      <button className="px-2" onClick={handleRemove}>
        -
      </button>
      <span>{data?.quantity}</span>
      <button className="px-2" onClick={handleAdd}>
        +
      </button>
    </div>
  );
};

export default CartItemCard;
