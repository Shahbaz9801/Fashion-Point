// src/pages/ProductDetail/ProductDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products, getRelatedProducts } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useReviews } from '../../context/ReviewContext';
import { useAuth } from '../../context/AuthContext';
import ProductGallery from '../../components/ProductDetail/ProductGallery';
import ProductInfo from '../../components/ProductDetail/ProductInfo';
import ProductReviews from '../../components/ProductDetail/ProductReviews';
import ReviewForm from '../../components/ProductDetail/ReviewForm';
import RelatedProductsManager from '../../components/ProductDetail/RelatedProductsManager';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { getProductReviews, addReview, getAverageRating } = useReviews();
  const { isAuthenticated } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [showRelatedManager, setShowRelatedManager] = useState(false);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    
    if (foundProduct) {
      setProduct(foundProduct);
      setSelectedColor(foundProduct.colors?.[0] || null);
      
      // Load reviews
      const productReviews = getProductReviews(parseInt(id));
      setReviews(productReviews);
      
      // Load related products
      const related = getRelatedProducts(parseInt(id), foundProduct.category, 4);
      setRelatedProducts(related);
    } else {
      navigate('/products');
    }
    
    setLoading(false);
    window.scrollTo(0, 0);
  }, [id, navigate, getProductReviews]);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes && product.sizes.length > 0) {
      alert('Please select a size');
      return;
    }

    const priceValue = parseFloat(product.price.replace('$', ''));
    
    addToCart({
      id: product.id,
      name: product.name,
      shortName: product.shortName,
      price: priceValue,
      image: selectedColor?.images?.[0] || product.images?.[0] || product.image,
      category: product.category,
      brand: product.brand,
      size: selectedSize,
      color: selectedColor?.name,
      quantity: quantity
    });
    
    // Show success notification
    const event = new CustomEvent('showNotification', {
      detail: {
        type: 'success',
        title: 'Added to Cart',
        message: `${product.name} added to cart successfully!`
      }
    });
    window.dispatchEvent(event);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const handleReviewSubmit = (reviewData) => {
    if (!isAuthenticated) {
      alert('Please login to submit a review');
      navigate('/login', { state: { from: `/product/${id}` } });
      return;
    }
    
    addReview(reviewData);
    const updatedReviews = getProductReviews(parseInt(id));
    setReviews(updatedReviews);
    setActiveTab('reviews');
  };

  const handleRelatedProductsUpdate = (updatedProducts) => {
    setRelatedProducts(updatedProducts);
    setShowRelatedManager(false);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading">
          <i className="fas fa-spinner fa-spin"></i>
          Loading product details...
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="not-found-container">
        <div className="not-found">
          <i className="fas fa-exclamation-circle"></i>
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/products')} className="btn btn-primary">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const averageRating = getAverageRating(parseInt(id));
  const userReview = reviews.find(review => review.userId === 1); // Demo user ID

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate('/products')} className="breadcrumb-link">
            <i className="fas fa-chevron-left"></i> Back to Products
          </button>
          <span>/</span>
          <button onClick={() => navigate('/products')} className="breadcrumb-link">
            Products
          </button>
          <span>/</span>
          <button onClick={() => navigate('/products')} className="breadcrumb-link">
            {product.category}
          </button>
          <span>/</span>
          <span className="current">{product.name}</span>
        </div>

        {/* Main Product Section */}
        <div className="product-main">
          <div className="product-gallery-container">
            <ProductGallery 
              colors={product.colors} 
              defaultColor={selectedColor}
              onColorChange={setSelectedColor}
            />
          </div>
          
          <div className="product-info-container">
            <ProductInfo 
              product={product}
              selectedSize={selectedSize}
              selectedColor={selectedColor}
              quantity={quantity}
              onSizeChange={setSelectedSize}
              onColorChange={setSelectedColor}
              onQuantityChange={setQuantity}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
              userReview={userReview}
            />
          </div>
        </div>

        {/* Product Tabs */}
        <div className="product-tabs">
          <div className="tab-buttons">
            <button 
              className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              <i className="fas fa-info-circle"></i> Description
            </button>
            <button 
              className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
              onClick={() => setActiveTab('details')}
            >
              <i className="fas fa-clipboard-list"></i> Details
            </button>
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              <i className="fas fa-star"></i> Reviews ({reviews.length})
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'description' && (
              <div className="description-content">
                <h3>Product Description</h3>
                <p>{product.description}</p>
                
                {product.bulletPoints && product.bulletPoints.length > 0 && (
                  <>
                    <h4>Key Features</h4>
                    <ul className="features-list">
                      {product.bulletPoints.map((point, index) => (
                        <li key={index}>
                          <i className="fas fa-check"></i> {point}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}

            {activeTab === 'details' && (
              <div className="details-content">
                <div className="details-grid">
                  <div className="detail-item">
                    <strong>Brand:</strong> {product.brand}
                  </div>
                  <div className="detail-item">
                    <strong>Category:</strong> {product.category}
                  </div>
                  <div className="detail-item">
                    <strong>Material:</strong> {product.material}
                  </div>
                  <div className="detail-item">
                    <strong>Fit:</strong> {product.fit}
                  </div>
                  <div className="detail-item">
                    <strong>Care Instructions:</strong> {product.careInstructions}
                  </div>
                  <div className="detail-item">
                    <strong>Shipping:</strong> {product.shipping}
                  </div>
                  <div className="detail-item">
                    <strong>Available Colors:</strong> {product.colors?.map(c => c.name).join(', ')}
                  </div>
                  <div className="detail-item">
                    <strong>Available Sizes:</strong> {product.sizes?.map(s => s.size).join(', ')}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-content">
                <ProductReviews 
                  reviews={reviews}
                  averageRating={averageRating}
                  totalReviews={reviews.length}
                />
                <ReviewForm 
                  productId={parseInt(id)} 
                  onSubmit={handleReviewSubmit} 
                />
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="related-products">
          <div className="related-products-header">
            <h2>You May Also Like</h2>
            <button 
              className="manage-related-btn"
              onClick={() => setShowRelatedManager(true)}
            >
              <i className="fas fa-edit"></i> Manage Products
            </button>
          </div>
          
          {relatedProducts.length > 0 ? (
            <div className="related-products-grid">
              {relatedProducts.map(relatedProduct => (
                <div 
                  key={relatedProduct.id} 
                  className="related-product-card"
                  onClick={() => navigate(`/product/${relatedProduct.id}`)}
                >
                  <div className="related-product-image">
                    <img src={relatedProduct.colors?.[0]?.images?.[0] || relatedProduct.image} alt={relatedProduct.name} />
                  </div>
                  <div className="related-product-info">
                    <h4>{relatedProduct.shortName || relatedProduct.name}</h4>
                    <p className="related-product-category">{relatedProduct.category}</p>
                    <p className="related-product-price">{relatedProduct.price}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-related-products">
              <p>No related products found. Add some using the Manage Products button.</p>
            </div>
          )}
        </div>

        {/* Related Products Manager Modal */}
        {showRelatedManager && (
          <div className="modal-overlay">
            <div className="modal-content">
              <RelatedProductsManager
                currentProductId={parseInt(id)}
                currentCategory={product.category}
                currentRelatedProducts={relatedProducts}
                allProducts={products}
                onUpdate={handleRelatedProductsUpdate}
                onClose={() => setShowRelatedManager(false)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;