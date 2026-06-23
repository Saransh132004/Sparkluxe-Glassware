import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { useCart } from "./CartContext";
import ProductDescription from "./ProductDescription";
import './offer.css';

const Diwali = () => {
  const { addToCart } = useCart();
  const [cartAnimations, setCartAnimations] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleAddToCart = (product) => {
    addToCart(product);
    setShowNotification(true);

    setCartAnimations((prevAnimations) => ({
      ...prevAnimations,
      [product.id]: 'zoomIn',
    }));

    setTimeout(() => {
      setCartAnimations((prevAnimations) => ({
        ...prevAnimations,
        [product.id]: 'shake',
      }));
    }, 300);

    setTimeout(() => {
      setShowNotification(false);
      setCartAnimations((prevAnimations) => ({
        ...prevAnimations,
        [product.id]: '',
      }));
    }, 2000);
  }
  const openProductDescription = (product) => {
    setSelectedProduct(product);
  };

  const closeProductDescription = () => {
    setSelectedProduct(null);
  };
  const products = [
    {
      id: 1,
      name: "Duralex Prisme 12pcs set",
      price: 2200,
      image: require("./images/duralex-gift9.webp"),
    },
    {
      id: 2,
      name: "RCR Marilyn Crystal cup set 6pcs",
      price: 1200,
      image: require("./images/rcr-gift2.webp"),
    },
    {
      id: 3,
      name: "Duralex Picardie 18pc Clear Drinking Glasses & Tumbler Set",
      price: 6100,
      image: require("./images/duralex-gift8.jpg"),
    },
    {
      id: 4,
      name: "Decanter 1pc + alkemist goblet 6pcs",
      price: 10000,
      image: require("./images/rcr-gift4.webp"),
    },
    {
      id: 5,
      name: "RCR oasis wine goblet set 6pcs",
      price: 3000,
      image: require("./images/rcr-gift6.webp"),
    },
    {
      id: 6,
      name: "BABLY Whiskey Decanter Set + Elegant Liquor Glass 6pcs",
      price: 2500,
      image: require("./images/rcr-gift7.jpg"),
    },
    {
      id: 7,
      name: "RCR decanter + wine glass 1pcs",
      price: 1000,
      image: require("./images/rcrgift10.webp"),
    },
    {
      id: 8,
      name: "RCR Melodia glass set 6pcs",
      price: 2700,
      image: require("./images/rcrgift12.jpg"),
    },
  ];
  const seriesData = [
    {
      // name: "MADISON SERIES",
      products: products.slice(0, 4) // Products with IDs 1 to 4
    },
    {
      // name: "SANTE SERIES",
      products: products.slice(4, 8) // Products with IDs 5 to 8
    },
  ];

  return (
    <div>
      <section id="page1-header">
      <div className="headerbanner5">
       <img src={require("./images/diwalibg2.png") } alt=''/>
       </div>
      </section>

      {/* <a href="#">
        <img src={require("./images/Ocean-logofinal.jpg")} width="300" height="100" className="center" alt="Ocean Logo" />
      </a> */}
      {seriesData.map((series, index) => (
        <section key={index}>
          <section className="centered-heading">
            <h2 className="section-title">{series.name}</h2>
          </section>
          <section className="divtainer">
            <div className="shop-content">
              {series.products.map((product) => (
                <div key={product.id} className="product-box">
                  <img src={product.image} alt="" className="product-img"
                  onClick={() => openProductDescription(product)} />
                  <h3 className="product-title">{product.name}</h3>
                  <span className="price">Rs.{product.price}</span>
                  <FontAwesomeIcon
                    icon={faCartShopping}
                    className={`add-cart5 ${cartAnimations[product.id]}`}
                    onClick={() => handleAddToCart(product)}
                  />
                  <div className={`notification ${showNotification ? "show" : ""}`}>
                    Product added to cart!
                  </div>
                </div>
              ))}
            </div>
          </section>
        </section>
      ))}
       {selectedProduct && (
        <ProductDescription
          product={selectedProduct}
          onClose={closeProductDescription}
          onAddToCart={handleAddToCart} // Pass the same addToCart function
        />
      )}
    </div>
  );
};

export default Diwali;
