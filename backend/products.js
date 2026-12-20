
const express = require("express");
const router = express.Router();
const db = require("./db");

// Get all products
router.get("/", (req, res) => {
    db.query("SELECT * FROM products", (err, results) => {
        if (err) {
            return res.status(500).json({
                error: "Unable to fetch products"
            });
        }

        res.json({
            status: "Success",
            products: results
        });
    });
});

// Add a new product
router.post("/", (req, res) => {
    const { name, description, price, stock } = req.body;

    if (!name || price == null) {
        return res.status(400).json({
            error: "Product name and price are required"
        });
    }

    const sql = `
        INSERT INTO products (name, description, price, stock)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, description || "", price, stock || 0],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    error: "Unable to add product"
                });
            }

            res.status(201).json({
                status: "Success",
                message: "Product added successfully",
                productId: result.insertId
            });
        }
    );
});

module.exports = router;
