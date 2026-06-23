import React, { useState, useEffect } from "react";
import "./navbar.css";
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useCart } from "./CartContext";
import { NavLink } from "react-router-dom";
import { faShoppingBag, faBars } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  const { getTotalItemCount } = useCart();
  const [showMediaIcons, setShowMediaIcons] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleResize = () => {
    if (window.innerWidth <= 998) {
      setShowMediaIcons(true);
    } else {
      setShowMediaIcons(false);
    }
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleMobileMenu = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <nav className="main-nav">
      <div className="logo">
        <img src={require("./images/ekdumfinal.png")} alt="Logo" />
      </div>

      <div className={showMediaIcons ? "menu-link mobile-menu-link" : "menu-link"}>
        {showMediaIcons && (
          <div className="mobile-menu-button" onClick={toggleMobileMenu}>
            <FontAwesomeIcon icon={faBars} />
          </div>
        )}
        <ul className={showDropdown ? "active" : ""}>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/login">Login</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
          <li className="nav-item_dropdown" onClick={toggleDropdown}>
            Products
            {showDropdown && (
              <div className="dropdown-content">
                <div className="dropdown-item">
                  <a href="/ocean">Ocean</a>
                </div>
                <div className="dropdown-item">
                  <a href="/rcr">RCR</a>
                </div>
                <div className="dropdown-item">
                  <a href="/Duralex">Duralex</a>
                </div>
              </div>
            )}
          </li>
          <Link to="/cartpage" className="cart-link">
            <FontAwesomeIcon icon={faShoppingBag} className="cart-icon" />
            <span className="item-count">{getTotalItemCount}</span>
          </Link>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
