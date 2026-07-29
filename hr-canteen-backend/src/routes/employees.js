const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/employees/search?q=ahmad
router.get('/search', async (req, res) => {
  const q = (req.query.q || '').trim();
  if (q.length < 2) {
    return res.json({ items: [] });
  }

  try {
    const [rows] = await pool.query(
      `SELECT id, employee_no, full_name, department
       FROM employees
       WHERE full_name LIKE ?
       ORDER BY full_name ASC
       LIMIT 8`,
      [`%${q}%`]
    );
    res.json({ items: rows });
  } catch (err) {
    console.error('Employee search error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
