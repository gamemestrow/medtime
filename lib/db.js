// lib/db.js
import "server-only";
import mongoose from "mongoose";

// The connection URI: 
// - mongodb:// : Protocol
// - localhost:27017 : Host and default port for MongoDB
// - mydatabase : The name of the database you want to connect to. 
//                If it doesn't exist, MongoDB will create it on first write.
const dbURI = 'mongodb://127.0.0.1:27017/mydatabase'; 

// Use 127.0.0.1 instead of 'localhost' to avoid potential hostname resolution issues.

const connectDB = async () => {
    try {
        await mongoose.connect(dbURI);
        console.log('✅ MongoDB connected successfully to:', dbURI);
    } catch (error) {
        console.error('❌ MongoDB connection error:', error.message);
        // Exit process with failure code
        process.exit(1); 
    }
};

// Optionally, listen to connection events (more robust error handling)
const db = mongoose.connection;

db.on('error', (error) => {
    console.error('🔴 Mongoose connection error (after initial connection):', error);
});

db.on('disconnected', () => {
    console.log('⚫ Mongoose disconnected');
});

// Export the connection function to be used in your main application file
export {connectDB};