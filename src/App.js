  import React from "react";
  import {Route, Routes } from "react-router-dom";
  import Home from './Home';
  import About from './About';
  import Contact from './Contact';
  import Login from './Login';
  import Register from './Register';
  import Products from './Products';
  import Ocean from './Ocean';
  import Rcr from './Rcr';
  import Duralex from './Duralex';
  import CartPage from './CartPage';
  import { CartProvider } from "./CartContext";
  import "./App.css";
  import PrivacyPolicy from "./Privacy";
  import TermsAndConditions from "./Terms";
  import LearnMore from "./Learn";
  import Holi from "./Holi";
  import Diwali from "./Diwali";
  import BrandCatalog from "./BrandCatalog";
  
  function App() {
    return(
      <CartProvider>
        <div className="blankSpace"></div>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/About" element={<About />} />
      <Route path="/Contact" element={<Contact />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Register" element={<Register />} />
      <Route path="/products" element={<Products />} />
      <Route path="/ocean" element={<Ocean />} />
      <Route path="/rcr" element={<Rcr />} />
      <Route path="/duralex" element={<Duralex />} />
      {/* <Route path="/cartpage" element={<CartPage />} /> */}
      <Route path="/cartpage" element={<CartPage />} /> 
      <Route path="/privacy" element={<PrivacyPolicy />} />   
      <Route path="/Terms" element={<TermsAndConditions />} />  
      <Route path="/Learn" element={<LearnMore />} /> 
      <Route path="/holi" element={<Holi />} />
      <Route path="/diwali" element={<Diwali />} />
      <Route path="/brandcatalog" element={<BrandCatalog />} />

    </Routes>
    </CartProvider>
    );
  }

  export default App;

