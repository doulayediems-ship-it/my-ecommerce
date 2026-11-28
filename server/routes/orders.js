const express = require('express');
const pool = require('../db/pool');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Checkout remains deliberately disabled until server-side pricing,
// stock validation, database transactions and a verified payment webhook exist.
router.post('/create', authenticate, (req, res) => {
  return res.status(503).json({
    error: 'Checkout is not configured yet',
    message: 'No order or payment has been created. Please contact the store administrator.'
  });
});

// Get user orders
router.get('/', authenticate, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Fetch orders failed:', error.message);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get order details
router.get('/:id', authenticate, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const itemsResult = await pool.query(
      'SELECT * FROM order_items WHERE order_id = $1',
      [req.params.id]
    );

    res.json({ ...result.rows[0], items: itemsResult.rows });
  } catch (error) {
    console.error('Fetch order details failed:', error.message);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

module.exports = router;
