import React from 'react';
import './footer.css'; // Import your CSS file for styling
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faFacebookSquare } from '@fortawesome/free-solid-svg-icons';
const Footer = () => {
  return (
    <footer>
      <div className="content">
        <div className="top">
          <div className="logo-details">
            <i className="fab fa-slack"></i>
            <span className="logo_name"><img src={require("./images/footerlogo.png")}/></span>
          </div>
          
        </div>
        <div className="link-boxes">
          <ul className="box">
            <li className="link_name">Company</li>
            <li><a href="/">Home</a></li>
            <li><a href="/contact">Contact us</a></li>
            <li><a href="/about">About us</a></li>
          </ul>
          <ul className="box">
            <li className="link_name">Products</li>
            <li><a href="/ocean">OCEAN</a></li>
            <li><a href="/rcr">RCR</a></li>
            <li><a href="/duralex">DURALEX</a></li>
          </ul>
          <ul className="box">
            <li className="link_name">Account</li>
            {/* <li><a href="#">My account</a></li> */}
            <li><a href="/cartpage">Cart</a></li>
          </ul>
          <ul className="box input-box">
            <li className="link_name">Register</li>
            <li><input type="text" placeholder="Enter your email" /></li>
            <a href='/register'><li><input type="button" value="Register" /></li></a>
          </ul>
        </div>
      </div>
      <div className="bottom-details">
        <div className="bottom_text">
          <span className="copyright_text">Copyright © 2021 <a href="#">Sparkluxe Glassware</a>All rights reserved</span>
          <span className="policy_terms">
            <a href="/privacy">Privacy policy</a>
            <a href="/Terms">Terms & condition</a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
