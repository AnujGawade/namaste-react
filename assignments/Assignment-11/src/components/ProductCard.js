import { useContext } from "react";
import { IMG_URL } from "../utils/constants";
import CartContext from "../utils/CartContext";

const ProductCard = ({ data }) => {
  const { products: cartItems, setCartItems } = useContext(CartContext);

  const handleAddToCart = (e) => {
    e.preventDefault();
    setCartItems((prevItems) => [...prevItems, { ...data, quantity: 1 }]);
  };

  return (
    <div className="m-4 p-4 w-[220px] rounded-lg bg-gray-100 hover:bg-gray-200 cursor-pointer">
      <div>
        <img className="rounded-sm" src={IMG_URL} alt="Image" />
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="font-bold">{data.title}</h1>
        <h3 className="font-medium text-md"> ₹ {data.price}</h3>
        <p className="text-xs">Rating: {data.rating}</p>
        <button
          onClick={handleAddToCart}
          className="w-full bg-black text-white"
        >
          Cart +
        </button>
      </div>
    </div>
  );
};

export const StockProductCard = (ProductCard) => {
  return (props) => {
    return (
      <div className="relative">
        <label className="absolute top-1 left-4 bg-black text-white px-2 py-1 text-xs rounded">
          Limited Stock
        </label>

        <ProductCard {...props} />
      </div>
    );
  };
};

export default ProductCard;
