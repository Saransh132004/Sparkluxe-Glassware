import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { useCart } from "./CartContext";
import ProductDescription from "./ProductDescription";
import './offer.css';

const Holi = () => {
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
      name: "RCR TATTOO",
      price: 1962,
      image: require("./images/rcrtattoohd.png"),
    },
    {
      id: 2,
      name: "RCR Melodia Crystal",
      price: 2999,
      image: require("./images/rcrgift.jpg"),
    },
    {
      id: 3,
      name: "Duralex Amalfi Acqua Set of 4 Shot Glasses",
      price: 4000,
      image: require("./images/gift2.jpg"),
    },
    {
      id: 4,
      name: "RCR Ego Glass 18 Piece Set",
      price: 7000,
      image: require("./images/gift3.webp"),
    },
    {
      id: 5,
      name: "Rcr Adagio Crystal White Wines Goblet",
      price: 2840 ,
      image: require("./images/gift4.webp"),
    },
    {
      id: 6,
      name: "DURALEX PICARDIE SET OF 6",
      price: 1950,
      image: require("./images/duralexgift.webp"),
    },
    {
      id: 7,
      name: "RCR Brillante Crystal Short colored Whisky Water tumbler set of 6pcs",
      price: 7000,
      image: require("./images/gift6.jpg"),
    },
    {
      id: 8,
      name: "RCR Opera Drink Set, 7pcs",
      price: 4200,
      image: require("./images/rcr1.jpg"),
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
      <div className="headerbanner">
       <img src={require("./images/holibg.png") } alt=''/>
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

export default Holi;
