import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image || 'https://via.placeholder.com/400'} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description?.slice(0, 90)}</p>
      <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontWeight: 700 }}>${(product.price || 0).toFixed(2)}</div>
        <Link to={`/product/${product._id}`} className="btn">View</Link>
      </div>
    </div>
  );
}
