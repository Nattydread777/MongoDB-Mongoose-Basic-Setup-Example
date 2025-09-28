// db.js - Corrected Connection File for Local DB

const mongoose = require('mongoose');
require('dotenv').config(); 

async function connectDB() {
    try {
        // Reads the local connection string from process.env.MONGODB_URI
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        
        // Success Message
        console.log(`📡 Local MongoDB Connected Successfully! Host: ${conn.connection.host}`);
    } catch (error) {
        // CRITICAL: This will now display the failure details if local DB is not running
        console.error(`❌ Local MongoDB Connection Error: ${error.message}`);
        
        // Exit the process if connection fails
        process.exit(1);
    }
}

module.exports = { connectDB, mongoose };