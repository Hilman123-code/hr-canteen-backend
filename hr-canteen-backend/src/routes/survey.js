const express = require('express');
const router = express.Router();
const pool = require('../db');

// POST /api/survey/submit
router.post('/submit', async (req, res) => {
  const { employee_id, shift, allergy_chicken, allergy_fish } = req.body;

  const employeeId = parseInt(employee_id, 10);
  const validShifts = ['D', 'N', 'Normal'];

  if (!employeeId || !validShifts.includes(shift)) {
    return res.status(400).json({ ok: false, error: 'invalid_input' });
  }

  try {
    // Semak employee wujud
    const [empRows] = await pool.query('SELECT id FROM employees WHERE id = ?', [employeeId]);
    if (empRows.length === 0) {
      return res.status(400).json({ ok: false, error: 'employee_not_found' });
    }

    // Semak duplicate: hari yang sama
    const [dupRows] = await pool.query(
      `SELECT id FROM survey_responses
       WHERE employee_id = ? AND DATE(created_at) = CURDATE()
       LIMIT 1`,
      [employeeId]
    );
    if (dupRows.length > 0) {
      return res.status(409).json({ ok: false, error: 'duplicate' });
    }

    await pool.query(
      `INSERT INTO survey_responses (employee_id, shift, allergy_chicken, allergy_fish)
       VALUES (?, ?, ?, ?)`,
      [employeeId, shift, allergy_chicken ? 1 : 0, allergy_fish ? 1 : 0]
    );

    res.json({ ok: true });
  } catch (err) {
    console.error('Survey submit error:', err);
    res.status(500).json({ ok: false, error: 'server_error' });
  }
});

module.exports = router;
