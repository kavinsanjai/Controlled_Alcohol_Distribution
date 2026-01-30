import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">Controlled Alcohol Distribution</h1>
        <p className="hero-subtitle">Secure Supply Chain Management System</p>
        
        <div className="login-options">
          <Link to="/vendor-login" className="login-card">
            <div className="icon-placeholder">🏭</div>
            <h3>Vendor Login</h3>
            <span className="link-text">Access Stock & Dispatch</span>
          </Link>

          <Link to="/seller-login" className="login-card">
            <div className="icon-placeholder">🛒</div>
            <h3>Seller Login</h3>
            <span className="link-text">Point of Sale & Verify</span>
          </Link>
        </div>
      </div>
      
      <div className="footer">
        &copy; 2026 CADS - Secure Government Portal
      </div>
    </div>
  );
};

export default Home;
