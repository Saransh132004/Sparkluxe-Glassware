import React, { useState } from "react";
import { useCart } from "./CartContext";
import "./cart.css";
import emptyCartImage from "./images/emptycart.png";
import ProductDescription from "./ProductDescription";
const CartPage = () => {
  const { addToCart } = useCart();
  const { cartItems, removeFromCart, clearCart } = useCart();
  const [quantities, setQuantities] = useState({});
  const [selectedSizes, setSelectedSizes] = useState({});
  const [isProductDescriptionOpen, setProductDescriptionOpen] = useState(false);
  const [selectedProductForDescription, setSelectedProductForDescription] = useState(null);
  

  const handleQuantityChange = (itemId, newQuantity) => {
    const quantity = parseInt(newQuantity, 10);

    if (!isNaN(quantity) && quantity >= 0) {
      setQuantities((prevQuantities) => ({
        ...prevQuantities,
        [itemId]: quantity,
      }));
    }
    // Handle cases where input is not a valid positive integer or empty string.
    // You can add error handling or feedback to the user as needed.
  };

  const handleSizeChange = (itemId, size) => {
    setSelectedSizes((prevSizes) => ({
      ...prevSizes,
      [itemId]: size,
    }));
  };

  const calculateItemTotal = (item) => {
    const quantity = quantities[item.id] || 0;
    const size = selectedSizes[item.id] || "Small";
    const price = itemPrices[item.name][size] || 0;
    return quantity * price;
  };

  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => {
      return total + calculateItemTotal(item);
    }, 0);
  };

    // Function to open the product description modal
    const openProductDescription = (product) => {
      setSelectedProductForDescription(product);
      setProductDescriptionOpen(true);
    };
  
    // Function to close the product description modal
    const closeProductDescription = () => {
      setSelectedProductForDescription(null);
      setProductDescriptionOpen(false);
    };
  
  

  const itemPrices = {
    // Define prices for your items and sizes here
    "MARGARITA 6PCS": {
      Small: 1962,
      Large: 1962,
    },
    "COCKTAIL 6PCS": {
      Small: 1962,
      Large: 1962,
    },
    "BURGANDY 6PCS": {
      Small: 1962,
      Large: 1962,
    },
    "FLUTE CHAMPAGNE 6PCS": {
      Small: 1853,
      Large: 1853,
    },
    "BORDEAUX 6PCS": {
      Small: 1962,
      Large: 1962,
    },
    "WATER GOBLET 6PCS": {
      Small: 1762,
      Large: 1762,
    },
    "RED WINE 6PCS": {
      Small: 1853,
      Large: 1853,
    },
    "WHITE WINE 6PCS": {
      Small: 1853,
      Large: 1853,
    },
    "HI BALL 6PCS": {
      Small: 1050,
      Large: 1050,
    },
    "CUBA HURRICANE 6PCS": {
      Small: 2373,
      Large: 2373,
    },
    "WHISKY SET 7PCS": {
      Small: 7725,
      Large: 7725,
    },
    "ROUND BOTTLE 1PC": {
      Small: 4125,
      Large: 4125,
    },
    "FLUTE GOBLET 6PCS": {
      Small: 4975,
      Large: 4975,
    },
    "WATER GOBLET 6PCS": {
      Small: 4975,
      Large: 4975,
    },
    
    "WHISKY BOTTLE 1PC": {
      Small: 4125,
      Large: 4125,
    },
    "WINE GOBLET 6PCS": {
      Small: 4975,
      Large: 4975,
    },
    "CHAMPAGNE GOBLET 6PCS": {
      Small: 5125,
      Large: 5125,
    },
    "TATTOO GOBLET 6PCS": {
      Small: 4975,
      Large: 4975,
    },
    "DOF TUMBLER 6PCS": {
      Small: 2625,
      Large: 2625,
    },
    "CLESSIDRA TUMBLER 6PCS": {
      Small: 3725,
      Large: 3725,
    },
    "WHITE WINE GOBLET 6PCS": {
      Small: 5375,
      Large: 5375,
    },
    "ARIA GOBLET 6PCS": {
      Small: 5625,
      Large: 5625,
    },
    "INVINO GOBLET 6PCS": {
      Small: 5625,
      Large: 5625,
    },
    "CHAMPAGNE GOBLET 6PCS": {
      Small: 5125,
      Large: 5125,
    },
    "LYS MUG SET": {
      Small: 5125,
      Large: 5125,
    },
    "VERSAILLES MUG SET": {
      Small: 5125,
      Large: 5125,
    },
    "PLAYBOY BEER MUG": {
      Small: 5125,
      Large: 5125,
    },
    "EIFFEL MUG SET": {
      Small: 5125,
      Large: 5125,
    },
    "LOIRE MUG SET": {
      Small: 5125,
      Large: 5125,
    },
    "LUGANO BEER MUG": {
      Small: 1250,
      Large: 5125,
    },
    "COSY MUG SET": {
      Small: 5125,
      Large: 5125,
    },
    "CAPRICE MUG SET": {
      Small: 5125,
      Large: 5125,
    },
    "PROVENCE GLASS": {
      Small: 5125,
      Large: 5125,
    },
    "PRISME GLASS": {
      Small: 5125,
      Large: 5125,
    },
    "MANHATTAN GLASS": {
      Small: 5125,
      Large: 5125,
    },
    "PURE GLASS": {
      Small: 5125,
      Large: 5125,
    },
    "HEXAGONE GLASS": {
      Small: 5125,
      Large: 5125,
    },
    "GIGOGNE GLASS": {
      Small: 5125,
      Large: 5125,
    },
    "BISTRO GLASS": {
      Small: 5125,
      Large: 5125,
    },
    "AMALFI GLASS": {
      Small: 5125,
      Large: 5125,
    },// Add prices for other items and sizes as needed
    "Duralex Prisme 12pcs set": {
      Small:  2200,
      Large:  2200 ,
    },
 "RCR Marilyn Crystal cup set 6pcs": {
      Small: 1200,
      Large: 1200,
    },
 "Duralex Picardie 18pc Clear Drinking Glasses & Tumbler Set": {
      Small: 6100,
      Large: 6100 ,
    },
 "Decanter 1pc + alkemist goblet 6pcs": {
      Small: 10000,
      Large: 10000 ,
    },
 "RCR oasis wine goblet set 6pcs": {
      Small: 3000,
      Large: 3000 ,
    },
 "BABLY Whiskey Decanter Set + Elegant Liquor Glass 6pcs": {
      Small: 2500,
      Large: 2500,
    },
 "RCR decanter + wine glass 1pcs": {
      Small: 1000,
      Large: 1000 ,
    },
 "RCR Melodia glass set 6pcs": {
      Small: 2700,
      Large: 2700 ,
    },
    "DURALEX PICARDIE SET OF 6": {
      Small:  1950,
      Large:  1950 ,
    },
    "RCR Ego Glass 18 Piece Set": {
      Small: 7000,
      Large: 7000 ,
    },
    "RCR Melodia Crystal": {
      Small: 2999,
      Large: 2999,
    },
    "Rcr Adagio Crystal White Wines Goblet": {
      Small: 2840 ,
      Large: 2840 ,
    },
    "RCR Brillante Crystal Short colored Whisky Water tumbler set of 6pcs": {
      Small: 7000,
      Large: 7000 ,
    },
    "RCR Opera Drink Set, 7pcs": {
      Small: 4200,
      Large: 4200,
    },
    "Duralex Amalfi Acqua Set of 4 Shot Glasses": {
      Small: 4000,
      Large: 4000 ,
    },
    "RCR TATTOO": {
      Small: 1962,
      Large: 1962,
    },
  };

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      {cartItems.length === 0 ? (
       <div className="empty-cart">
       <img src={emptyCartImage} alt="Empty Cart" />
       {/* <p>Your cart is empty.</p> */}
     </div>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-info">
                <img
                  src={item.image}
                  alt={item.name}
                  className="item-image"
                />
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <div className="item-options">
                    <label htmlFor={`quantity-${item.id}`}>
                      Quantity:
                      <input
                        type="number"
                        id={`quantity-${item.id}`}
                        value={quantities[item.id] || 0}
                        onChange={(e) =>
                          handleQuantityChange(item.id, e.target.value)
                        }
                      />
                    </label>
                    <label htmlFor={`size-${item.id}`}>
                      Size:
                      <select
                        id={`size-${item.id}`}
                        value={selectedSizes[item.id] || "Small"}
                        onChange={(e) =>
                          handleSizeChange(item.id, e.target.value)
                        }
                      >
                        <option value="Small">Small</option>
                        <option value="Large">Large</option>
                      </select>
                    </label>
                  </div>
                </div>
              </div>
              <div className="item-total">
                <p>Total: Rs.{calculateItemTotal(item)}</p>
                <button onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
                <button onClick={() => openProductDescription(item)}>View Description</button>
              </div>
            </div>
          ))}
          <div className="cart-summary">
            <p>Total Amount: Rs.{calculateTotalAmount()}</p>
            <button onClick={clearCart}>Clear Cart</button>
             <a href="/login"><button className="buy-now-button">Buy Now</button></a>
          </div>
        </div>
      )}
      {isProductDescriptionOpen && selectedProductForDescription && (
        <ProductDescription
          product={selectedProductForDescription}
          onClose={closeProductDescription}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
};

export default CartPage;
