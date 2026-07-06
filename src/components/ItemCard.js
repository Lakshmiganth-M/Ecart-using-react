import React from 'react';
import { Link } from 'react-router-dom';

function ItemCard({ id, title, price, category, image }) {
  return (
    <div className="item-card">
      <div className="image-container">
        <img src={image} alt={title} />
      </div>
      <div className="card-info">
        <span className="card-category">{category || 'luxury'}</span>
        <h3>{title}</h3>
        <div className="card-footer">
          <span className="card-price">${parseFloat(price).toFixed(2)}</span>
          <Link to={`/product/${id}`} className="view-link">Inspect ↗</Link>
        </div>
      </div>
    </div>
  );
}
export default ItemCard;