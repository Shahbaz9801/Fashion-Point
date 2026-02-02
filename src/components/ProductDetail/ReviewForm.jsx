// src/components/ProductDetail/ReviewForm.jsx
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import './ReviewForm.css';

const ReviewForm = ({ productId, onSubmit }) => {
  const { user, isAuthenticated } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [images, setImages] = useState([]);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      alert('Please login to submit a review');
      return;
    }

    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    if (comment.trim().length < 10) {
      alert('Please write a review with at least 10 characters');
      return;
    }

    setIsSubmitting(true);

    const reviewData = {
      productId,
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      rating,
      comment: comment.trim(),
      images
    };

    // Simulate API call
    setTimeout(() => {
      onSubmit(reviewData);
      
      // Reset form
      setRating(0);
      setComment('');
      setImages([]);
      setIsSubmitting(false);
    }, 1000);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    
    // Validate file count
    if (images.length + files.length > 5) {
      alert('You can upload maximum 5 images');
      return;
    }

    // Validate file sizes (max 5MB each)
    const oversizedFiles = files.filter(file => file.size > 5 * 1024 * 1024);
    if (oversizedFiles.length > 0) {
      alert('Each image must be less than 5MB');
      return;
    }

    // Create object URLs for preview
    const imageUrls = files.map(file => URL.createObjectURL(file));
    setImages([...images, ...imageUrls]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div className="review-form">
      <h3 className="form-title">Write a Review</h3>
      
      {!isAuthenticated ? (
        <div className="login-prompt">
          <i className="fas fa-user-circle"></i>
          <p>Please login to write a review</p>
          <button 
            className="btn-login" 
            onClick={() => alert('Login functionality to be implemented')}
          >
            Login
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="rating-input">
            <label>Your Rating *</label>
            <div className="stars-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`star ${star <= (hoverRating || rating) ? 'filled' : ''}`}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="comment">Your Review *</label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this product..."
              rows="5"
              required
            />
            <div className="char-count">
              {comment.length} characters (minimum 10)
            </div>
          </div>

          <div className="form-group">
            <label>Upload Photos (Optional)</label>
            <div className="image-upload">
              <label className="upload-btn">
                <i className="fas fa-camera"></i> Choose Photos
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </label>
              <span className="upload-hint">Max 5 images, 5MB each</span>
            </div>

            {images.length > 0 && (
              <div className="image-preview">
                {images.map((image, index) => (
                  <div key={index} className="preview-item">
                    <img src={image} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      className="remove-image"
                      onClick={() => removeImage(index)}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button 
            type="submit" 
            className="submit-review-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Submitting...
              </>
            ) : (
              'Submit Review'
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default ReviewForm;