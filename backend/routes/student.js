const express = require('express');
const pool = require('../config/db');
const authenticate = require('../middleware/auth');

const router = express.Router();

// Protect routes and ensure student role
router.use(authenticate);
router.use((req, res, next) => {
  if (req.user.role !== 'student') return res.status(403).json({ msg: 'Access denied' });
  next();
});

// Submit Feedback
router.post('/feedback', async (req, res) => {
  const { comments, rating, faculty_id, subject_id } = req.body;
  const student_id = req.user.id;
  try {
    const result = await pool.query(
      'INSERT INTO feedbacks (comments, rating, student_id, faculty_id, subject_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [comments, rating, student_id, faculty_id, subject_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get Faculties (for dropdown)
router.get('/faculties', async (req, res) => {
  try {
    const result = await pool.query('SELECT faculty_id, faculty_name FROM faculties');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get Subjects (for dropdown)
router.get('/subjects', async (req, res) => {
  try {
    const result = await pool.query('SELECT subject_id, subject_name FROM subjects');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;