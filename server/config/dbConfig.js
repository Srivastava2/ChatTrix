const mongoose = require('mongoose');

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/chattrix';

// Attempt connection to configured URI with a fast failover to local MongoDB
mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 4000 }).catch(async (err) => {
    console.log('Remote MongoDB connection unavailable:', err.message);
    if (!mongoUri.includes('127.0.0.1') && !mongoUri.includes('localhost')) {
        console.log('Falling back to local MongoDB at mongodb://127.0.0.1:27017/chattrix');
        try {
            await mongoose.connect('mongodb://127.0.0.1:27017/chattrix');
        } catch (localErr) {
            console.error('Local MongoDB connection failed:', localErr.message);
        }
    }
});

const db = mongoose.connection;

db.on('connected', () => {
    console.log('DB Connection Successful');
});

db.on('error', (err) => {
    console.log('DB Connection Error:', err.message);
});

module.exports = db;
