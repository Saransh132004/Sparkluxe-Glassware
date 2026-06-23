import React from "react";

const CartItem = ({ item, selectedSize, updateCartItem, removeFromCart }) => {
  const handleQuantityChange = (newQuantity) => {
    updateCartItem(item.id, selectedSize, newQuantity);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-details">
        <img src={item.image} alt={item.name} />
        <div>
          <h4>{item.name}</h4>
          <p>Size: {selectedSize}</p>
          <p>Price: Rs. {item.price.toFixed(2)}</p>
          <button onClick={() => removeFromCart(item.id, selectedSize)}>
            Remove
          </button>
        </div>
      </div>
      <div className="cart-item-quantity">
        <label>Quantity:</label>
        <input
          type="number"
          value={item.quantity}
          onChange={(e) => handleQuantityChange(parseInt(e.target.value, 10))}
        />
      </div>
    </div>
  );
};

export default CartItem;
