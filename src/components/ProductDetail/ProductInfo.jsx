// src/components/ProductDetail/ProductInfo.jsx
import React, { useState } from 'react';
import './ProductInfo.css';

const ProductInfo = ({ product, onAddToCart, onBuyNow }) => {
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    const item = {
      ...product,
      selectedSize,
      selectedColor,
      quantity
    };
    onAddToCart(item);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={`star ${i <= rating ? 'filled' : ''}`}>
          {i <= rating ? '★' : '☆'}
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="product-info">
      <div className="product-header">
        <h1 className="product-title">{product.name}</h1>
        <div className="product-sku">SKU: {product.sku}</div>
      </div>

      <div className="price-section">
        <span className="current-price">{product.price}</span>
        {product.originalPrice && (
          <>
            <span className="original-price">{product.originalPrice}</span>
            <span className="discount">-{product.discount}%</span>
          </>
        )}
      </div>

      <div className="rating-summary">
        <div className="stars">
          {renderStars(product.rating)}
        </div>
        <span className="review-count">{product.reviewCount} reviews</span>
      </div>

      <div className="description">
        <p>{product.description}</p>
      </div>

      {product.bulletPoints && product.bulletPoints.length > 0 && (
        <div className="bullet-points">
          <h3>Features:</h3>
          <ul>
            {product.bulletPoints.map((point, index) => (
              <li key={index}>
                <i className="fas fa-check"></i> {point}
              </li>
            ))}
          </ul>
        </div>
      )}

      {product.sizes && product.sizes.length > 0 && (
        <div className="size-selection">
          <h3>Size:</h3>
          <div className="size-options">
            {product.sizes.map((sizeOption) => (
              <button
                key={sizeOption.size}
                className={`size-btn ${selectedSize === sizeOption.size ? 'selected' : ''} ${
                  !sizeOption.inStock ? 'out-of-stock' : ''
                }`}
                onClick={() => sizeOption.inStock && setSelectedSize(sizeOption.size)}
                disabled={!sizeOption.inStock}
              >
                {sizeOption.size}
                {!sizeOption.inStock && <span className="stock-label">Out of Stock</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.colors && product.colors.length > 0 && (
        <div className="color-selection">
          <h3>Color:</h3>
          <div className="color-options">
            {product.colors.map((color) => (
              <div
                key={color.name}
                className={`color-option ${selectedColor?.name === color.name ? 'selected' : ''}`}
                onClick={() => setSelectedColor(color)}
              >
                <div 
                  className="color-swatch" 
                  style={{ backgroundColor: color.code }}
                  title={color.name}
                />
                <span className="color-name">{color.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="quantity-section">
        <h3>Quantity:</h3>
        <div className="quantity-control">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>
      </div>

      <div className="stock-info">
        {product.stock > 10 ? (
          <span className="in-stock">✓ In Stock ({product.stock} available)</span>
        ) : product.stock > 0 ? (
          <span className="low-stock">⚠ Only {product.stock} left!</span>
        ) : (
          <span className="out-of-stock">✗ Out of Stock</span>
        )}
      </div>

      <div className="action-buttons">
        <button 
          className="add-to-cart-btn" 
          onClick={handleAddToCart}
          disabled={!selectedSize && product.sizes && product.sizes.length > 0}
        >
          Add to Cart
        </button>
        <button 
          className="buy-now-btn" 
          onClick={onBuyNow}
          disabled={!selectedSize && product.sizes && product.sizes.length > 0}
        >
          Buy Now
        </button>
      </div>

      <div className="product-meta">
        <div className="meta-item">
          <strong>Material:</strong> {product.material}
        </div>
        <div className="meta-item">
          <strong>Fit:</strong> {product.fit}
        </div>
        <div className="meta-item">
          <strong>Care:</strong> {product.careInstructions}
        </div>
        <div className="meta-item">
          <strong>Shipping:</strong> {product.shipping}
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;