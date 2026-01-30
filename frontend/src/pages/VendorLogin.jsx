import React from 'react';
import ThreeFactorAuth from '../components/ThreeFactorAuth';
import { useNavigate } from 'react-router-dom';

const VendorLogin = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // In a real app, you'd validate credentials here first
    navigate('/vendor-dashboard');
  };

  return (
    <ThreeFactorAuth userType="Vendor" onLogin={handleLogin} />
  );
};

export default VendorLogin;
