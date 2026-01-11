const express = require('express');
const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
    try {
        const result = await req.db.query('SELECT * FROM products');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create Product (Simplified, no auth check for now)
router.post('/', async (req, res) => {
    const { name, price, description, stock } = req.body;
    try {
        const result = await req.db.query(
            'INSERT INTO products (name, price, description, stock) VALUES ($1, $2, $3, $4)',
            [name, price, description, stock]
        );
        res.status(201).json({ id: result.rows[0].id, name, price, description, stock });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
