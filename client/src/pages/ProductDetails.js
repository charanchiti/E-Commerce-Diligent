import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [state, dispatch] = useCart();

  useEffect(() => {
    let mounted = true;
    api.get(`/products/${id}`)
      .then(res => { if (mounted) setProduct(res.data); })
      .catch(err => console.error(err))
      .finally(() => { if (mounted) setLoading(false); });
    return () => mounted = false;
  }, [id]);

  const addToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: { ...product, qty: 1 } });
    navigate('/cart');
  };

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found</div>;

  return (
      <div className="container">
        <div className="product-layout">
          <img src={product.image || 'https://via.placeholder.com/600'} alt={product.name} />
          <div>
            <h2>{product.name}</h2>
            <p style={{ color: 'var(--muted)' }}>{product.description}</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 12 }}>${(product.price || 0).toFixed(2)}</p>
            <p style={{ color: 'var(--muted)', marginTop: 6 }}>In stock: {product.countInStock}</p>
            <div style={{ marginTop: 18 }}>
              <button className="btn" onClick={addToCart}>Add to cart</button>
            </div>
          </div>
        </div>
      </div>
  );
}
