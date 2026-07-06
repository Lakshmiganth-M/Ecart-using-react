import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
 function ProductDetail({ items }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const product = items.find(item => item.id.toString() === id);

  if (!product) {
    return (
      <div className="error-state">
        <h2>Matrix Profile Refused</h2>
        <button className="back-link" onClick={() => navigate('/')}>← Return to Central Array</button>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {/* Backward Navigation Anchor */}
      <button className="back-link" onClick={() => navigate(-1)}>
        ← Return to previous directory
      </button>

      <div className="detail-card">
        <div className="detail-image-wrapper">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-content">
          <span className="badge">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="price">${parseFloat(product.price).toFixed(2)}</p>
          <hr />
          <h3>System Profile Narrative</h3>
          <p className="description">{product.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;