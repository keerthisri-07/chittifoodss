import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const { show } = useNotification();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');

  useEffect(() => {
    if (!user) {
      show('Please login first.', 'error');
      navigate('/login', { replace: true });
    }
  }, [user, show, navigate]);

  if (!user) return null;

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name: name.trim(), phone: phone.trim(), address: address.trim() });
    show('Profile updated successfully! ✅', 'success');
  };

  const handleLogout = () => {
    logout();
    show('Logged out successfully.', 'info');
    setTimeout(() => navigate('/'), 800);
  };

  const initial = (user.name || user.email[0]).charAt(0).toUpperCase();

  return (
    <main className="profile-page">
      <div className="container">
        <div className="section-header"><h1>My Profile</h1><p>Manage your account details and preferences.</p></div>
        <div className="profile-layout">
          <div className="profile-card">
            <div className="profile-avatar">{initial}</div>
            <h2 className="profile-name">{user.name || user.email.split('@')[0]}</h2>
            <p className="profile-email">{user.email}</p>
            {user.joinedAt && <p className="profile-joined">Member since {new Date(user.joinedAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>}
          </div>

          <div className="profile-details-card">
            <h2>Account Details</h2>
            <form onSubmit={handleSave}>
              <label>Full Name<input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" /></label>
              <label>Email<input type="email" value={user.email} disabled /></label>
              <label>Phone<input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" /></label>
              <label>Default Address<textarea rows={3} value={address} onChange={e => setAddress(e.target.value)} placeholder="Your delivery address" /></label>
              <button type="submit" className="btn btn-primary btn-block">Save Changes</button>
            </form>
          </div>

          <div className="profile-actions-card">
            <h2>Quick Actions</h2>
            <div className="profile-actions">
              <Link to="/orders" className="profile-action-btn"><span className="action-icon">📦</span><span>My Orders</span></Link>
              <Link to="/cart" className="profile-action-btn"><span className="action-icon">🛒</span><span>My Cart</span></Link>
              <Link to="/menu" className="profile-action-btn"><span className="action-icon">🍽️</span><span>Browse Menu</span></Link>
              <button className="profile-action-btn logout-btn" onClick={handleLogout}><span className="action-icon">🚪</span><span>Logout</span></button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
