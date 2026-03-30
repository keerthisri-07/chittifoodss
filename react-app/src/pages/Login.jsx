import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

export default function Login() {
  const { user, login } = useAuth();
  const { show } = useNotification();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (user) navigate('/profile', { replace: true });
  }, [user, navigate]);

  if (user) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      show('Please provide both email and password.', 'error');
      return;
    }
    const result = login(email.trim(), password.trim());
    if (!result.ok) {
      show(result.msg, 'error');
      return;
    }
    show(result.msg, 'success');
    setTimeout(() => navigate('/'), 1000);
  };

  return (
    <main className="login-page">
      <div className="container">
        <div className="login-card">
          <h1>Welcome back</h1>
          <p className="login-subtitle">Login to continue ordering your favorite meals.</p>
          <form onSubmit={handleSubmit}>
            <label>
              <strong>Email</strong>
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </label>
            <label>
              <strong>Password</strong>
              <input type="password" placeholder="Your password" value={password} onChange={e => setPassword(e.target.value)} />
            </label>
            <button type="submit" className="btn btn-primary btn-block">Login</button>
          </form>
          <p className="login-footer">New here? <a href="#" onClick={(e) => { e.preventDefault(); show('Fill the form and click Login to create an account.', 'info'); }}>Create an account</a></p>
        </div>
      </div>
    </main>
  );
}
