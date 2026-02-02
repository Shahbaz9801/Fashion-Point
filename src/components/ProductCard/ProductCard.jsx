// src/components/ProductCard/ProductCard.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleProductClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    
    const priceValue = parseFloat(product.price.replace('$', ''));
    
    addToCart({
      id: product.id,
      name: product.shortName || product.name,
      price: priceValue,
      image: product.colors?.[0]?.images?.[0] || product.images?.[0] || product.image,
      category: product.category,
      brand: product.brand,
      quantity: 1
    });
    
    // Show success message
    const event = new CustomEvent('showNotification', {
      detail: {
        type: 'success',
        title: 'Added to Cart',
        message: `${product.shortName || product.name} added to cart successfully!`
      }
    });
    window.dispatchEvent(event);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    handleAddToCart(e);
    navigate('/cart');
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

  const mainImage = product.colors?.[0]?.images?.[0] || product.images?.[0] || product.image;

  return (
    <div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image" onClick={handleProductClick}>
        <img src={mainImage} alt={product.name} />
        {product.discount && (
          <span className="discount-badge">-{product.discount}%</span>
        )}
        <div className={`product-overlay ${isHovered ? 'active' : ''}`}>
          <button className="btn-quick-view" onClick={handleProductClick}>
            Quick View
          </button>
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-name" onClick={handleProductClick}>
          {product.shortName || product.name}
        </h3>
        <p className="product-category">{product.category}</p>
        
        <div className="price-section">
          <div className="product-price">{product.price}</div>
          {product.originalPrice && (
            <div className="original-price">{product.originalPrice}</div>
          )}
        </div>

        {/* Rating */}
        <div className="rating-section">
          <div className="stars">
            {renderStars(product.rating || 4.0)}
            <span className="rating-count">({product.reviewCount || 0})</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="product-actions">
          <button className="btn-add-cart" onClick={handleAddToCart}>
            <i className="fas fa-shopping-cart"></i> Add to Cart
          </button>
          <button className="btn-buy-now" onClick={handleBuyNow}>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;