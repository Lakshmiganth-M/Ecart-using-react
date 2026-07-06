import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Home from '../pages/Home';
import ProductDetail from '../pages/ProductDetail';
import About from '../pages/About';
import Footer from './Footer';

function Header() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const [user, setUser] = useState(null); 
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setItems(response.data);
      } catch (err) {
        console.error("Critical: Live server extraction failed.", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const { username, password } = loginForm;

    if (username.trim().toLowerCase() === 'admin' && password === 'admin123') {
      setUser({ username: 'Administrator', role: 'admin' });
      setAuthError('');
    } else if (username.trim() && password === 'user123') {
      setUser({ username: username, role: 'user' });
      setAuthError('');
    } else {
      setAuthError('Access Denied. Use: admin/admin123 or anyName/user123');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setLoginForm({ username: '', password: '' });
  };

  const handleCreate = (newItem) => {
    const formatted = {
      ...newItem,
      id: items.length ? Math.max(...items.map(i => i.id)) + 1 : 1,
      price: parseFloat(newItem.price) || 0
    };
    setItems([formatted, ...items]);
  };

  const handleUpdate = (id, updatedFields) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, ...updatedFields, price: parseFloat(updatedFields.price) || 0 } : item
    ));
  };

  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  if (loading) {
    return <div className="spinner-container"><div className="spinner"></div></div>;
  }

  if (!user) {
    return (
      <div className="login-screen fade-in">
        <form onSubmit={handleLogin} className="login-card">
          <h2>📦 LEEMU STORE</h2>
          <p className="login-subtitle"></p>
          {authError && <div className="auth-error-banner">{authError}</div>}
          <div className="login-field-group">
            <label>User Identity</label>
            <input type="text" placeholder="Username" value={loginForm.username} onChange={e => setLoginForm({...loginForm, username: e.target.value})} required />
          </div>
          <div className="login-field-group">
            <label>Security Password</label>
            <input type="password" placeholder="Password" value={loginForm.password} onChange={e => setLoginForm({...loginForm, password: e.target.value})} required />
          </div>
          <button type="submit" className="btn login-submit-btn">Unlock Hub</button>
          {/* <div className="credentials-hint">
            <p><strong>Admin:</strong> admin / admin123</p>
            <p><strong>Customer:</strong> client / user123</p>
          </div> */}
        </form>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <header className="global-header">
        <div className="nav-container">
          <Link to="/" className="brand-logo" onClick={() => setSearch('')}>
            ⚜️ LEEMU STORE
          </Link>
          <nav className="nav-menu">
            <Link to="/">Catalog</Link>
            <Link to="/about">About</Link>
            <span className="user-badge">{user.role}</span>
            <button className="logout-inline-btn" onClick={handleLogout}>Exit</button>
          </nav>
        </div>
      </header>

      <main className="content-container">
        <Routes>
          <Route path="/" element={
            <Home 
              items={items} 
              search={search} 
              setSearch={setSearch} 
              userRole={user.role}
              onCreate={handleCreate}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          } />
          <Route path="/product/:id" element={<ProductDetail items={items} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
export default Header;