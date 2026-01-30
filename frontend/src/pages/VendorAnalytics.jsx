import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const VendorAnalytics = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch('http://localhost:5000/api/vendor/analytics')
            .then(res => res.json())
            .then(setData)
            .catch(err => console.error(err));
    }, []);

    if (!data) return <div>Loading Analytics...</div>;

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

    return (
        <div className="analytics-container">
            <h2>Dashboard Analytics</h2>
            
            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Total Stock by Category</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={data.categoryData}
                                dataKey="totalStock"
                                nameKey="_id"
                                cx="50%"
                                cy="50%"
                                outerRadius={80}
                                fill="#8884d8"
                                label
                            >
                                {data.categoryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Top Stocked Brands</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data.topProducts}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="brand" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="quantity" fill="#82ca9d" name="Stock Qty" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <style>{`
                .analytics-container { padding: 20px; }
                .charts-grid { display: flex; gap: 20px; flex-wrap: wrap; margin-top: 20px; }
                .chart-card { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); flex: 1; min-width: 300px; }
                h3 { color: #555; margin-bottom: 20px; text-align: center; }
            `}</style>
        </div>
    );
};

export default VendorAnalytics;
