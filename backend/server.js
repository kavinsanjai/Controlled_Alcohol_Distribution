const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/alcohol_auth')
.then(() => console.log('✅ Connected to MongoDB (alcohol_auth)'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Vendor', 'Seller'], required: true },
  biometricId: { type: String, default: 'mock-bio-id' }
});

const User = mongoose.model('User', userSchema);

// Inventory Schema
const inventorySchema = new mongoose.Schema({
    category: String,
    brand: String,
    name: String,
    quantity: Number,
    wholesalePrice: Number, // Price sold to Shops
    retailPrice: Number,    // Price sold to Customers
    lastUpdated: { type: Date, default: Date.now }
});
const Inventory = mongoose.model('Inventory', inventorySchema);

// Shop Tracking Schema
const shopSchema = new mongoose.Schema({
    shopId: String,
    name: String,
    vendorUsername: String, // 'vendor01'
    area: String, // Area name like "Central Tirupur", "Avinashi Road Zone"
    location: {
        lat: Number,
        lng: Number
    },
    address: String,
    isActive: { type: Boolean, default: true }, // Shop operational status
    openingTime: String, // e.g., "10:00 AM"
    closingTime: String, // e.g., "10:00 PM"
    currentStockStatus: { type: String, enum: ['Good', 'Low', 'Critical'], default: 'Good' },
    lastStockUpdate: Date,
    monthlyRevenue: Number,
    todaysRevenue: Number,
    managerName: String,
    contact: String
});
const Shop = mongoose.model('Shop', shopSchema);

// Stock Request Schema
const stockRequestSchema = new mongoose.Schema({
    shopId: String,
    shopName: String,
    sellerUsername: String, // Seller who made the request
    vendorUsername: String, // Vendor responsible for this shop
    requestedItems: [{
        category: String,
        brand: String,
        name: String,
        quantity: Number
    }],
    status: { type: String, enum: ['Pending', 'Accepted', 'Rejected', 'Dispatched'], default: 'Pending' },
    requestDate: { type: Date, default: Date.now },
    responseDate: Date,
    notes: String
});
const StockRequest = mongoose.model('StockRequest', stockRequestSchema);

// Routes

// 1. Auth & Verification
app.post('/api/auth/validate-credentials', async (req, res) => {
  const { username, password, role } = req.body;
  try {
    const user = await User.findOne({ username, role });
    if (!user) return res.status(401).json({ success: false, message: 'User not found' });
    if (user.password !== password) return res.status(401).json({ success: false, message: 'Invalid password' });
    res.json({ success: true, step: 'biometric' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/auth/verify-biometric', async (req, res) => {
  setTimeout(() => res.json({ success: true }), 1000);
});

// 2. Vendor Inventory
app.get('/api/vendor/inventory', async (req, res) => {
    try {
        const items = await Inventory.find();
        res.json(items);
    } catch (err) { res.status(500).json({ error: 'DB Error' }); }
});

app.get('/api/vendor/search', async (req, res) => {
    const { q } = req.query;
    try {
        const regex = new RegExp(q, 'i');
        const items = await Inventory.find({ 
            $or: [{ name: regex }, { brand: regex }, { category: regex }] 
        });
        res.json(items);
    } catch (err) { res.status(500).json({ error: 'Search Error' }); }
});

app.get('/api/vendor/analytics', async (req, res) => {
    try {
        const categoryData = await Inventory.aggregate([
            { $group: { _id: '$category', totalStock: { $sum: '$quantity' } } }
        ]);
        const topProducts = await Inventory.find().sort({ quantity: -1 }).limit(5);
        res.json({ categoryData, topProducts });
    } catch (err) { res.status(500).json({ error: 'Analytics Error' }); }
});

// 3. Shop Tracking
app.get('/api/vendor/shops', async (req, res) => {
    const { vendor } = req.query;
    try {
        const query = vendor ? { vendorUsername: vendor } : {};
        const shops = await Shop.find(query);
        res.json(shops);
    } catch (err) { res.status(500).json({ error: 'Shops Fetch Error' }); }
});

// 5. Stock Request Endpoints
app.get('/api/vendor/requests', async (req, res) => {
    const { vendor } = req.query;
    try {
        const query = vendor ? { vendorUsername: vendor, status: { $in: ['Pending', 'Accepted'] } } : {};
        const requests = await StockRequest.find(query).sort({ requestDate: -1 });
        res.json(requests);
    } catch (err) { res.status(500).json({ error: 'Requests Fetch Error' }); }
});

app.post('/api/vendor/requests/:id/respond', async (req, res) => {
    const { id } = req.params;
    const { status, notes } = req.body; // status: 'Accepted' or 'Rejected'
    try {
        const request = await StockRequest.findByIdAndUpdate(
            id, 
            { status, notes, responseDate: new Date() },
            { new: true }
        );
        res.json({ success: true, request });
    } catch (err) { res.status(500).json({ error: 'Update Failed' }); }
});

// Seed Helper
app.get('/api/seed', (req, res) => {
    res.json({ message: 'Run node backend/seed.js' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
