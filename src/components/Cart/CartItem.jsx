// src/components/Cart/CartItem.jsx
import React from 'react';
import { useCart } from '../../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.cartId, newQuantity);
  };

  const handleRemove = () => {
    removeFromCart(item.cartId);
  };

  const price = typeof item.price === 'string' 
    ? parseFloat(item.price.replace('$', '')) 
    : item.price;
  const total = price * (item.quantity || 1);

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>
      <div className="cart-item-details">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-category">{item.category || 'General'}</p>
        <div className="cart-item-meta">
          {item.size && (
            <span className="cart-item-size">Size: {item.size}</span>
          )}
          {item.color && (
            <span className="cart-item-color">Color: {item.color}</span>
          )}
          {item.brand && (
            <span className="cart-item-brand">Brand: {item.brand}</span>
          )}
        </div>
        <div className="cart-item-price">${price.toFixed(2)} each</div>
      </div>
      <div className="cart-item-controls">
        <div className="cart-item-quantity">
          <button 
            className="qty-btn" 
            onClick={() => handleQuantityChange((item.quantity || 1) - 1)}
          >
            -
          </button>
          <span className="qty-value">{item.quantity || 1}</span>
          <button 
            className="qty-btn" 
            onClick={() => handleQuantityChange((item.quantity || 1) + 1)}
          >
            +
          </button>
        </div>
        <div className="cart-item-total">${total.toFixed(2)}</div>
        <button className="cart-item-remove" onClick={handleRemove}>
          <i className="fas fa-trash"></i>
        </button>
      </div>
    </div>
  );
};

export default CartItem;