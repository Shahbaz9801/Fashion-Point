import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category, onClick }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick(category.id);
    } else {
      navigate(`/products#${category.id}`);
    }
  };

  return (
    <div className="category-card" onClick={handleClick}>
      <div className="category-image">
        <img src={category.image} alt={category.name} />
        <div className="category-overlay">
          <span className="category-link">View Products</span>
        </div>
      </div>
      <div className="category-info">
        <h3 className="category-name">{category.name}</h3>
        <p className="category-desc">{category.description}</p>
        <button className="btn btn-outline">Browse Category</button>
      </div>
    </div>
  );
};

export default CategoryCard;