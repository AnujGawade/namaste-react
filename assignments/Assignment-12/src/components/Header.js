import { Link } from 'react-router-dom';
import { LOGO_URL } from '../utils/constants';
import { useContext } from 'react';
import { useSelector } from 'react-redux';
import store from '../utils/store';

const Header = () => {
  const items = useSelector((store) => store.cart.items);

  return (
    <div className="flex justify-between items-center">
      <div className="">
        <Link to="/">
          <img className="w-48" src={LOGO_URL} />
        </Link>
      </div>
      <div className="">
        <ul className="flex justify-between items-center">
          <li className="px-4">
            <Link to="/products">Products</Link>
          </li>
          <li className="relative px-4">
            <Link to="/cart" className="relative">
              Cart
              {items.length > 0 && (
                <span className="absolute -top-3 -right-4 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </Link>
          </li>
          <li className="px-4">
            <button className="bg-green-400 text-white rounded-lg p-4">
              Login
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
