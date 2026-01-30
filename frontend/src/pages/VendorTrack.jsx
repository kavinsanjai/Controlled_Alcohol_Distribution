import React, { useState, useEffect } from 'react';
import { MapPin, Store, AlertCircle, TrendingUp, X } from 'lucide-react';

const VendorTrack = () => {
    const [shops, setShops] = useState([]);
    const [selectedShop, setSelectedShop] = useState(null);

    useEffect(() => {
        // Fetch shops for the logged-in vendor (hardcoded vendor01 for demo)
        fetch('http://localhost:5000/api/vendor/shops?vendor=vendor01')
            .then(res => res.json())
            .then(setShops)
            .catch(err => console.error(err));
    }, []);

    // Simple normalization function to convert Lat/Lng to Top/Left %
    // Area roughly: Lat 11.08 - 11.13, Lng 77.32 - 77.37
    // Adjust these bounds based on your seed data to fit them in the box
    const getPosition = (lat, lng) => {
        const minLat = 11.08; const maxLat = 11.13;
        const minLng = 77.32; const maxLng = 77.37;
        
        let top = ((maxLat - lat) / (maxLat - minLat)) * 100;
        let left = ((lng - minLng) / (maxLng - minLng)) * 100;
        
        // Clamp to 10-90% to keep inside
        return {
            top: `${Math.max(10, Math.min(90, top))}%`,
            left: `${Math.max(10, Math.min(90, left))}%`
        };
    };

    return (
        <div className="track-container">
            <div className="track-header">
                <h2>Region Tracker (Tirupur Zone)</h2>
                <div className="stats-pill">
                    <span>Active Shops: <strong>{shops.length}</strong></span>
                    <span>Total Revenue: <strong>${shops.reduce((a,b) => a + (b.monthlyRevenue||0), 0).toLocaleString()}</strong></span>
                </div>
            </div>

            <div className="map-wrapper">
                {/* CSS Map Background - Simulated Terrain */}
                <div className="map-background">
                    <div className="road-1"></div>
                    <div className="road-2"></div>
                    <div className="river"></div>
                    
                    {shops.map(shop => {
                        const pos = getPosition(shop.location.lat, shop.location.lng);
                        return (
                            <div 
                                key={shop._id} 
                                className={`map-pin ${selectedShop?._id === shop._id ? 'active' : ''} status-${shop.currentStockStatus.toLowerCase()}`}
                                style={{ top: pos.top, left: pos.left }}
                                onClick={() => setSelectedShop(shop)}
                                title={shop.name}
                            >
                                <MapPin size={24} fill="currentColor" />
                            </div>
                        );
                    })}
                </div>

                {/* Shop Details Panel */}
                {selectedShop && (
                    <div className="shop-details-panel">
                        <button className="close-btn" onClick={() => setSelectedShop(null)}>
                            <X size={18} />
                        </button>
                        <div className="panel-header">
                            <div className="icon-box"><Store size={24} /></div>
                            <div>
                                <h3>{selectedShop.name}</h3>
                                <p className="sub-text">{selectedShop.area}</p>
                                <p className="sub-text" style={{fontSize: '0.75rem'}}>{selectedShop.address}</p>
                            </div>
                        </div>

                        <div className="panel-stats">
                            <div className="stat-row">
                                <label>Status</label>
                                {selectedShop.isActive ? (
                                    <span className={`status-tag active-open`}>Open (Active)</span>
                                ) : (
                                    <span className={`status-tag inactive-closed`}>Closed (Inactive)</span>
                                )}
                            </div>
                            <div className="stat-row">
                                <label>Hours</label>
                                <span>{selectedShop.openingTime} - {selectedShop.closingTime}</span>
                            </div>
                            <div className="stat-row">
                                <label>Stock Level</label>
                                <span className={`status-tag ${selectedShop.currentStockStatus.toLowerCase()}`}>
                                    {selectedShop.currentStockStatus}
                                </span>
                            </div>
                            <div className="stat-row">
                                <label>Today's Rev</label>
                                <span className="money">${selectedShop.todaysRevenue}</span>
                            </div>
                            <div className="stat-row">
                                <label>Monthly Rev</label>
                                <span className="money">${selectedShop.monthlyRevenue.toLocaleString()}</span>
                            </div>
                            <div className="stat-row">
                                <label>Manager</label>
                                <span>{selectedShop.managerName}</span>
                            </div>
                            <div className="stat-row">
                                <label>Contact</label>
                                <span>{selectedShop.contact}</span>
                            </div>
                        </div>

                        {/* Audit Log only - Restock button removed (moved to Requests page) */}
                        <div className="actions">
                            <button className="action-btn secondary" style={{width: '100%'}}>View Audit Log</button>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .track-container { padding: 20px; height: 100%; display: flex; flex-direction: column; }
                .track-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
                .stats-pill { background: white; padding: 10px 20px; border-radius: 20px; display: flex; gap: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
                
                .map-wrapper { flex: 1; border: 2px solid #e0e0e0; border-radius: 12px; position: relative; overflow: hidden; background: #eef2f3; }
                
                /* Simulated Map Graphics */
                .map-background { width: 100%; height: 100%; position: relative; background-image: radial-gradient(#ddd 1px, transparent 1px); background-size: 20px 20px; }
                .road-1 { position: absolute; top: 40%; left: 0; width: 100%; height: 20px; background: #dcdcdc; transform: rotate(5deg); box-shadow: 0 0 5px rgba(0,0,0,0.1); }
                .road-2 { position: absolute; top: 0; left: 60%; width: 20px; height: 100%; background: #dcdcdc; transform: rotate(-15deg); }
                .river { position: absolute; bottom: 10%; left: 0; width: 100%; height: 40px; background: #a2d9ff; opacity: 0.6; transform: skewY(-5deg); }

                /* Pins */
                .map-pin { position: absolute; cursor: pointer; transform: translate(-50%, -100%); transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
                .map-pin:hover { transform: translate(-50%, -110%) scale(1.1); }
                .map-pin.status-good { color: #2ecc71; }
                .map-pin.status-medium { color: #f1c40f; }
                .map-pin.status-low { color: #e67e22; }
                .map-pin.status-critical { color: #e74c3c; animation: pulse 2s infinite; }
                .map-pin.active { color: #3498db; z-index: 10; transform: translate(-50%, -120%) scale(1.3); filter: drop-shadow(0 5px 5px rgba(0,0,0,0.3)); }
                
                 /* Inactive Shop Style (Greyscale/Disabled Look) */
                .map-pin.shop-inactive { color: #7f8c8d !important; filter: grayscale(100%); opacity: 0.7; }

                @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }

                /* Details Panel */
                .shop-details-panel { 
                    position: absolute; top: 20px; right: 20px; width: 300px; 
                    background: white; border-radius: 10px; padding: 20px;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                    animation: slideIn 0.3s ease-out;
                    z-index: 20;
                }
                @keyframes slideIn { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
                
                .close-btn { position: absolute; top: 10px; right: 10px; background: none; border: none; cursor: pointer; color: #999; }
                .panel-header { display: flex; align-items: flex-start; gap: 15px; margin-bottom: 20px; }
                .icon-box { background: #f0f4f8; padding: 10px; border-radius: 8px; color: #2c3e50; }
                .sub-text { font-size: 0.8rem; color: #7f8c8d; margin-top: 5px; }
                
                .panel-stats { display: flex; flex-direction: column; gap: 12px; }
                .stat-row { display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; border-bottom: 1px dashed #eee; padding-bottom: 8px; }
                .status-tag { padding: 2px 8px; border-radius: 10px; font-size: 0.8rem; font-weight: bold; background: #eee; }
                .status-tag.good { background: #d4edda; color: #155724; }
                .status-tag.low { background: #fff3cd; color: #856404; }
                .status-tag.critical { background: #f8d7da; color: #721c24; }
                .status-tag.active-open { background: #d1e7dd; color: #0f5132; }
                .status-tag.inactive-closed { background: #f8d7da; color: #842029; }
                .money { font-family: monospace; font-weight: bold; }

                .actions { display: flex; gap: 10px; margin-top: 20px; }
                .action-btn { flex: 1; padding: 10px; border: none; border-radius: 6px; cursor: pointer; font-size: 0.85rem; transition: background 0.2s; }
                .secondary { background: #f1f1f1; color: #555; }
                .secondary:hover { background: #e0e0e0; }
            `}</style>
        </div>
    );
};

export default VendorTrack;
