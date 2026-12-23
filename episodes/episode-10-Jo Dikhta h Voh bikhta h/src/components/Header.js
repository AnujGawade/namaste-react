import { useEffect, useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link, useNavigate } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = () => {
  const [btnName, setBtnName] = useState("Login");
  const navigate = useNavigate();

  const onlineStatus = useOnlineStatus();

  return (
    <div className="flex justify-between items-center gap-3">
      <div className="logo-container">
        <img
          className="w-48 cursor-pointer"
          onClick={() => navigate("/")}
          src={LOGO_URL}
        />
      </div>
      <div className="px-5">
        <ul className="flex items-center justify-between gap-5">
          <li>Online Status: {onlineStatus ? "✅" : "❌"}</li>
          <li className="cursor-pointer">
            <Link to="/">Home</Link>
          </li>
          <li className="cursor-pointer">
            <Link to="/contact">Contact Us</Link>
          </li>
          <li className="cursor-pointer">
            <Link to="/about">About Us</Link>
          </li>
          <li className="cursor-pointer">
            <Link to="/grocery">Grocery</Link>
          </li>
          <button
            className="border rounded-md p-2"
            onClick={() => {
              btnName === "Login" ? setBtnName("Logout") : setBtnName("Login");
            }}
          >
            {btnName}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
