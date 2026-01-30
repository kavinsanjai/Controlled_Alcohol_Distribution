import React from 'react';
import ThreeFactorAuth from '../components/ThreeFactorAuth';
import { useNavigate } from 'react-router-dom';

const SellerLogin = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/seller-dashboard');
  };

  return (
    <ThreeFactorAuth userType="Seller" onLogin={handleLogin} />
  );
};

export default SellerLogin;
