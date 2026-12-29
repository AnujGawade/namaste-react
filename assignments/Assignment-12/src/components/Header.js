import { Link } from 'react-router-dom';
import { LOGO_URL } from '../utils/constants';
import { useContext } from 'react';

const Header = () => {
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
