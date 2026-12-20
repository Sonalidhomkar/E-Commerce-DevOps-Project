
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const db = require("./db");

// Product routes
const productRoutes = require("./products");

app.use("/api/products", productRoutes);

// Home API
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to E-Commerce Application",
        status: "Running Successfully"
    });
});

// Health Check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "Healthy",
        application: "E-Commerce API"
    });
});

// Database Check API
app.get("/api/database", (req, res) => {
    db.query("SELECT 1", (err) => {
        if (err) {
            return res.status(500).json({
                status: "Failed",
                message: "Database connection error"
            });
        }

        res.json({
            status: "Connected",
            message: "MySQL Database Connected Successfully"
        });
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
