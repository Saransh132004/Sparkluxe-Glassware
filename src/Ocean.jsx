import React, { useState } from "react";
import "./oceanstyle.css";
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useCart } from "./CartContext";
import ProductDescription from "./ProductDescription";

const Ocean = () => { 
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
  };
  const openProductDescription = (product) => {
    setSelectedProduct(product);
  };

  const closeProductDescription = () => {
    setSelectedProduct(null);
  };

  const products = [
    {
      id: 1,
      name: "MARGARITA 6PCS",
      price: 1962,
      image: require("./images/1015M12-MADISON-Margarita.jpg"),
    },
    {
      id: 2,
      name: "COCKTAIL 6PCS",
      price: 1962,
      image: require("./images/1015C10-madison-cocktail.jpg"),
    },
    {
      id: 3,
      name: "BURGANDY 6PCS",
      price: 1962,
      image: require("./images/madison burgundy.jpg"),
    },
    {
      id: 4,
      name: "FLUTE CHAMPAGNE 6PCS",
      price: 1853,
      image: require("./images/1015F07-MADISON-Flute-Champagne-2-1.jpg"),
    },
    {
      id: 5,
      name: "BORDEAUX 6PCS",
      price: 1962,
      image: require("./images/1026A21-SANTE-Bordeaux-1.jpg"),
    },
    {
      id: 6,
      name: "BURGANDY 6PCS",
      price: 1962,
      image: require("./images/1026D22-SANTE-Burgundy-1.jpg"),
    },
    {
      id: 7,
      name: "FLUTE CHAMPAGNE 6PCS",
      price: 1853,
      image: require("./images/1026F07-SANTE-Flute-Champagne-2.jpg"),
    },
    {
      id: 8,
      name: "WATER GOBLET 6PCS",
      price: 1762,
      image: require("./images/1026G12-SANTE-Water-Goblet-2.jpg"),
    },
    {
      id: 9,
      name: "COCKTAIL 6PCS",
      price: 1517,
      image: require("./images/lexington-cocktail-glass.jpg"),
    },
    {
      id: 10,
      name: "FLUTE CHAMPAGNE 6PCS",
      price: 1517,
      image: require("./images/lexington-flute-champagne.jpg"),
    },
    {
      id: 11,
      name: "RED WINE 6PCS",
      price: 1853,
      image: require("./images/lexington-red-wine.jpg"),
    },
    {
      id: 12,
      name: "WHITE WINE 6PCS",
      price: 1517,
      image: require("./images/lexington-white-wine-glass.jpg"),
    },
    {
      id: 13,
      name: "HI BALL 6PCS",
      price: 1050,
      image: require("./images/-SALSA-hi-ball.jpg"),
    },
    {
      id: 14,
      name: "FLUTE CHAMPAGNE 6PCS",
      price: 1822,
      image: require("./images/SALSA-Flute-Champagne.jpg"),
    },
    {
      id: 15,
      name: "CUBA HURRICANE 6PCS",
      price: 2373,
      image: require("./images/cuba hurricane.jpg"),
    },
    {
      id: 16,
      name: "COCKTAIL 6PCS",
      price: 1822,
      image: require("./images/ocean-salsa-cocktail-glass.jpg"),
    },
    
  ];
  const seriesData = [
    {
      name: "MADISON SERIES",
      products: products.slice(0, 4) // Products with IDs 1 to 4
    },
    {
      name: "SANTE SERIES",
      products: products.slice(4, 8) // Products with IDs 5 to 8
    },
    {
      name: "LEXINGTON SERIES",
      products: products.slice(8, 12) // Products with IDs 9 to 12
    },
    {
      name: "DAZZLING SERIES",
      products: products.slice(12) // Products with IDs 13 and onwards
    },
  ];

  return ( 
    <div>
      <section id="page-header">
        <h2 className="h2">#HandleWithCare</h2>
      </section>
      <a href="#">
        <img src={require("./images/Ocean-logofinal.jpg")} width="300" height="100" className="center5" alt="Ocean Logo" />
      </a>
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
                    className={`add-cart ${cartAnimations[product.id]}`}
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

export default Ocean;
