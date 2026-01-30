const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/alcohol_auth')
.then(() => {
    console.log('✅ Connected to MongoDB for Seeding');
    seedDB();
})
.catch(err => {
    console.error(err);
    process.exit(1);
});

// Schemas (Must match server.js)
const User = mongoose.model('User', new mongoose.Schema({
  username: String, password: String, role: String, biometricId: String
}));

const Inventory = mongoose.model('Inventory', new mongoose.Schema({
    category: String, brand: String, name: String, quantity: Number, 
    wholesalePrice: Number, retailPrice: Number, lastUpdated: Date
}));

const Shop = mongoose.model('Shop', new mongoose.Schema({
    shopId: String, name: String, vendorUsername: String, area: String,
    location: { lat: Number, lng: Number },
    address: String, isActive: Boolean, openingTime: String, closingTime: String,
    currentStockStatus: String, lastStockUpdate: Date, 
    monthlyRevenue: Number, todaysRevenue: Number,
    managerName: String, contact: String
}));

const StockRequest = mongoose.model('StockRequest', new mongoose.Schema({
    shopId: String, shopName: String, sellerUsername: String, vendorUsername: String,
    requestedItems: Array, status: String, requestDate: Date, responseDate: Date, notes: String
}));

const seedDB = async () => {
    try {
        await User.deleteMany({});
        await Inventory.deleteMany({});
        await Shop.deleteMany({});
        await StockRequest.deleteMany({});
        
        console.log('🗑️  Cleared Data');

        // Users
        await User.create([
            { username: 'vendor01', password: 'password123', role: 'Vendor' },
            { username: 'seller01', password: 'password123', role: 'Seller' }
        ]);

        // Inventory
        await Inventory.create([
            { category: 'Whiskey', brand: 'Jack Daniels', name: 'Old No. 7', quantity: 150, wholesalePrice: 28.00, retailPrice: 35.00 },
            { category: 'Whiskey', brand: 'Jameson', name: 'Irish Whiskey', quantity: 80, wholesalePrice: 22.00, retailPrice: 28.50 },
            { category: 'Whiskey', brand: 'Johnnie Walker', name: 'Black Label', quantity: 45, wholesalePrice: 38.00, retailPrice: 48.00 },
            { category: 'Vodka', brand: 'Absolut', name: 'Original', quantity: 200, wholesalePrice: 18.00, retailPrice: 24.00 },
            { category: 'Vodka', brand: 'Grey Goose', name: 'Premium', quantity: 60, wholesalePrice: 42.00, retailPrice: 52.00 },
            { category: 'Rum', brand: 'Bacardi', name: 'Superior', quantity: 120, wholesalePrice: 15.00, retailPrice: 19.00 },
            { category: 'Rum', brand: 'Captain Morgan', name: 'Spiced Gold', quantity: 90, wholesalePrice: 16.00, retailPrice: 21.00 },
            { category: 'Beer', brand: 'Heineken', name: 'Lager', quantity: 500, wholesalePrice: 1.80, retailPrice: 2.50 },
            { category: 'Beer', brand: 'Corona', name: 'Extra', quantity: 450, wholesalePrice: 2.00, retailPrice: 2.80 },
            { category: 'Tequila', brand: 'Patron', name: 'Silver', quantity: 30, wholesalePrice: 45.00, retailPrice: 55.00 },
        ]);

        // Shops (Tirupur Area)
        await Shop.create([
            {
                shopId: 'S001', name: 'Tirupur Central Wines', vendorUsername: 'vendor01',
                area: 'Central Tirupur', location: { lat: 11.1085, lng: 77.3411 },
                address: '123 Kumaran Rd, Tirupur', isActive: true,
                openingTime: '10:00 AM', closingTime: '10:00 PM',
                currentStockStatus: 'Good', monthlyRevenue: 45000, todaysRevenue: 1200,
                managerName: 'Ramesh', contact: '9876543210'
            },
            {
                shopId: 'S002', name: 'Avinashi Road Spirits', vendorUsername: 'vendor01',
                area: 'Avinashi Road Zone', location: { lat: 11.1150, lng: 77.3500 },
                address: '45 Avinashi Rd, Tirupur', isActive: true,
                openingTime: '9:30 AM', closingTime: '10:30 PM',
                currentStockStatus: 'Low', monthlyRevenue: 32000, todaysRevenue: 850,
                managerName: 'Suresh', contact: '9876543211'
            },
            {
                shopId: 'S003', name: 'PN Road Liquor Mart', vendorUsername: 'vendor01',
                area: 'PN Road District', location: { lat: 11.1200, lng: 77.3300 },
                address: '88 PN Road, Tirupur', isActive: false,
                openingTime: '10:00 AM', closingTime: '9:00 PM',
                currentStockStatus: 'Good', monthlyRevenue: 55000, todaysRevenue: 0,
                managerName: 'Kumar', contact: '9876543212'
            },
            {
                shopId: 'S004', name: 'Palladam Road Outlet', vendorUsername: 'vendor01',
                area: 'Palladam Road', location: { lat: 11.0950, lng: 77.3450 },
                address: '12 Palladam Rd, Tirupur', isActive: true,
                openingTime: '10:00 AM', closingTime: '11:00 PM',
                currentStockStatus: 'Critical', monthlyRevenue: 28000, todaysRevenue: 400,
                managerName: 'Dinesh', contact: '9876543213'
            },
            {
                shopId: 'S005', name: 'Kangayam Cross Shop', vendorUsername: 'vendor01',
                area: 'Kangayam Junction', location: { lat: 11.0900, lng: 77.3600 },
                address: '56 Kangayam Rd, Tirupur', isActive: true,
                openingTime: '9:00 AM', closingTime: '10:00 PM',
                currentStockStatus: 'Good', monthlyRevenue: 38000, todaysRevenue: 950,
                managerName: 'Ganesh', contact: '9876543214'
            }
        ]);

        // Stock Requests (Sellers requesting stock from vendors)
        await StockRequest.create([
            {
                shopId: 'S002', shopName: 'Avinashi Road Spirits', 
                sellerUsername: 'seller01', vendorUsername: 'vendor01',
                requestedItems: [
                    { category: 'Whiskey', brand: 'Jack Daniels', name: 'Old No. 7', quantity: 50 },
                    { category: 'Vodka', brand: 'Absolut', name: 'Original', quantity: 30 }
                ],
                status: 'Pending', requestDate: new Date(Date.now() - 2*60*60*1000) // 2 hours ago
            },
            {
                shopId: 'S004', shopName: 'Palladam Road Outlet',
                sellerUsername: 'seller01', vendorUsername: 'vendor01',
                requestedItems: [
                    { category: 'Beer', brand: 'Heineken', name: 'Lager', quantity: 100 },
                    { category: 'Rum', brand: 'Bacardi', name: 'Superior', quantity: 40 }
                ],
                status: 'Pending', requestDate: new Date(Date.now() - 5*60*60*1000) // 5 hours ago
            },
            {
                shopId: 'S005', shopName: 'Kangayam Cross Shop',
                sellerUsername: 'seller01', vendorUsername: 'vendor01',
                requestedItems: [
                    { category: 'Whiskey', brand: 'Jameson', name: 'Irish Whiskey', quantity: 20 }
                ],
                status: 'Accepted', requestDate: new Date(Date.now() - 24*60*60*1000), // Yesterday
                responseDate: new Date(Date.now() - 20*60*60*1000),
                notes: 'Approved for dispatch'
            }
        ]);

        console.log('✅ Database Seeded Successfully');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};
