import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-about">
          <h3>ChittiFoodss</h3>
          <p>Home-cooked meals, student-friendly pricing, and hot delivery in minutes.</p>
        </div>
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: support@chittifoodss.example</p>
          <p>Phone: +91 98765 43210</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/menu">Menu</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>
      <div className="footer-bar">
        <p>© {new Date().getFullYear()} ChittiFoodss. All rights reserved.</p>
      </div>
    </footer>
  );
}
