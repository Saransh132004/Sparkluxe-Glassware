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
      name: "WHISKY SET 7PCS",
      price: 7725,
      image: require("./images/73271020006-TIMELESS-set-whisky_1_1500x.webp"),
    },
    {
      id: 2,
      name: "ROUND BOTTLE 1PC",
      price: 4125,
      image: require("./images/timelessround.jpg"),
    },
    {
      id: 3,
      name: "FLUTE GOBLET 6PCS",
      price: 4975,
      image: require("./images/6-FLUTE-TIMELESS-RCR_159498_1618988065_zoom.jpg"),
    },
    {
      id: 4,
      name: "WATER GOBLET 6PCS",
      price: 4975,
      image: require("./images/timeless winee goblet.jpg"),
    },
    {
      id: 5,
      name: "FLUTE GOBLET 6PCS",
      price: 4975,
      image: require("./images/adagio-609-oz-champagne-flute-crystal-glass.jpg"),
    },
    {
      id: 6,
      name: "ROUND BOTTLE 1PC",
      price: 4125,
      image: require("./images/AGADIO ROUND.webp"),
    },
    {
      id: 7,
      name: "WHISKY BOTTLE 1PC",
      price: 4125,
      image: require("./images/AGADIO WINE.png"),
    },
    {
      id: 8,
      name: "WINE GOBLET 6PCS",
      price: 4975,
      image: require("./images/adagio-744-oz-white-wine-crystal-glass.jpg"),
    },
    {
      id: 9,
      name: "CHAMPAGNE GOBLET 6PCS",
      price: 5125,
      image: require("./images/TATTOO CHAMPAGNE.webp"),
    },
    {
      id: 10,
      name: "TATTOO GOBLET 6PCS",
      price: 4975 ,
      image: require("./images/TATTOO GOBLET.jpg"),
    },
    {
      id: 11,
      name: "DOF TUMBLER 6PCS",
      price: 2625,
      image: require("./images/6-BICCHIERI-TATTOO-MIXOLOGY-RCR_159567_1618988609_dettaglio.jpg"),
    },
    {
      id: 12,
      name: "CLESSIDRA TUMBLER 6PCS",
      price: 3725,
      image: require("./images/TATTOO TUMBLER.jpg"),
    },
    {
      id: 13,
      name: "WHITE WINE GOBLET 6PCS",
      price: 5375,
      image: require("./images/ARIA-A79-vini-rossi1-1.jpg"),
    },
    {
      id: 14,
      name: "ARIA GOBLET 6PCS",
      price: 5625,
      image: require("./images/aria goblet.jpg"),
    },
    {
      id: 15,
      name: "INVINO GOBLET 6PCS",
      price:  5625,
      image: require("./images/aria-invino-winegin-glasses-by-rcr-glassware-wechsler-907247_1200x1200.jpg"),
    },
    {
      id: 16,
      name: "CHAMPAGNE GOBLET 6PCS",
      price:  5125,
      image: require("./images/aria12.jpeg"),
    },
    
  ];
  const seriesData = [
    {
      name: "TIMELESS SERIES",
      products: products.slice(0, 4) // Products with IDs 1 to 4
    },
    {
      name: "ADAGIO SERIES",
      products: products.slice(4, 8) // Products with IDs 5 to 8
    },
    {
      name: "TATTOO SERIES",
      products: products.slice(8, 12) // Products with IDs 9 to 12
    },
    {
      name: "ARIA SERIES",
      products: products.slice(12) // Products with IDs 13 and onwards
    },
  ];
  return ( 
    <div>
      <section id="page-header-1">
        <h2 className="h2">#HandleWithCare</h2>
      </section>
      <a href="#">
        <img src={require("./images/rcrlogo.jpg")} width="300" height="100" className="center5" alt="Ocean Logo" />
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
