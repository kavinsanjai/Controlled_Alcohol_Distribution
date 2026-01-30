import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import VendorDashboard from './pages/VendorDashboard';
import SellerDashboard from './pages/SellerDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/vendor-dashboard" element={<VendorDashboard />} />
        <Route path="/seller-dashboard" element={<SellerDashboard />} />
        {/* Redirect old routes manually if hit directly */}
        <Route path="/vendor-login" element={<Navigate to="/" replace />} />
        <Route path="/seller-login" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
