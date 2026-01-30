import React, { useState, useEffect } from 'react';
import { Package, Archive } from 'lucide-react';

const VendorInventory = () => {
    const [inventory, setInventory] = useState([]);
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'flow'

    useEffect(() => {
        fetch('http://localhost:5000/api/vendor/inventory')
            .then(res => res.json())
            .then(setInventory)
            .catch(err => console.error(err));
    }, []);

    // Helper to group data for "Flow Chart" View
    const getGroupedData = () => {
        const grouped = {};
        inventory.forEach(item => {
            if (!grouped[item.category]) grouped[item.category] = [];
            grouped[item.category].push(item);
        });
        return grouped;
    };

    return (
        <div className="inventory-container">
            <div className="inventory-header">
                <h2>Stock Inventory</h2>
                <div className="view-toggles">
                    <button 
                        className={viewMode === 'list' ? 'active' : ''} 
                        onClick={() => setViewMode('list')}
                    >List View</button>
                    <button 
                        className={viewMode === 'flow' ? 'active' : ''} 
                        onClick={() => setViewMode('flow')}
                    >Visual Flow</button>
                </div>
            </div>

            {viewMode === 'list' ? (
                <div className="inventory-table-card">
                    <table>
                        <thead>
                            <tr>
                                <th>Category</th>
                                <th>Brand</th>
                                <th>Name</th>
                                <th>Quantity</th>
                                <th>Wholesale ($)</th>
                                <th>Retail ($)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {inventory.map(item => (
                                <tr key={item._id}>
                                    <td><span className="badge">{item.category}</span></td>
                                    <td>{item.brand}</td>
                                    <td>{item.name}</td>
                                    <td style={{fontWeight:'bold', color: item.quantity < 50 ? 'red' : 'green'}}>
                                        {item.quantity}
                                    </td>
                                    <td>{item.wholesalePrice ? item.wholesalePrice.toFixed(2) : '-'}</td>
                                    <td>{item.retailPrice ? item.retailPrice.toFixed(2) : '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="flow-chart-container">
                    {/* Visual Tree / Flow Representation */}
                    <div className="root-node">WAREHOUSE</div>
                    <div className="connections-line"></div>
                    <div className="categories-row">
                        {Object.entries(getGroupedData()).map(([category, items]) => (
                            <div key={category} className="category-branch">
                                <div className="category-node">
                                    <Archive size={16} /> {category}
                                </div>
                                <div className="cat-line"></div>
                                <div className="items-cluster">
                                    {items.map(item => (
                                        <div key={item._id} className="item-leaf">
                                            <div className="item-name">{item.brand}</div>
                                            <div className="item-qty">{item.quantity} units</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <style>{`
                .inventory-container { padding: 20px; }
                .inventory-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
                .view-toggles button { padding: 8px 16px; margin-left: 10px; background: white; border: 1px solid #ccc; cursor: pointer; border-radius: 5px; }
                .view-toggles button.active { background: #007bff; color: white; border-color: #007bff; }
                
                .inventory-table-card { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
                table { width: 100%; border-collapse: collapse; }
                th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
                .badge { background: #e9ecef; padding: 4px 8px; border-radius: 4px; font-size: 0.85rem; }

                /* Simple CSS Flow Chart Logic */
                .flow-chart-container { display: flex; flex-direction: column; align-items: center; padding-bottom: 50px; overflow-x: auto;}
                .root-node { background: #2c3e50; color: white; padding: 10px 20px; border-radius: 8px; font-weight: bold; z-index: 2; }
                .connections-line { width: 2px; height: 30px; background: #ccc; }
                .categories-row { display: flex; gap: 40px; border-top: 2px solid #ccc; padding-top: 20px; position: relative; }
                .category-branch { display: flex; flex-direction: column; align-items: center; position: relative; }
                
                /* Connecting lines fix logic would benefit from more complex CSS or SVG, simplified here */
                .category-branch::before { content: ''; position: absolute; top: -22px; left: 50%; width: 2px; height: 22px; background: #ccc; }
                
                .category-node { background: #007bff; color: white; padding: 8px 15px; border-radius: 20px; display: flex; gap: 5px; align-items: center; font-size: 0.9rem; z-index: 2; white-space: nowrap; }
                .cat-line { width: 2px; height: 20px; background: #007bff; }
                .items-cluster { display: flex; flex-direction: column; gap: 10px; background: #f8f9fa; padding: 10px; border-radius: 8px; border: 1px dashed #ccc; }
                .item-leaf { background: white; border: 1px solid #eee; padding: 8px; border-radius: 4px; text-align: center; min-width: 100px; box-shadow: 0 2px 2px rgba(0,0,0,0.05); }
                .item-name { font-weight: bold; font-size: 0.85rem; }
                .item-qty { font-size: 0.8rem; color: #555; }
            `}</style>
        </div>
    );
};

export default VendorInventory;
