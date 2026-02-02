// src/components/ProductDetail/ProductReviews.jsx
import React from 'react';
import './ProductReviews.css';

const ProductReviews = ({ reviews, averageRating, totalReviews }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating) => {
    return (
      <div className="review-stars">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="product-reviews">
      <h2 className="reviews-title">
        Customer Reviews {averageRating && `(${averageRating}★)`}
      </h2>
      <p className="reviews-subtitle">{totalReviews || reviews.length} reviews</p>
      
      {reviews.length === 0 ? (
        <div className="no-reviews">
          <i className="fas fa-comment-alt"></i>
          <h3>No reviews yet</h3>
          <p>Be the first to review this product!</p>
        </div>
      ) : (
        <div className="reviews-list">
          {reviews.map((review) => (
            <div key={review.id} className="review-item">
              <div className="review-header">
                <div className="user-info">
                  <img 
                    src={review.userAvatar} 
                    alt={review.userName}
                    className="user-avatar"
                  />
                  <div>
                    <div className="user-name">{review.userName}</div>
                    <div className="review-meta">
                      {renderStars(review.rating)}
                      <span className="review-date">{formatDate(review.date)}</span>
                      {review.verifiedPurchase && (
                        <span className="verified-badge">
                          <i className="fas fa-check-circle"></i> Verified Purchase
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="review-content">
                <p>{review.comment}</p>
                
                {review.images && review.images.length > 0 && (
                  <div className="review-images">
                    {review.images.map((image, index) => (
                      <div key={index} className="review-image">
                        <img src={image} alt={`Review ${index + 1}`} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductReviews;