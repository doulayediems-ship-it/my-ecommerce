const express = require('express');
const pool = require('../db/pool');

const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM products ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Failed to fetch products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Search products
// Keep this route before /:id so "search" is not treated as a product ID.
router.get('/search', async (req, res) => {
  const { query, category } = req.query;

  try {
    let sql = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (typeof query === 'string' && query.trim()) {
      params.push(`%${query.trim()}%`);
      sql += ` AND name ILIKE $${params.length}`;
    }

    if (typeof category === 'string' && category.trim()) {
      params.push(category.trim());
      sql += ` AND category = $${params.length}`;
    }

    sql += ' ORDER BY created_at DESC';

    const result = await pool.query(sql, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Product search failed:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Failed to fetch product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

module.exports = router;
