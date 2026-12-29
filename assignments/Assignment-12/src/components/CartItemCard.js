import { useContext, useState } from 'react';

const CartItemCard = ({ data }) => {
  return (
    <div className="m-4 p-4 w-full rounded-lg bg-gray-100 hover:bg-gray-200 cursor-pointer">
      <h1>{data?.title}</h1>
      <h3> ₹ {data?.price}</h3>
      <h3>{data?.category}</h3>
      <button className="px-2">-</button>
      <span>{data?.quantity}</span>
      <button className="px-2">+</button>
    </div>
  );
};

export default CartItemCard;
