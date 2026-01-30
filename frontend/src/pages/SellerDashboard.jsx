import React from 'react';
import { useNavigate } from 'react-router-dom';

const SellerDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <header className="dashboard-header" style={{ background: '#28a745' }}>
        <h1>Seller Portal</h1>
        <div className="user-info">
          <span>Logged in as: Seller-001</span>
          <button onClick={() => navigate('/')} className="logout-btn">Logout</button>
        </div>
      </header>
      
      <main className="dashboard-content">
        <section className="stats-cards">
            <div className="card">
                <h3>Today's Sales</h3>
                <p className="highlight">$ 450.00</p>
            </div>
            <div className="card">
                <h3>Verification Requests</h3>
                <p className="highlight">12 Pending</p>
            </div>
        </section>

        <section className="action-area">
            <h2>Buyer Verification Interface</h2>
            <div className="verification-box">
                <input type="text" placeholder="Scan Buyer ID or Enter Number" className="id-input" />
                <button className="verify-btn">Verify Age & Limit</button>
            </div>
            
            <div className="table-placeholder">
                <h3>Recent Transactions</h3>
                <div className="mock-row"><span>Trans #9921 - Verified</span> <span className="status success">Approved</span></div>
                <div className="mock-row"><span>Trans #9920 - Failed</span> <span className="status error">Denied</span></div>
            </div>
        </section>
      </main>

      <style>{`
        .dashboard-container { font-family: sans-serif; height: 100vh; background-color: #f4f6f8; }
        .dashboard-header { background: #28a745; color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
        .logout-btn { background: rgba(255,255,255,0.2); border: none; color: white; padding: 5px 15px; cursor: pointer; border-radius: 4px; }
        .dashboard-content { padding: 2rem; max-width: 1200px; margin: 0 auto; }
        .stats-cards { display: flex; gap: 20px; margin-bottom: 30px; }
        .card { background: white; padding: 20px; border-radius: 8px; flex: 1; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
        .highlight { font-size: 1.5rem; font-weight: bold; color: #333; }
        .action-area { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
        .verification-box { display: flex; gap: 10px; margin-bottom: 20px; }
        .id-input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 16px; }
        .verify-btn { padding: 10px 20px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 16px; }
        .table-placeholder { padding: 10px; background: #f9f9f9; border-radius: 4px; }
        .mock-row { display: flex; justify-content: space-between; padding: 10px; background: white; margin-top: 10px; border-bottom: 1px solid #eee; }
        .status.success { color: green; font-weight: bold; }
        .status.error { color: red; font-weight: bold; }
      `}</style>
    </div>
  );
};

export default SellerDashboard;
