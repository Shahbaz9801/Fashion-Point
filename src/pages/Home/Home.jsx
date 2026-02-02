import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import BusinessCard from '../../components/BusinessCard/BusinessCard';
import TrustItem from '../../components/TrustItem/TrustItem';
import Modal from '../../components/Modal/Modal';
import ProductDetails from '../../components/ProductCard/ProductCard';
import { categories, businessTypes, trustItems } from '../../data/categories';
import './Home.css';

const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleQuickView = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const renderProductModal = () => {
    if (!selectedProduct) return null;

    return (
      <div className="enhanced-product-modal">
        <div className="modal-images-section">
          {/* Product images would go here */}
        </div>
        
        <div className="modal-details-section">
          <ProductDetails 
            product={selectedProduct}
            onClose={handleCloseModal}
          />
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Trendy Men's Wear <span className="gold-text">Retail & Wholesale</span>
            </h1>
            <p className="hero-subtitle">
              Premium quality clothing with the latest trends for the modern man
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">
                Shop Now
              </Link>
              <Link to="/wholesale" className="btn btn-secondary">
                Wholesale Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop By Category</h2>
          <p className="section-subtitle">
            Browse our wide range of men's fashion categories
          </p>
          
          <div className="categories-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onClick={() => window.location.href = `/products#${category.id}`}
              />
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/products"
                className="btn btn-primary"
                onClick={() => window.scrollTo(0, 0)}
              >
                View All Products
              </Link>

          </div>
        </div>
      </section>

      {/* Retail & Wholesale Section */}
      <section className="business-section">
        <div className="container">
          <h2 className="section-title">Shop Your Way</h2>
          <p className="section-subtitle">
            Choose between retail shopping or wholesale business
          </p>
          
          <div className="business-grid">
            {businessTypes.map((business) => (
              <BusinessCard
                key={business.type}
                type={business.type}
                icon={business.icon}
                title={business.title}
                description={business.description}
                buttonText={business.buttonText}
                link={business.link}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section">
        <div className="container">
          <h2 className="section-title">Why Choose Fashion Point</h2>
          <p className="section-subtitle">
            Trusted by retail customers and wholesale buyers
          </p>
          
          <div className="trust-grid">
            {trustItems.map((item, index) => (
              <TrustItem
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Product Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
        size="large"
      >
        {renderProductModal()}
      </Modal>
    </>
  );
};

export default Home;