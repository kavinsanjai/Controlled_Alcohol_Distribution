import React, { useState } from 'react';
import ThreeFactorAuth from '../components/ThreeFactorAuth';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const [userType, setUserType] = useState('Vendor'); // Default to Vendor
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    // Navigate based on current user type
    if (userType === 'Vendor') {
      navigate('/vendor-dashboard');
    } else {
      navigate('/seller-dashboard');
    }
  };

  const toggleUserType = () => {
    setUserType(prev => prev === 'Vendor' ? 'Seller' : 'Vendor');
  };

  return (
    <div className="login-page-container">
      <div className="top-right-toggle">
        <button className="toggle-btn" onClick={toggleUserType}>
          Switch to {userType === 'Vendor' ? 'Seller' : 'Vendor'} Login
        </button>
      </div>
      
      <div className="login-content">
        <ThreeFactorAuth 
            userType={userType} 
            onLogin={handleLoginSuccess}
        />
      </div>
    </div>
  );
};

export default LoginPage;
