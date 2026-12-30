import { useDispatch } from 'react-redux';
import {
  addCartItems,
  decrementQuantity,
  incrementQuantity,
  removeCartItem,
} from '../utils/cartSlice';

const CartItemCard = ({ data }) => {
  const dispatch = useDispatch();

  const handleRemove = (item) => {
    // console.log(item);
    dispatch(removeCartItem(item.id));
  };

  const handleAdd = (item) => {
    dispatch(addCartItems(item));
  };

  const handleIncrementQuantity = (item) => {
    dispatch(incrementQuantity(item.id));
  };

  const handleDecrementQuantity = (item) => {
    dispatch(decrementQuantity(item.id));
  };

  return (
    <div className="m-4 p-4 w-full rounded-lg bg-gray-100 hover:bg-gray-200">
      <h1>{data?.title}</h1>
      <h3> ₹ {data?.price}</h3>
      <h3>{data?.category}</h3>
      <button onClick={() => handleDecrementQuantity(data)} className="px-2">
        -
      </button>
      <span>{data?.quantity}</span>
      <button onClick={() => handleIncrementQuantity(data)} className="px-2">
        +
      </button>

      <button onClick={() => handleRemove(data)}>Delete</button>
    </div>
  );
};

export default CartItemCard;
