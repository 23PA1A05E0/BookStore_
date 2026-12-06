const mongoose = require("mongoose");
const dns = require("dns");

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI environment variable is not set");
        }

        // Only override DNS outside production where local networks may block SRV lookups
        if (
            process.env.NODE_ENV !== "production" &&
            process.env.MONGO_URI.startsWith("mongodb+srv://")
        ) {
            try {
                dns.setServers(["8.8.8.8", "8.8.4.4"]);
            } catch (dnsErr) {
                console.warn("Warning: Could not set custom DNS servers, trying default resolution...", dnsErr.message);
            }
        }

        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000,
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("Database Connection Failed");
        console.error(error.message);
        process.exit(1);
    }
};

module.exports = connectDB;