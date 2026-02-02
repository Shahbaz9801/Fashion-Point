// src/components/ProductDetail/ProductGallery.jsx
import React, { useState } from 'react';
import './ProductGallery.css';

const ProductGallery = ({ colors, defaultColor }) => {
  const [selectedColor, setSelectedColor] = useState(defaultColor || colors?.[0]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });

  const currentImages = selectedColor?.images || [];

  const handleColorChange = (color) => {
    setSelectedColor(color);
    setSelectedImage(0);
  };

  const handleMouseMove = (e) => {
    if (!isZoomed) return;
    
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomPosition({ x, y });
  };

  return (
    <div className="product-gallery">
      <div className="gallery-header">
        <h3>Product Images</h3>
        <div className="color-selector">
          <span>Color: </span>
          <div className="color-options">
            {colors?.map((color, index) => (
              <button
                key={index}
                className={`color-btn ${selectedColor?.name === color.name ? 'active' : ''}`}
                onClick={() => handleColorChange(color)}
                title={color.name}
              >
                <span 
                  className="color-dot" 
                  style={{ backgroundColor: color.code }}
                />
              </button>
            ))}
          </div>
          <span className="selected-color">{selectedColor?.name}</span>
        </div>
      </div>

      <div 
        className="main-image-container"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        {currentImages.length > 0 ? (
          <>
            <img 
              src={currentImages[selectedImage]} 
              alt={`${selectedColor?.name} - View ${selectedImage + 1}`}
              className={`main-image ${isZoomed ? 'zoomed' : ''}`}
            />
            {isZoomed && (
              <div 
                className="zoom-preview"
                style={{
                  backgroundImage: `url(${currentImages[selectedImage]})`,
                  backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`
                }}
              />
            )}
          </>
        ) : (
          <div className="no-image">
            <i className="fas fa-image"></i>
            <p>No images available</p>
          </div>
        )}
      </div>
      
      {currentImages.length > 1 && (
        <div className="thumbnail-container">
          {currentImages.map((image, index) => (
            <div 
              key={index}
              className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
              onClick={() => setSelectedImage(index)}
            >
              <img src={image} alt={`Thumbnail ${index + 1}`} />
            </div>
          ))}
        </div>
      )}

      <div className="color-info">
        <p><strong>Selected Color:</strong> {selectedColor?.name}</p>
        <p><strong>Available Images:</strong> {currentImages.length} views</p>
      </div>
    </div>
  );
};

export default ProductGallery;