const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const validator = require('validator');
const pool = require('../db/pool');

const router = express.Router();

const createToken = (user) => jwt.sign(
  { id: user.id, email: user.email, role: user.role || 'customer' },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// Register
router.post('/register', async (req, res) => {
  const { email, password, first_name, last_name } = req.body || {};

  if (!process.env.JWT_SECRET) {
    return res.status(503).json({ error: 'Authentication is not configured' });
  }
  if (typeof email !== 'string' || !validator.isEmail(email.trim())) {
    return res.status(400).json({ error: 'A valid email is required' });
  }
  if (typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({ error: 'Password must contain at least 8 characters' });
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();
    const hashedPassword = await bcrypt.hash(password, 12);
    const result = await pool.query(
      'INSERT INTO users (email, password, first_name, last_name) VALUES ($1, $2, $3, $4) RETURNING id, email, role',
      [normalizedEmail, hashedPassword, first_name || null, last_name || null]
    );

    const user = result.rows[0];
    res.status(201).json({
      token: createToken(user),
      user: { id: user.id, email: user.email, role: user.role || 'customer' }
    });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ error: 'An account with this email already exists' });
    }
    console.error('Registration failed:', error.message);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};

  if (!process.env.JWT_SECRET) {
    return res.status(503).json({ error: 'Authentication is not configured' });
  }
  if (typeof email !== 'string' || !validator.isEmail(email.trim()) ||
      typeof password !== 'string' || password.length === 0) {
    return res.status(400).json({ error: 'Valid email and password are required' });
  }

  try {
    const result = await pool.query(
      'SELECT id, email, password, role FROM users WHERE email = $1',
      [email.trim().toLowerCase()]
    );
    const user = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.json({
      token: createToken(user),
      user: { id: user.id, email: user.email, role: user.role || 'customer' }
    });
  } catch (error) {
    console.error('Login failed:', error.message);
    res.status(500).json({ error: 'Login failed' });
  }
});

module.exports = router;
