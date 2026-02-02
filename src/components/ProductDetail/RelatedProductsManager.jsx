// src/components/ProductDetail/RelatedProductsManager.jsx
import React, { useState, useEffect } from 'react';
import './RelatedProductsManager.css';

const RelatedProductsManager = ({ 
  currentProductId, 
  currentCategory, 
  currentRelatedProducts, 
  allProducts, 
  onUpdate, 
  onClose 
}) => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState(currentCategory);

  // Initialize with current related products
  useEffect(() => {
    setSelectedProducts(currentRelatedProducts.map(p => p.id));
  }, [currentRelatedProducts]);

  // Filter available products
  const availableProducts = allProducts.filter(product => 
    product.id !== currentProductId && 
    (filterCategory === 'all' || product.category === filterCategory) &&
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = ['all', ...new Set(allProducts.map(p => p.category))];

  const handleProductToggle = (productId) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleSelectAll = () => {
    const allIds = availableProducts.map(p => p.id);
    setSelectedProducts(allIds);
  };

  const handleClearAll = () => {
    setSelectedProducts([]);
  };

  const handleSave = () => {
    const updatedRelatedProducts = allProducts.filter(p => selectedProducts.includes(p.id));
    onUpdate(updatedRelatedProducts);
  };

  return (
    <div className="related-products-manager">
      <div className="manager-header">
        <h3>Manage Related Products</h3>
        <button className="close-btn" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
      </div>

      <div className="manager-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <i className="fas fa-search"></i>
        </div>

        <div className="filter-controls">
          <select 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>

          <div className="selection-actions">
            <button onClick={handleSelectAll} className="btn-select-all">
              <i className="fas fa-check-double"></i> Select All
            </button>
            <button onClick={handleClearAll} className="btn-clear-all">
              <i className="fas fa-times-circle"></i> Clear All
            </button>
          </div>
        </div>

        <div className="selection-info">
          <span>{selectedProducts.length} products selected</span>
          <span>{availableProducts.length} products available</span>
        </div>
      </div>

      <div className="products-grid">
        {availableProducts.map(product => (
          <div 
            key={product.id} 
            className={`product-select-card ${selectedProducts.includes(product.id) ? 'selected' : ''}`}
            onClick={() => handleProductToggle(product.id)}
          >
            <div className="product-select-image">
              <img src={product.colors?.[0]?.images?.[0] || product.image} alt={product.name} />
              <div className="selection-checkbox">
                {selectedProducts.includes(product.id) ? (
                  <i className="fas fa-check-circle"></i>
                ) : (
                  <i className="far fa-circle"></i>
                )}
              </div>
            </div>
            <div className="product-select-info">
              <h4>{product.shortName || product.name}</h4>
              <p className="product-category">{product.category}</p>
              <p className="product-price">{product.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="manager-footer">
        <button onClick={onClose} className="btn-cancel">
          Cancel
        </button>
        <button onClick={handleSave} className="btn-save">
          <i className="fas fa-save"></i> Save Changes
        </button>
      </div>
    </div>
  );
};

export default RelatedProductsManager;