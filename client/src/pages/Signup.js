import React, { useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/users/signup', { name, email, password });
      login(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <div className="brand-big"><span className="accent">E</span>-Store Signup</div>
        <h2>Create your account</h2>
        <form onSubmit={submit}>
          <div className="form-row">
            <label>Name</label>
            <input className="input" placeholder="Full name" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input className="input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input className="input" type="password" placeholder="Choose a password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          {error && <div style={{ color: '#ff6b6b', marginBottom: 8 }}>{error}</div>}
          <div className="form-actions">
            <button className="btn" type="submit">Create account</button>
            <button type="button" className="btn ghost" onClick={() => { setName(''); setEmail(''); setPassword(''); }}>Clear</button>
          </div>
        </form>
      </div>
    </div>
  );
}
