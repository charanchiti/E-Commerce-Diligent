import React, { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    api.get('/products')
      .then(res => { if (mounted) setProducts(res.data); })
      .catch(err => console.error(err))
      .finally(() => { if (mounted) setLoading(false); });
    return () => mounted = false;
  }, []);

  if (loading) return <div className="container">Loading products...</div>;

  return (
    <div className="container">
      <h2 style={{ marginBottom: 12 }}>Trending products</h2>
      <div className="grid">
        {products.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  );
}
