// src/context/ReviewContext.jsx
import React, { createContext, useState, useContext } from 'react';

const ReviewContext = createContext();

export const useReviews = () => useContext(ReviewContext);

export const ReviewProvider = ({ children }) => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      productId: 1,
      userId: 1,
      userName: "John Doe",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      rating: 5,
      comment: "Excellent quality! The fabric is super soft and comfortable. Fits perfectly as expected.",
      images: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      ],
      date: "2024-01-15",
      verifiedPurchase: true
    },
    {
      id: 2,
      productId: 1,
      userId: 2,
      userName: "Sarah Smith",
      userAvatar: "https://i.pravatar.cc/150?img=2",
      rating: 4,
      comment: "Good fit and material, but color is slightly different than shown. Still happy with the purchase.",
      images: [],
      date: "2024-01-10",
      verifiedPurchase: true
    },
    {
      id: 3,
      productId: 2,
      userId: 3,
      userName: "Mike Johnson",
      userAvatar: "https://i.pravatar.cc/150?img=3",
      rating: 5,
      comment: "Perfect casual shirt for office wear. Highly recommended! The quality is worth the price.",
      images: [
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      ],
      date: "2024-01-18",
      verifiedPurchase: false
    }
  ]);

  const addReview = (review) => {
    const newReview = {
      ...review,
      id: reviews.length + 1,
      date: new Date().toISOString().split('T')[0],
      verifiedPurchase: Math.random() > 0.3
    };
    setReviews([newReview, ...reviews]);
  };

  const getProductReviews = (productId) => {
    return reviews.filter(review => review.productId === productId);
  };

  const getAverageRating = (productId) => {
    const productReviews = getProductReviews(productId);
    if (productReviews.length === 0) return 0;
    const total = productReviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / productReviews.length).toFixed(1);
  };

  return (
    <ReviewContext.Provider value={{ 
      reviews, 
      addReview, 
      getProductReviews,
      getAverageRating 
    }}>
      {children}
    </ReviewContext.Provider>
  );
};