const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');
const { requireAuth } = require('../middleware/auth');

// POST /api/admin/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'missing_fields' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT id, full_name, password_hash FROM admins WHERE email = ? LIMIT 1',
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'invalid_credentials' });
    }

    const admin = rows[0];
    const match = await bcrypt.compare(password, admin.password_hash);
    if (!match) {
      return res.status(401).json({ error: 'invalid_credentials' });
    }

    const token = jwt.sign(
      { id: admin.id, name: admin.full_name },
      process.env.JWT_SECRET,
      { expiresIn: '12h' }
    );

    res.json({ ok: true, token, name: admin.full_name });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'server_error' });
  }
});

// GET /api/admin/responses  (protected)
router.get('/responses', requireAuth, async (req, res) => {
  const { q = '', shift = '', date = '' } = req.query;

  let sql = `
    SELECT sr.id, sr.shift, sr.allergy_chicken, sr.allergy_fish, sr.created_at,
           e.employee_no, e.full_name, e.department
    FROM survey_responses sr
    JOIN employees e ON e.id = sr.employee_id
    WHERE 1=1
  `;
  const params = [];

  if (q) {
    sql += ' AND (e.full_name LIKE ? OR e.employee_no LIKE ? OR e.department LIKE ?)';
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  if (['D', 'N', 'Normal'].includes(shift)) {
    sql += ' AND sr.shift = ?';
    params.push(shift);
  }
  if (date) {
    sql += ' AND DATE(sr.created_at) = ?';
    params.push(date);
  }

  sql += ' ORDER BY sr.created_at DESC';

  try {
    const [rows] = await pool.query(sql, params);
    res.json({ items: rows });
  } catch (err) {
    console.error('Responses fetch error:', err);
    res.status(500).json({ error: 'server_error' });
  }
});

// GET /api/admin/stats  (protected)
router.get('/stats', requireAuth, async (req, res) => {
  try {
    const [[totals]] = await pool.query(`
      SELECT
        COUNT(*) AS total,
        SUM(DATE(created_at) = CURDATE()) AS today,
        SUM(allergy_chicken = 1) AS allergy_chicken_count,
        SUM(allergy_fish = 1) AS allergy_fish_count
      FROM survey_responses
    `);
    res.json(totals);
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ error: 'server_error' });
  }
});

// DELETE /api/admin/responses/:id  (protected)
router.delete('/responses/:id', requireAuth, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!id) {
    return res.status(400).json({ error: 'invalid_id' });
  }

  try {
    await pool.query('DELETE FROM survey_responses WHERE id = ?', [id]);
    res.json({ ok: true });
  } catch (err) {
    console.error('Delete response error:', err);
    res.status(500).json({ error: 'server_error' });
  }
});

module.exports = router;
