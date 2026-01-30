import React, { useState, useEffect } from 'react';
import { Truck, CheckCircle, XCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react';

const VendorRequests = () => {
    const [requests, setRequests] = useState([]);
    const [expandedId, setExpandedId] = useState(null);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/vendor/requests?vendor=vendor01');
            const data = await res.json();
            setRequests(data);
        } catch (err) {
            console.error('Failed to load requests:', err);
        }
    };

    const handleAction = async (id, status) => {
        try {
            const res = await fetch(`http://localhost:5000/api/vendor/requests/${id}/respond`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ 
                    status, 
                    notes: status === 'Accepted' ? 'Dispatcher assigned' : 'Stock unavailable' 
                })
            });
            if (res.ok) {
                // Update UI locally
                setRequests(prev => prev.map(req => 
                    req._id === id ? { ...req, status, responseDate: new Date() } : req
                ));
            }
        } catch (err) {
            console.error(err);
        }
    };

    // Helper to format date
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
    };

    return (
        <div className="requests-container">
            <h2>Stock Requests Queue</h2>
            
            <div className="requests-list">
                {requests.length === 0 && <p className="empty-state">No pending requests found.</p>}
                
                {requests.map(req => (
                    <div key={req._id} className={`request-card status-${req.status.toLowerCase()}`}>
                        <div className="card-header" onClick={() => setExpandedId(expandedId === req._id ? null : req._id)}>
                            <div className="header-left">
                                <span className={`status-badge ${req.status.toLowerCase()}`}>{req.status}</span>
                                <span className="shop-name">{req.shopName}</span>
                            </div>
                            <div className="header-right">
                                <span className="date"><Clock size={14} /> {formatDate(req.requestDate)}</span>
                                {expandedId === req._id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                            </div>
                        </div>

                        {expandedId === req._id && (
                            <div className="card-body">
                                <div className="items-list">
                                    <h4>Requested Items:</h4>
                                    <ul>
                                        {req.requestedItems.map((item, idx) => (
                                            <li key={idx}>
                                                <strong>{item.quantity} units</strong> - {item.brand} {item.name} ({item.category})
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {req.status === 'Pending' && (
                                    <div className="action-footer">
                                        <button className="btn-reject" onClick={() => handleAction(req._id, 'Rejected')}>
                                            <XCircle size={18} /> Reject
                                        </button>
                                        <button className="btn-accept" onClick={() => handleAction(req._id, 'Accepted')}>
                                            <CheckCircle size={18} /> Accept & Dispatch
                                        </button>
                                    </div>
                                )}
                                {req.status === 'Accepted' && (
                                    <div className="response-info">
                                        <p><CheckCircle size={14} color="green"/> Request approved on {formatDate(req.responseDate)}</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <style>{`
                .requests-container { padding: 20px; max-width: 800px; margin: 0 auto; }
                .requests-list { display: flex; flex-direction: column; gap: 15px; margin-top: 20px; }
                .empty-state { text-align: center; color: #777; margin-top: 50px; }

                .request-card { background: white; border-radius: 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); overflow: hidden; border-left: 5px solid #ccc; transition: all 0.2s; }
                .request-card.status-pending { border-left-color: #f1c40f; }
                .request-card.status-accepted { border-left-color: #2ecc71; opacity: 0.8; }
                .request-card.status-rejected { border-left-color: #e74c3c; opacity: 0.8; }

                .card-header { display: flex; justify-content: space-between; align-items: center; padding: 15px 20px; cursor: pointer; background: #fff; }
                .card-header:hover { background: #fafafa; }
                .header-left { display: flex; align-items: center; gap: 15px; }
                .header-right { display: flex; align-items: center; gap: 15px; color: #777; font-size: 0.9rem; }
                
                .shop-name { font-weight: bold; font-size: 1.05rem; }
                .status-badge { padding: 4px 10px; border-radius: 12px; font-size: 0.75rem; font-weight: bold; text-transform: uppercase; }
                .status-badge.pending { background: #fff3cd; color: #856404; }
                .status-badge.accepted { background: #d4edda; color: #155724; }
                .status-badge.rejected { background: #f8d7da; color: #721c24; }

                .card-body { padding: 0 20px 20px; background: #fff; border-top: 1px solid #f0f0f0; }
                .items-list { margin: 15px 0; }
                .items-list h4 { margin-bottom: 10px; font-size: 0.95rem; color: #555; }
                .items-list ul { list-style: none; padding: 0; }
                .items-list li { padding: 5px 0; border-bottom: 1px dashed #eee; font-size: 0.9rem; }
                .items-list li:last-child { border-bottom: none; }

                .action-footer { display: flex; justify-content: flex-end; gap: 15px; margin-top: 15px; }
                .btn-accept, .btn-reject { display: flex; align-items: center; gap: 8px; padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; transition: opacity 0.2s; }
                .btn-accept { background: #2ecc71; color: white; }
                .btn-reject { background: #e74c3c; color: white; }
                .btn-accept:hover, .btn-reject:hover { opacity: 0.9; }

                .response-info { margin-top: 10px; font-size: 0.9rem; color: #27ae60; font-style: italic; }
            `}</style>
        </div>
    );
};

export default VendorRequests;
