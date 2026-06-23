import React, { createContext, useContext, useState } from "react";

const CartContext = createContext({
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
});

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    // Add product to cartItems
    setCartItems((prevCartItems) => [...prevCartItems, product]);
  };

  const removeFromCart = (productId) => {
    // Remove product from cartItems
    setCartItems((prevCartItems) =>
      prevCartItems.filter((item) => item.id !== productId)
    );
  };

  const clearCart = () => {
    // Clear cartItems
    setCartItems([]);
  };
  const getTotalItemCount = () => {
    return cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
  };
  const contextValue = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    getTotalItemCount,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};
