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
      name: "LYS MUG SET",
      price: 1962,
      image: require("./images/lysduralex.jpg"),
    },
    {
      id: 2,
      name: "VERSAILLES MUG SET",
      price: 1962,
      image: require("./images/v9.jpg"),
    },
    {
      id: 3,
      name: "PLAYBOY BEER MUG",
      price: 1962,
      image: require("./images/playboy.jpg"),
    },
    {
      id: 4,
      name: "EIFFEL MUG SET",
      price: 1853,
      image: require("./images/eifel1.webp"),
    },
    {
      id: 5,
      name: "LOIRE MUG SET",
      price: 1962,
      image: require("./images/duralex12.jpg"),
    },
    {
      id: 6,
      name: "LUGANO BEER MUG",
      price: 1962,
      image: require("./images/duralex13.jpg"),
    },
    {
      id: 7,
      name: "COSY MUG SET",
      price: 1853,
      image: require("./images/duralex14.jpg"),
    },
    {
      id: 8,
      name: "CAPRICE MUG SET",
      price: 1762,
      image: require("./images/duralex17.webp"),
    },
   
    {
      id: 9,
      name: "PROVENCE GLASS",
      price: 1853,
      image: require("./images/picarde1.jpg"),
    },
    {
      id: 10,
      name: "PRISME GLASS",
      price: 1517,
      image: require("./images/prism4.jpg"),
    },
    
    {
      id: 11,
      name: "MANHATTAN GLASS",
      price: 1822,
      image: require("./images/mannu1.png"),
    },
    {
      id: 12,
      name: "PURE GLASS",
      price: 2373,
      image: require("./images/pure3.jpg"),
    },
    {
      id: 13,
      name: "HEXAGONE GLASS",
      price: 1822,
      image: require("./images/spirale1.jpg"),
    },
    {
      id: 14,
      name: "GIGOGNE GLASS",
      price: 1822,
      image: require("./images/gig5.webp"),
    },
    {
      id: 15,
      name: "BISTRO GLASS",
      price: 1822,
      image: require("./images/bistro3.png"),
    },
    {
      id: 16,
      name: "AMALFI GLASS",
      price: 1822,
      image: require("./images/almafi.jpg"),
    },
    
    
  ];
  const seriesData = [
    {
      name: "MUG SETS",
      products: products.slice(0, 4) // Products with IDs 1 to 4
    },
    {
      name: "",
      products: products.slice(4, 8) // Products with IDs 1 to 4
    },
    {
      name: "",
      products: products.slice(8, 12) // Products with IDs 5 to 8
    },
    {
      name: "",
      products: products.slice(12, 16) // Products with IDs 5 to 8
    },
    // {
    //   name: "LEXINGTON SERIES",
    //   products: products.slice(8, 12) // Products with IDs 9 to 12
    // },
    // {
    //   name: "DAZZLING SERIES",
    //   products: products.slice(12) // Products with IDs 13 and onwards
    // },
  ];

  return ( 
    <div>
      <section id="page-header-2">
        <h2 className="h2">#HandleWithCare</h2>
      </section>
      <a href="#">
        <img src={require("./images/duralexlogo.png")} width="300" height="100" className="center5" alt="Ocean Logo" />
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
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
};

export default Ocean;
