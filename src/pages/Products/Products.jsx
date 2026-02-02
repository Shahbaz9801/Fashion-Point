// src/pages/Products/Products.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { products } from '../../data/products';
import './Products.css';

const Products = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [displayCount, setDisplayCount] = useState(8);

  const filterButtons = [
    { id: 'all', label: 'All Products' },
    { id: 't-shirts', label: 'T-Shirts' },
    { id: 'casual shirts', label: 'Casual Shirts' },
    { id: 'jeans', label: 'Jeans' },
    { id: 'trousers', label: 'Trousers' },
    { id: 'joggers', label: 'Joggers' }
  ];

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(product => 
        product.category.toLowerCase().includes(activeFilter.toLowerCase())
      );

  const displayedProducts = filteredProducts.slice(0, displayCount);

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);
    setDisplayCount(8);
    
    // Smooth scroll to products section
    const productsSection = document.querySelector('.all-products');
    if (productsSection) {
      const headerHeight = 70;
      const sectionPosition = productsSection.offsetTop - headerHeight - 20;
      window.scrollTo({ top: sectionPosition, behavior: 'smooth' });
    }
  };

  const handleLoadMore = () => {
    setDisplayCount(prevCount => prevCount + 8);
  };

  return (
    <>
      {/* Products Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Our Products</h1>
          <p className="page-subtitle">
            Explore our premium collection of men's casual wear
          </p>
          <div className="hero-buttons">
            <a href="#all-products" className="btn btn-primary">
              Shop Now
            </a>
            <Link to="/wholesale" className="btn btn-secondary">
              Wholesale Inquiry
            </Link>
          </div>
        </div>
      </section>

      {/* All Products Section */}
      <section className="all-products" id="all-products">
        <div className="container">
          <h2 className="section-title">All Products</h2>
          <p className="section-subtitle">Browse our complete collection</p>
          
          <div className="products-filter">
            {filterButtons.map((button) => (
              <button
                key={button.id}
                className={`filter-btn ${activeFilter === button.id ? 'active' : ''}`}
                onClick={() => handleFilterClick(button.id)}
              >
                {button.label}
              </button>
            ))}
          </div>
          
          <div className="products-grid">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
          
          {displayedProducts.length < filteredProducts.length && (
            <div className="load-more">
              <button className="btn btn-primary" onClick={handleLoadMore}>
                Load More Products
              </button>
            </div>
          )}
          
          {/* Wholesale Banner */}
          <div className="wholesale-banner">
            <h3>Interested in bulk orders?</h3>
            <p>Get special wholesale pricing for retailers and businesses</p>
            <Link to="/wholesale" className="btn btn-secondary">
              Learn About Wholesale
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;