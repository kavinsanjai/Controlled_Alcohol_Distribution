import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Search, LogOut, Map, Truck } from 'lucide-react';
import VendorAnalytics from './VendorAnalytics';
import VendorInventory from './VendorInventory';
import VendorTrack from './VendorTrack';
import VendorRequests from './VendorRequests';

const VendorDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('analytics'); // 'analytics', 'inventory', 'track', 'requests'
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    try {
        const res = await fetch(`http://localhost:5000/api/vendor/search?q=${searchQuery}`);
        const data = await res.json();
        setSearchResults(data);
    } catch (err) {
        console.error(err);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-area">
            <h2>🍷 VendorPortal</h2>
        </div>
        <nav className="nav-menu">
            <button 
                className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
                onClick={() => setActiveTab('analytics')}
            >
                <LayoutDashboard size={20} /> Dashboard
            </button>
            <button 
                className={`nav-item ${activeTab === 'inventory' ? 'active' : ''}`}
                onClick={() => setActiveTab('inventory')}
            >
                <Package size={20} /> Inventory Stock
            </button>
            <button 
                className={`nav-item ${activeTab === 'track' ? 'active' : ''}`}
                onClick={() => setActiveTab('track')}
            >
                <Map size={20} /> Track Shops
            </button>
            <button 
                className={`nav-item ${activeTab === 'requests' ? 'active' : ''}`}
                onClick={() => setActiveTab('requests')}
            >
                <Truck size={20} /> Stock Requests
            </button>
        </nav>
        <div className="logout-area">
            <button onClick={() => navigate('/')} className="logout-btn">
                <LogOut size={18} /> Logout
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Header with Search */}
        <header className="top-header">
            <h3>
                {activeTab === 'analytics' && 'Analytics Overview'}
                {activeTab === 'inventory' && 'Inventory Management'}
                {activeTab === 'track' && 'Shop Tracker Map'}
                {activeTab === 'requests' && 'Restock Request Management'}
            </h3>
            
            <div className="search-wrapper">
                <form onSubmit={handleSearch} className="search-bar">
                    <Search size={18} className="search-icon"/>
                    <input 
                        type="text" 
                        placeholder="Search alcohol stock..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && <button type="button" onClick={clearSearch} className="clear-btn">×</button>}
                </form>

                {/* Search Dropdown Results */}
                {searchResults.length > 0 && searchQuery && (
                    <div className="search-results-dropdown">
                        {searchResults.map(item => (
                            <div key={item._id} className="search-item">
                                <strong>{item.brand}</strong> - {item.name} 
                                <span className={item.quantity > 0 ? 'stock-ok' : 'stock-low'}>
                                    ({item.quantity} in stock)
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="content-area">
            {activeTab === 'analytics' && <VendorAnalytics />}
            {activeTab === 'inventory' && <VendorInventory />}
            {activeTab === 'track' && <VendorTrack />}
            {activeTab === 'requests' && <VendorRequests />}
        </div>
      </main>

      <style>{`
        .dashboard-layout { display: flex; height: 100vh; background-color: #f4f6f9; font-family: 'Segoe UI', sans-serif; }
        
        /* Sidebar */
        .sidebar { width: 250px; background: #2c3e50; color: white; display: flex; flex-direction: column; padding: 20px; }
        .logo-area { margin-bottom: 40px; text-align: center; }
        .nav-menu { display: flex; flex-direction: column; gap: 10px; flex: 1; }
        .nav-item { background: transparent; border: none; color: #adb5bd; padding: 12px 15px; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 10px; border-radius: 8px; font-size: 1rem; transition: all 0.3s; }
        .nav-item:hover, .nav-item.active { background: #34495e; color: white; }
        .logout-area button { background: #c0392b; color: white; border: none; width: 100%; padding: 12px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; }
        
        /* Main Area */
        .main-content { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
        
        /* Header */
        .top-header { background: white; padding: 15px 30px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 5px rgba(0,0,0,0.05); z-index: 10; }
        .search-wrapper { position: relative; width: 300px; }
        .search-bar { display: flex; align-items: center; background: #f1f3f5; padding: 8px 15px; border-radius: 20px; border: 1px solid #ced4da; }
        .search-bar input { border: none; background: transparent; outline: none; margin-left: 10px; width: 100%; }
        .clear-btn { background: none; border: none; cursor: pointer; font-size: 1.2rem; color: #999; }
        
        .search-results-dropdown { 
            position: absolute; top: 45px; left: 0; right: 0; 
            background: white; border: 1px solid #ddd; border-radius: 8px; 
            box-shadow: 0 5px 15px rgba(0,0,0,0.1); 
            max-height: 200px; overflow-y: auto;
        }
        .search-item { padding: 10px; border-bottom: 1px solid #eee; font-size: 0.9rem; }
        .search-item:hover { background: #f8f9fa; }
        .stock-ok { color: green; margin-left: 5px; font-size: 0.8rem; }
        .stock-low { color: red; margin-left: 5px; font-size: 0.8rem; }

        .content-area { flex: 1; overflow-y: auto; padding: 20px; }
      `}</style>
    </div>
  );
};

export default VendorDashboard;
