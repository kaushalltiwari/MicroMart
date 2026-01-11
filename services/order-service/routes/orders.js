const express = require('express');
const router = express.Router();

// Create Order
router.post('/', async (req, res) => {
    const { userId, products, total } = req.body;
    // products is a JSON array of { productId, quantity }
    try {
        const result = await req.db.query(
            'INSERT INTO orders (user_id, total, status) VALUES ($1, $2, $3)',
            [userId, total, 'pending']
        );
        const orderId = result.rows[0].id;

        // Simplified: Just storing order items link could be done here
        // For now returning success
        res.status(201).json({ message: 'Order created', orderId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get User Orders
router.get('/:userId', async (req, res) => {
    try {
        const result = await req.db.query('SELECT * FROM orders WHERE user_id = $1', [req.params.userId]);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
