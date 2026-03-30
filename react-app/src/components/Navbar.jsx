import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useTheme } from '../contexts/ThemeContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const { theme, toggle } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const close = (e) => { if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false); };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="brand" to="/">ChittiFoodss</Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/cart">Cart <span className="badge">{count}</span></Link>
          <Link to="/orders">Orders</Link>

          {user ? (
            <div className="nav-profile" ref={dropdownRef}>
              <button className="nav-avatar" onClick={(e) => { e.stopPropagation(); setDropdownOpen(o => !o); }} aria-label="Profile menu">
                {(user.name || user.email[0]).charAt(0).toUpperCase()}
              </button>
              <div className={`nav-profile-dropdown${dropdownOpen ? ' open' : ''}`}>
                <div className="dropdown-header">
                  <span className="dropdown-name">{user.name || user.email.split('@')[0]}</span>
                  <span className="dropdown-email">{user.email}</span>
                </div>
                <div className="dropdown-divider" />
                <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>👤 My Profile</Link>
                <Link to="/orders" className="dropdown-item" onClick={() => setDropdownOpen(false)}>📦 My Orders</Link>
                <Link to="/cart" className="dropdown-item" onClick={() => setDropdownOpen(false)}>🛒 My Cart</Link>
                <div className="dropdown-divider" />
                <button className="dropdown-item dropdown-logout" onClick={() => { logout(); setDropdownOpen(false); }}>🚪 Logout</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="btn btn-outline">Login</Link>
          )}

          <button className="theme-toggle" onClick={toggle} aria-label="Toggle dark mode">
            <span className="icon-sun">☀️</span>
            <span className="icon-moon">🌙</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
