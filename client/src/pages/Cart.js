import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CartPage() {
  const [state, dispatch] = useCart();
  const { user } = useAuth();
  const [serverCart, setServerCart] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchServerCart = async () => {
      if (!user) return;
      try {
        const res = await api.get('/cart');
        if (mounted && res.data) {
          // populate local cart when server cart present
          const items = res.data.products.map(p => ({
            _id: p.product._id,
            name: p.product.name,
            price: p.product.price,
            image: p.product.image,
            qty: p.quantity
          }));
          dispatch({ type: 'CLEAR' });
          items.forEach(i => dispatch({ type: 'ADD_ITEM', payload: { ...i, qty: i.qty } }));
          setServerCart(res.data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchServerCart();
    return () => mounted = false;
  }, [user]);

  const updateQty = (id, qty) => {
    if (qty <= 0) return dispatch({ type: 'REMOVE_ITEM', payload: { _id: id } });
    dispatch({ type: 'UPDATE_QTY', payload: { _id: id, qty } });
  };

  const remove = (id) => dispatch({ type: 'REMOVE_ITEM', payload: { _id: id } });

  const total = state.items.reduce((s, i) => s + (i.price || 0) * i.qty, 0);

  return (
    <div className="container">
      <h2>Your Cart</h2>
      {state.items.length === 0 ? (
        <div style={{ color: 'var(--muted)' }}>Your cart is empty</div>
      ) : (
        <div>
          <ul className="cart-list">
            {state.items.map(item => (
              <li key={item._id} className="cart-item">
                <img src={item.image || 'https://via.placeholder.com/80'} alt="" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{item.name}</div>
                  <div style={{ color: 'var(--muted)' }}>${(item.price || 0).toFixed(2)}</div>
                </div>
                <div>
                  <input type="number" value={item.qty} onChange={e => updateQty(item._id, Number(e.target.value))} style={{ width: 60 }} />
                </div>
                <div>
                  <button className="btn ghost" onClick={() => remove(item._id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 12, textAlign: 'right' }}>
            <strong>Total: ${total.toFixed(2)}</strong>
          </div>
        </div>
      )}
    </div>
  );
}
