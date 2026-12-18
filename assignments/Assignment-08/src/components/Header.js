import React from "react";
import { Link } from "react-router-dom";
import { LOGO_URL, NAV_ITEMS } from "../utils/constants";

class Header extends React.Component {
  render() {
    return (
      <header className="header">
        <div className="logo-container">
          <img className="logo" src={LOGO_URL} alt="Company Logo" />
        </div>

        <nav className="nav">
          <ul className="nav-items">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link to={item.href}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    );
  }
}

export default Header;
