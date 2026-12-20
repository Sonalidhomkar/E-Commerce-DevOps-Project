
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to E-Commerce Application",
        status: "Running Successfully"
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "Healthy",
        application: "E-Commerce API"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
